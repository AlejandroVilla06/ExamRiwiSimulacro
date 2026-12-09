(function () {
  'use strict';
  var Q = globalThis.RiwiQuiz;
  var $ = function (id) { return document.getElementById(id); };
  var C = globalThis.RiwiCatalog;
  var info = Q.analyzeBank(globalThis.RIWI_QUESTION_BANK);
  var cat = C ? C.build(globalThis.RIWI_QUESTION_BANK, globalThis.RIWI_EXTRA_BANK)
    : { ok: false, error: 'No se encontró el catálogo (catalog.js).', questions: [], notes: [], counts: {}, hasPlatform: false, hasGenerated: false };
  var session = null, timerId = null;
  var setupState = { mode: 'practice', origin: 'mixed', trayecto: 'all', topic: 'all', count: '10', order: 'shuffled', seconds: '30' };
  var ORIGIN_LABEL = { platform: 'Del simulacro', generated: 'Práctica nueva · no oficial' };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else if (k === 'on') Object.keys(attrs.on).forEach(function (e) { n.addEventListener(e, attrs.on[e]); });
      else if (attrs[k] === true) n.setAttribute(k, '');
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function say(msg) { $('pr-status').textContent = ''; setTimeout(function () { $('pr-status').textContent = msg; }, 30); }
  function show(which) {
    ['pr-setup', 'pr-quiz', 'pr-results'].forEach(function (id) { $(id).hidden = id !== which; });
    document.body.setAttribute('data-view', which.replace('pr-', ''));
  }
  function focusHeading(id) { var h = $(id); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } }
  function stopTimer() { if (timerId !== null) { clearInterval(timerId); timerId = null; } }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  function renderMeta() {
    var m = $('pr-meta');
    if (!cat.ok) { m.textContent = 'Banco de preguntas no disponible.'; return; }
    var parts = [];
    var coverage = globalThis.RIWI_QUESTION_BANK && globalThis.RIWI_QUESTION_BANK.coverage;
    var reviewedCount = Array.isArray(coverage) && coverage.length ? coverage.length : info.sourceCount;
    parts.push(cat.hasPlatform
      ? plural(cat.counts.platform, 'pregunta del simulacro', 'preguntas del simulacro') + ' (' + plural(reviewedCount, 'captura revisada', 'capturas revisadas') + ')'
      : 'Banco original no disponible');
    parts.push(cat.hasGenerated
      ? plural(cat.counts.generated, 'práctica nueva', 'prácticas nuevas') + ' (no oficiales)'
      : 'Banco nuevo no disponible');
    if (info.incompleteCount) parts.push(plural(info.incompleteCount, 'incompleta excluida', 'incompletas excluidas'));
    m.textContent = parts.join(' · ');
  }
  function badge(origin) {
    return el('span', { class: 'pr-origin pr-origin-' + origin, text: ORIGIN_LABEL[origin] || ORIGIN_LABEL.platform });
  }
  function originOf(q) { return q && q.origin === 'generated' ? 'generated' : 'platform'; }
  function explanationBlock(q, text) {
    var gen = originOf(q) === 'generated';
    return el('div', { class: 'pr-expl' }, [
      el('p', { class: 'pr-expl-h', text: gen ? 'Explicación editorial' : 'Explicación de la captura' }),
      el('p', { text: text || (gen ? 'Esta práctica no incluye explicación.' : 'La captura no incluye una explicación') })
    ]);
  }

  function select(label, value, options, onChange, id) {
    var s = el('select', { id: id, on: { change: function () { onChange(s.value); } } },
      options.map(function (o) { return el('option', { value: o[0], text: o[1] }); }));
    s.value = value;
    return el('label', { class: 'pr-field', for: id }, [el('span', { class: 'pr-label', text: label }), el('span', { class: 'pr-select' }, [s])]);
  }
  function radios(legend, name, value, options, onChange, cards) {
    var box = el('div', { class: 'pr-choices' + (cards ? ' pr-cards' : '') }, options.map(function (o) {
      var i = el('input', { type: 'radio', name: name, value: o[0], checked: o[0] === value,
        on: { change: function () { onChange(o[0]); } } });
      var body = cards && o[2]
        ? el('span', { class: 'pr-choice-body' }, [el('span', { class: 'pr-choice-title', text: o[1] }), el('span', { class: 'pr-choice-desc', text: o[2] })])
        : el('span', { class: 'pr-choice-body', text: o[1] });
      return el('label', { class: 'pr-choice' }, [i, el('span', { class: 'pr-dot', 'aria-hidden': 'true' }), body]);
    }));
    return el('fieldset', { class: 'pr-field' }, [el('legend', { text: legend }), box]);
  }

  function renderSetup(focus) {
    var root = $('pr-setup'); root.textContent = '';
    stopTimer(); session = null;
    var hero = el('div', { class: 'pr-hero' }, [
      el('p', { class: 'pr-eyebrow', text: 'Sesión de estudio' }),
      el('h2', { id: 'pr-setup-h', text: 'Configura tu sesión' }),
      el('p', { class: 'pr-lead', text: 'Elige qué practicar y cómo. Puedes repetir tantas sesiones como quieras; nada se guarda.' })
    ]);
    root.appendChild(hero);
    if (!cat.ok) {
      root.appendChild(el('p', { class: 'pr-error', role: 'alert', text: (cat.error || 'Banco no disponible.') + ' No se puede iniciar la práctica.' }));
      root.appendChild(el('button', { class: 'pr-btn', type: 'button', disabled: true, text: 'Empezar' }));
      show('pr-setup'); if (focus) focusHeading('pr-setup-h'); return;
    }
    var st = setupState;
    var allTopics = C.listTopics(cat, 'all', 'mixed');
    hero.appendChild(el('ul', { class: 'pr-stats', 'aria-label': 'Banco disponible' }, [
      statItem(cat.questions.length, 'preguntas'),
      statItem(allTopics.length, 'temas'),
      statItem(C.listTrayectos(cat, 'mixed').length, 'trayectos')
    ]));
    if (st.origin === 'platform' && !cat.hasPlatform) st.origin = 'mixed';
    if (st.origin === 'generated' && !cat.hasGenerated) st.origin = 'mixed';
    var trayectos = C.listTrayectos(cat, st.origin);
    if (st.trayecto !== 'all' && trayectos.indexOf(st.trayecto) < 0) st.trayecto = 'all';
    var topics = C.listTopics(cat, st.trayecto, st.origin);
    if (st.topic !== 'all' && topics.indexOf(st.topic) < 0) st.topic = 'all';
    var avail = C.countAvailable(cat, { origin: st.origin, trayecto: st.trayecto, topic: st.topic });
    var n = st.count === 'all' ? avail : Math.min(Number(st.count), avail);
    var preview = C.select(cat, { origin: st.origin, trayecto: st.trayecto, topic: st.topic, count: 'all' });

    var form = el('div', { class: 'pr-form' });
    var what = el('fieldset', { class: 'pr-group' }, [el('legend', {}, [el('span', { class: 'pr-step', 'aria-hidden': 'true', text: '1' }), 'Qué practicar'])]);
    var fields1 = el('div', { class: 'pr-fields' });
    var originOpts = [['mixed', 'Mixto (simulacro + nuevas)'],
      ['platform', cat.hasPlatform ? 'Originales (del simulacro)' : 'Originales (no disponible)'],
      ['generated', cat.hasGenerated ? 'Nuevas (práctica no oficial)' : 'Nuevas (no disponible)']];
    var os = select('Banco', st.origin, originOpts, function (v) { st.origin = v; renderSetup(false); refocus('#pr-origin'); }, 'pr-origin');
    var sel = os.querySelector('select');
    sel.options[1].disabled = !cat.hasPlatform; sel.options[2].disabled = !cat.hasGenerated;
    sel.setAttribute('aria-describedby', 'pr-origin-note');
    fields1.appendChild(os);
    var ownNote = cat.notes.length ? cat.notes.join(' ') + ' La opción correspondiente está desactivada.' : 'Las prácticas nuevas están redactadas para estudio y no provienen de RIWI.';
    fields1.appendChild(select('Trayecto', st.trayecto, [['all', 'Todos']].concat(trayectos.map(function (t) { return [t, t]; })),
      function (v) { st.trayecto = v; st.topic = 'all'; renderSetup(false); refocus('#pr-trayecto'); }, 'pr-trayecto'));
    fields1.appendChild(select('Tema', st.topic, [['all', 'Todos']].concat(topics.map(function (t) { return [t, t]; })),
      function (v) { st.topic = v; renderSetup(false); refocus('#pr-topic'); }, 'pr-topic'));
    what.appendChild(fields1);
    what.appendChild(el('p', { class: 'pr-note', id: 'pr-origin-note', text: ownNote }));
    form.appendChild(what);

    var how = el('fieldset', { class: 'pr-group' }, [el('legend', {}, [el('span', { class: 'pr-step', 'aria-hidden': 'true', text: '2' }), 'Cómo practicar'])]);
    how.appendChild(radios('Modo', 'pr-mode', st.mode, [
      ['practice', 'Práctica', 'Sin tiempo, con retroalimentación'],
      ['simulation', 'Simulación', 'Con tiempo, resultados al final']],
      function (v) { st.mode = v; renderSetup(false); refocus('input[name=pr-mode]:checked'); }, true));
    if (st.mode === 'simulation') {
      how.appendChild(radios('Segundos por pregunta', 'pr-secs', st.seconds, [['15', '15 s'], ['30', '30 s'], ['60', '60 s']],
        function (v) { st.seconds = v; }));
      how.appendChild(el('p', { class: 'pr-note', text: 'El temporizador corre en tu navegador como práctica local; no es un reloj de servidor ni una medida de examen.' }));
    }
    var fields2 = el('div', { class: 'pr-fields' });
    fields2.appendChild(select('Cantidad', st.count, [['10', '10'], ['20', '20'], ['all', 'Todas']],
      function (v) { st.count = v; renderSetup(false); refocus('#pr-count'); }, 'pr-count'));
    fields2.appendChild(select('Orden', st.order, [['shuffled', 'Aleatorio'], ['original', 'Original']],
      function (v) { st.order = v; }, 'pr-order'));
    how.appendChild(fields2);
    form.appendChild(how);

    var avText = avail
      ? 'Se usarán ' + plural(n, 'pregunta', 'preguntas') + ' de ' + avail + ' disponibles.'
      : 'No hay preguntas verificadas con ese filtro. Cambia el banco, el trayecto o el tema.';
    if (avail && st.origin === 'mixed' && preview.meta.note) avText += ' ' + preview.meta.note;
    form.appendChild(el('div', { class: 'pr-launch' }, [
      el('p', { class: 'pr-avail', id: 'pr-avail', text: avText }),
      el('button', { class: 'pr-btn pr-start', type: 'button', id: 'pr-start', disabled: !avail, text: 'Empezar', on: { click: start } })
    ]));

    var guide = el('aside', { class: 'pr-guide', 'aria-labelledby': 'pr-guide-h' }, [
      el('h3', { id: 'pr-guide-h', text: 'Guía rápida' }),
      el('ul', {}, [
        el('li', { text: 'Práctica: compruebas cada respuesta y lees la explicación.' }),
        el('li', { text: 'Simulación: tiempo por pregunta y resultados solo al final.' }),
        el('li', { text: 'Mixto equilibra ambos bancos cuando hay suficientes preguntas y completa con las disponibles.' })
      ]),
      el('p', { class: 'pr-note', text: 'Las preguntas marcadas «Práctica nueva · no oficial» no vienen de la plataforma ni de capturas.' })
    ]);
    root.appendChild(el('div', { class: 'pr-setup-grid' }, [form, guide]));
    show('pr-setup'); if (focus) focusHeading('pr-setup-h');
  }
  function statItem(value, label) {
    return el('li', { class: 'pr-stat' }, [el('strong', { text: String(value) }), el('span', { text: label })]);
  }
  function refocus(sel) { var n = document.querySelector('#pr-setup ' + sel); if (n) n.focus(); }

  function start() {
    var st = setupState;
    var qs = C.select(cat, { origin: st.origin, trayecto: st.trayecto, topic: st.topic, count: st.count, order: st.order }).questions;
    if (!qs.length) return;
    begin(qs, st.mode, Number(st.seconds));
  }
  function begin(qs, mode, seconds) {
    stopTimer();
    session = Q.createSession(qs, { mode: mode, secondsPerQuestion: seconds, now: Date.now() });
    renderQuestion();
    if (mode === 'simulation') timerId = setInterval(onTick, 250);
  }

  function onTick() {
    if (!session || session.mode !== 'simulation') return stopTimer();
    var before = session.index;
    Q.tickSimulation(session, Date.now());
    if (session.finished) return finish();
    if (session.index !== before) { say('Tiempo agotado; pasaste a la siguiente pregunta.'); renderQuestion(); }
    else updateTimer();
  }
  function updateTimer() {
    var t = $('pr-timer'); if (!t || !session || session.finished) return;
    t.textContent = Math.max(0, Math.ceil((Q.deadlineOf(session) - Date.now()) / 1000)) + ' s';
  }

  function renderQuestion() {
    var s = session, v = Q.currentView(s), root = $('pr-quiz'), cur = s.questions[s.index];
    root.textContent = '';
    var sim = s.mode === 'simulation';
    var prog = el('div', { class: 'pr-progress' }, [
      el('span', { class: 'pr-count-pill', text: 'Pregunta ' + v.position + ' de ' + v.total }),
      el('span', { class: 'pr-context', text: v.trayecto + ' · ' + v.topic + (originOf(cur) === 'platform' ? ' · n.º ' + v.number : '') })
    ]);
    if (sim) prog.appendChild(el('span', { class: 'pr-timer', id: 'pr-timer', 'aria-hidden': 'true' }));
    root.appendChild(prog);
    root.appendChild(el('div', { class: 'pr-bar', 'aria-hidden': 'true' }, [el('div', { style: 'width:' + Math.round((v.position - 1) / v.total * 100) + '%' })]));
    root.appendChild(el('p', { class: 'pr-origin-row' }, [badge(originOf(cur))]));
    root.appendChild(el('h2', { id: 'pr-q-h', text: sim ? 'Pregunta ' + v.position + ' (simulación)' : 'Pregunta ' + v.position }));
    var fs = el('fieldset', { class: 'pr-opts' }, [el('legend', { class: 'pr-prompt', text: v.prompt })]);
    v.options.forEach(function (o) {
      fs.appendChild(el('label', { class: 'pr-opt', 'data-id': o.id }, [
        el('input', { type: 'radio', name: 'pr-answer', value: o.id }),
        el('span', { class: 'pr-letter', 'aria-hidden': 'true', text: o.id }),
        el('span', { class: 'pr-opt-text' }, [el('span', { class: 'pr-sr', text: o.id + '. ' }), o.text]),
        el('span', { class: 'pr-mark-state', 'aria-hidden': 'true' })
      ]));
    });
    var form = el('form', { novalidate: true, on: { submit: onSubmit } }, [fs]);
    var main = el('button', { class: 'pr-btn', type: 'submit', id: 'pr-main-btn', text: sim ? 'Responder y continuar' : 'Comprobar' });
    var actions = el('div', { class: 'pr-actions' }, [main]);
    if (sim) actions.appendChild(el('button', { class: 'pr-btn pr-secondary', type: 'button', text: 'Dejar sin responder', on: { click: function () { answerSim(null); } } }));
    actions.appendChild(el('button', { class: 'pr-btn pr-secondary', type: 'button', text: 'Volver al menú', on: { click: leave } }));
    form.appendChild(actions);
    root.appendChild(form);
    root.appendChild(el('div', { id: 'pr-feedback' }));
    show('pr-quiz'); focusHeading('pr-q-h'); if (sim) updateTimer();
  }

  function selected() { var c = document.querySelector('input[name=pr-answer]:checked'); return c ? c.value : null; }

  function onSubmit(e) {
    e.preventDefault();
    if (!session || session.finished) return;
    if (session.mode === 'simulation') return answerSim(selected());
    if (session.feedback) return advancePractice();
    var sel = selected();
    if (!sel) { say('Selecciona una opción antes de comprobar.'); $('pr-feedback').textContent = 'Selecciona una opción antes de comprobar.'; return; }
    var fb = Q.submitPractice(session, sel);
    if (fb) showFeedback(fb);
  }
  function showFeedback(fb) {
    document.querySelectorAll('input[name=pr-answer]').forEach(function (i) { i.disabled = true; });
    document.querySelectorAll('.pr-opt').forEach(function (l) {
      if (l.getAttribute('data-id') === fb.correctOptionId) l.classList.add('pr-right');
      else if (l.getAttribute('data-id') === fb.selectedOptionId) l.classList.add('pr-wrong');
    });
    var box = $('pr-feedback'); box.textContent = '';
    var f = el('div', { class: 'pr-feedback ' + (fb.correct ? 'pr-right' : 'pr-wrong') }, [
      el('p', { class: 'pr-tag ' + (fb.correct ? 'pr-right' : 'pr-wrong'), text: fb.correct ? 'Correcto.' : 'Incorrecto.' }),
      el('p', { class: 'pr-answer-line', text: 'Respuesta correcta: ' + fb.correctOptionId + '.' }),
      el('p', { class: 'pr-origin-row' }, [badge(originOf(session.questions[session.index]))]),
      explanationBlock(session.questions[session.index], fb.explanation)
    ]);
    box.appendChild(f);
    var last = session.index === session.questions.length - 1;
    $('pr-main-btn').textContent = last ? 'Ver resultados' : 'Siguiente';
    say((fb.correct ? 'Correcto.' : 'Incorrecto.') + ' Respuesta correcta ' + fb.correctOptionId);
  }
  function advancePractice() {
    if (Q.nextPractice(session)) renderQuestion(); else finish();
  }
  function answerSim(opt) {
    if (!session || session.finished) return;
    Q.answerSimulation(session, opt, Date.now());
    if (session.finished) finish(); else renderQuestion();
  }

  function leave() {
    if (!session || window.confirm('Se perderá el avance de la sesión actual. ¿Volver al menú?')) {
      stopTimer(); renderSetup(true);
    }
  }

  function finish() {
    stopTimer();
    var r = Q.buildResults(session);
    var failed = Q.failedQuestions(session);
    var root = $('pr-results'); root.textContent = '';
    var pct = r.total ? Math.round(r.correct / r.total * 100) : 0;
    var top = el('div', { class: 'pr-result-hero' });
    var ring = el('div', { class: 'pr-ring', style: '--pr-pct:' + pct + '%', 'aria-hidden': 'true' }, [el('span', { text: pct + '%' })]);
    var head = el('div', { class: 'pr-result-head' }, [
      el('p', { class: 'pr-eyebrow', text: 'Sesión terminada' }),
      el('h2', { id: 'pr-r-h', text: 'Resultados' }),
      el('p', { class: 'pr-score', text: r.correct + ' / ' + r.total + ' correctas' })
    ]);
    top.appendChild(ring); top.appendChild(head); root.appendChild(top);
    var ng = r.details.filter(function (d) { return originOf(d.question) === 'generated'; }).length;
    root.appendChild(el('p', { class: 'pr-note', id: 'pr-origin-summary', text: 'Origen: ' + (r.total - ng) + ' del simulacro · ' + ng + ' prácticas nuevas (no oficiales).' }));
    root.appendChild(el('p', { class: 'pr-tally', text: r.incorrect + ' incorrectas · ' + r.unanswered + ' sin responder' }));
    root.appendChild(el('ul', { class: 'pr-stats pr-result-stats', 'aria-hidden': 'true' }, [
      statItem(r.correct, 'correctas'), statItem(r.incorrect, 'incorrectas'), statItem(r.unanswered, 'sin responder')]));
    root.appendChild(el('p', { class: 'pr-note', text: 'Resultado de práctica local; no refleja una evaluación oficial. Las prácticas nuevas no son preguntas de RIWI.' }));
    var tb = el('tbody');
    r.byTopic.forEach(function (t) { tb.appendChild(el('tr', {}, [el('td', { text: t.topic }), el('td', { text: t.correct + ' / ' + t.total })])); });
    root.appendChild(el('table', { class: 'pr-table' }, [
      el('caption', { class: 'pr-sr', text: 'Resultados por tema' }),
      el('thead', {}, [el('tr', {}, [el('th', { scope: 'col', text: 'Tema' }), el('th', { scope: 'col', text: 'Aciertos' })])]), tb]));
    var repeat = el('button', { class: 'pr-btn', type: 'button', disabled: !failed.length, text: 'Revisar falladas',
      'aria-describedby': 'pr-repeat-note', on: { click: function () { begin(failed, 'practice', 30); } } });
    root.appendChild(el('div', { class: 'pr-actions' }, [repeat,
      el('button', { class: 'pr-btn pr-secondary', type: 'button', text: 'Nueva sesión', on: { click: function () { renderSetup(true); } } })]));
    root.appendChild(el('p', { class: 'pr-note', id: 'pr-repeat-note', text: failed.length
      ? 'Repite en práctica las ' + failed.length + ' preguntas falladas o sin responder.'
      : 'No hay preguntas falladas ni sin responder para revisar.' }));
    root.appendChild(el('h3', { class: 'pr-review-h', text: 'Revisión detallada' }));
    r.details.forEach(function (d, i) { root.appendChild(reviewItem(d, i)); });
    show('pr-results'); focusHeading('pr-r-h');
    say('Sesión terminada: ' + r.correct + ' de ' + r.total + ' correctas.');
  }

  function optText(q, id) {
    if (id === null) return 'Sin responder' + '';
    var o = q.options.filter(function (x) { return x.id === id; })[0];
    return id + (o ? '. ' + o.text : '');
  }
  function reviewItem(d, i) {
    var q = d.question, label = { correct: 'Correcta', incorrect: 'Incorrecta', unanswered: d.timedOut ? 'Sin responder (tiempo agotado)' : 'Sin responder' }[d.status];
    var box = el('article', { class: 'pr-review pr-review-' + d.status }, [
      el('h3', { text: (i + 1) + '. ' + q.topic + (originOf(q) === 'platform' ? ' · n.º ' + q.number : '') }),
      el('p', { class: 'pr-origin-row' }, [badge(originOf(q))]),
      el('p', { class: 'pr-prompt', text: q.prompt }),
      el('p', { class: 'pr-tag ' + (d.status === 'correct' ? 'pr-right' : 'pr-wrong'), text: label }),
      el('p', { text: 'Tu respuesta: ' + optText(q, d.selectedOptionId) }),
      el('p', { text: 'Respuesta correcta: ' + optText(q, d.correctOptionId) }),
      explanationBlock(q, d.explanation)
    ]);
    var det = el('details', {}, [el('summary', { text: 'Fuente' })]);
    (d.sources.length ? d.sources : []).forEach(function (name) {
      var href = Q.sourceHref(name);
      det.appendChild(el('p', {}, [href ? el('a', { href: href, target: '_blank', rel: 'noopener', text: name }) : document.createTextNode(name)]));
    });
    if (!d.sources.length) det.appendChild(el('p', { text: originOf(q) === 'generated'
      ? 'Práctica redactada para estudio; no tiene captura de pantalla.' + (q.provenance ? ' ' + q.provenance : '')
      : 'Sin captura registrada.' }));
    box.appendChild(det);
    return box;
  }

  renderMeta();
  renderSetup(false);
})();
