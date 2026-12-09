(function (root) {
  'use strict';
  // Catalog helper: combines the screenshot bank and the generated practice bank
  // into provenance-aware copies. It never mutates its inputs and does not touch
  // the shared engine; sessions are still created by engine.js.

  var PLATFORM = 'platform', GENERATED = 'generated';

  function isGradable(q) {
    if (!q || q.status !== 'verified' || typeof q.prompt !== 'string' || !q.prompt) return false;
    if (!Array.isArray(q.options) || q.options.length !== 4) return false;
    var ids = {};
    for (var i = 0; i < q.options.length; i++) {
      var o = q.options[i];
      if (!o || typeof o.id !== 'string' || typeof o.text !== 'string' || !o.text || ids[o.id]) return false;
      ids[o.id] = true;
    }
    return typeof q.correctOptionId === 'string' && ids[q.correctOptionId] === true;
  }

  function copyQuestion(q, origin) {
    var c = {};
    Object.keys(q).forEach(function (k) { c[k] = q[k]; });
    c.options = q.options.map(function (o) { var x = {}; Object.keys(o).forEach(function (k) { x[k] = o[k]; }); return x; });
    c.origin = origin;
    // Provenance comes from the bank slot, never from the question's own claim.
    c.sources = origin === GENERATED ? [] : (Array.isArray(q.sources) ? q.sources.slice() : []);
    return c;
  }

  function ingest(bank, origin, seen, out) {
    var res = { present: false, excluded: 0, duplicates: 0, kept: 0 };
    if (!bank || !Array.isArray(bank.questions)) return res;
    res.present = true;
    bank.questions.forEach(function (q) {
      if (!q || typeof q !== 'object') return;
      if (!isGradable(q)) { res.excluded++; return; }
      if (seen[q.id]) { res.duplicates++; return; }
      seen[q.id] = true;
      out.push(copyQuestion(q, origin));
      res.kept++;
    });
    return res;
  }

  function build(originalBank, extraBank) {
    var seen = {}, questions = [], notes = [];
    var o = ingest(originalBank, PLATFORM, seen, questions);
    var e = ingest(extraBank, GENERATED, seen, questions);
    var hasPlatform = o.kept > 0, hasGenerated = e.kept > 0;
    if (!hasPlatform) notes.push('Banco original no disponible.');
    if (!hasGenerated) notes.push('Banco nuevo no disponible.');
    var cat = {
      ok: questions.length > 0, error: '', questions: questions, notes: notes,
      hasPlatform: hasPlatform, hasGenerated: hasGenerated,
      counts: {
        platform: o.kept, generated: e.kept, excluded: o.excluded + e.excluded,
        excludedPlatform: o.excluded, excludedGenerated: e.excluded, duplicates: o.duplicates + e.duplicates
      }
    };
    if (!cat.ok) cat.error = 'No hay preguntas verificadas y calificables en ningún banco.';
    return cat;
  }

  function matches(q, opts) {
    return (!opts.trayecto || opts.trayecto === 'all' || q.trayecto === opts.trayecto) &&
      (!opts.topic || opts.topic === 'all' || q.topic === opts.topic);
  }
  function byOrigin(cat, origin) {
    return cat.questions.filter(function (q) {
      return origin === PLATFORM || origin === GENERATED ? q.origin === origin : true;
    });
  }
  function unique(list) {
    return list.filter(function (v, i) { return list.indexOf(v) === i; }).sort();
  }
  function listTrayectos(cat, origin) {
    return unique(byOrigin(cat, origin).map(function (q) { return q.trayecto; }));
  }
  function listTopics(cat, trayecto, origin) {
    return unique(byOrigin(cat, origin).filter(function (q) { return matches(q, { trayecto: trayecto }); })
      .map(function (q) { return q.topic; }));
  }
  function countAvailable(cat, opts) {
    opts = opts || {};
    return byOrigin(cat, opts.origin).filter(function (q) { return matches(q, opts); }).length;
  }

  function shuffle(list, rnd) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function interleave(a, b) {
    var out = [], i = 0;
    while (i < a.length || i < b.length) {
      if (i < a.length) out.push(a[i]);
      if (i < b.length) out.push(b[i]);
      i++;
    }
    return out;
  }
  function cap(list, count) {
    var n = Number(count);
    return count !== 'all' && n > 0 && n < list.length ? list.slice(0, n) : list;
  }
  function tally(list) {
    var t = { platform: 0, generated: 0 };
    list.forEach(function (q) { t[q.origin]++; });
    return t;
  }

  function select(cat, opts) {
    opts = opts || {};
    var rnd = opts.random || Math.random;
    var origin = opts.origin === PLATFORM || opts.origin === GENERATED ? opts.origin : 'mixed';
    var shuffled = opts.order === 'shuffled';
    var pool = cat && cat.questions ? cat.questions.filter(function (q) { return matches(q, opts); }) : [];
    var P = pool.filter(function (q) { return q.origin === PLATFORM; });
    var G = pool.filter(function (q) { return q.origin === GENERATED; });
    var available = { platform: P.length, generated: G.length };
    var list, note = '';
    if (origin === PLATFORM) list = shuffled ? shuffle(P, rnd) : P;
    else if (origin === GENERATED) list = shuffled ? shuffle(G, rnd) : G;
    else {
      if (shuffled) { P = shuffle(P, rnd); G = shuffle(G, rnd); }
      list = cap(interleave(P, G), opts.count);
      if (shuffled) list = shuffle(list, rnd);
      if (P.length && !G.length) note = 'Con este filtro solo hay preguntas del simulacro; no hay prácticas nuevas.';
      else if (G.length && !P.length) note = 'Con este filtro solo hay prácticas nuevas; no hay preguntas del simulacro.';
      return { questions: list, meta: { origin: origin, available: available, selected: tally(list), note: note } };
    }
    list = cap(list, opts.count);
    return { questions: list, meta: { origin: origin, available: available, selected: tally(list), note: note } };
  }

  var api = { build: build, select: select, listTrayectos: listTrayectos, listTopics: listTopics, countAvailable: countAvailable };
  root.RiwiCatalog = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
