(function (root) {
  'use strict';

  var SOURCE_BASE = '';
  var ALLOWED_SECONDS = [15, 30, 60];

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

  function analyzeBank(bank) {
    var empty = { ok: false, gradable: [], incompleteCount: 0, sourceCount: 0, total: 0, error: '' };
    if (!bank || !Array.isArray(bank.questions)) {
      empty.error = 'No se encontró el banco de preguntas (questions.js).';
      return empty;
    }
    var gradable = [], sources = {}, total = 0;
    bank.questions.forEach(function (q) {
      if (!q || typeof q !== 'object') return;
      total++;
      (Array.isArray(q.sources) ? q.sources : []).forEach(function (s) { sources[s] = true; });
      if (isGradable(q)) gradable.push(q);
    });
    if (!gradable.length) {
      empty.total = total;
      empty.incompleteCount = total;
      empty.sourceCount = Object.keys(sources).length;
      empty.error = 'El banco no contiene preguntas verificadas y calificables.';
      return empty;
    }
    return {
      ok: true, gradable: gradable, total: total,
      incompleteCount: total - gradable.length,
      sourceCount: Object.keys(sources).length, error: ''
    };
  }

  function unique(list) {
    return list.filter(function (v, i) { return list.indexOf(v) === i; }).sort();
  }
  function listTrayectos(qs) { return unique(qs.map(function (q) { return q.trayecto; })); }
  function listTopics(qs, trayecto) {
    return unique(qs.filter(function (q) { return !trayecto || trayecto === 'all' || q.trayecto === trayecto; })
      .map(function (q) { return q.topic; }));
  }

  function selectQuestions(qs, opts) {
    opts = opts || {};
    var list = qs.filter(function (q) {
      return (!opts.trayecto || opts.trayecto === 'all' || q.trayecto === opts.trayecto) &&
        (!opts.topic || opts.topic === 'all' || q.topic === opts.topic);
    });
    if (opts.order === 'shuffled') {
      var rnd = opts.random || Math.random;
      for (var i = list.length - 1; i > 0; i--) {
        var j = Math.floor(rnd() * (i + 1));
        var t = list[i]; list[i] = list[j]; list[j] = t;
      }
    }
    var n = Number(opts.count);
    if (opts.count !== 'all' && n > 0 && n < list.length) list = list.slice(0, n);
    return list;
  }

  function createSession(questions, opts) {
    opts = opts || {};
    var sim = opts.mode === 'simulation';
    var secs = ALLOWED_SECONDS.indexOf(opts.secondsPerQuestion) >= 0 ? opts.secondsPerQuestion : 30;
    return {
      mode: sim ? 'simulation' : 'practice',
      questions: questions.slice(),
      index: 0, answers: [], finished: questions.length === 0,
      secondsPerQuestion: secs,
      deadline: sim ? (opts.now || 0) + secs * 1000 : null,
      feedback: null
    };
  }

  function currentQuestion(s) { return s.finished ? null : s.questions[s.index]; }

  function currentView(s) {
    var q = currentQuestion(s);
    if (!q) return null;
    return {
      id: q.id, trayecto: q.trayecto, topic: q.topic, number: q.number, prompt: q.prompt,
      options: q.options.map(function (o) { return { id: o.id, text: o.text }; }),
      position: s.index + 1, total: s.questions.length
    };
  }

  function validOption(q, id) {
    return q.options.some(function (o) { return o.id === id; });
  }

  function record(s, optionId, timedOut) {
    var q = s.questions[s.index];
    s.answers.push({ questionId: q.id, optionId: optionId, timedOut: !!timedOut });
  }

  function submitPractice(s, optionId) {
    var q = currentQuestion(s);
    if (!q || s.mode !== 'practice' || s.feedback || !validOption(q, optionId)) return null;
    record(s, optionId, false);
    s.feedback = {
      correct: optionId === q.correctOptionId, selectedOptionId: optionId,
      correctOptionId: q.correctOptionId, explanation: q.explanation || null,
      sources: (q.sources || []).slice()
    };
    return s.feedback;
  }

  function nextPractice(s) {
    if (s.finished || s.mode !== 'practice' || !s.feedback) return false;
    s.feedback = null;
    s.index++;
    if (s.index >= s.questions.length) { s.finished = true; return false; }
    return true;
  }

  function getFeedback(s) { return s.mode === 'practice' ? s.feedback : null; }
  function deadlineOf(s) { return s.deadline; }

  function advanceSim(s, base) {
    s.index++;
    if (s.index >= s.questions.length) { s.finished = true; s.deadline = null; }
    else s.deadline = base + s.secondsPerQuestion * 1000;
  }

  // Expires every question whose deadline has passed; returns how many expired.
  function tickSimulation(s, now) {
    var n = 0;
    while (s.mode === 'simulation' && !s.finished && now >= s.deadline) {
      var dl = s.deadline;
      record(s, null, true);
      advanceSim(s, dl);
      n++;
    }
    return n;
  }

  // Returns true only when the answer was accepted for the current question before its deadline.
  function answerSimulation(s, optionId, now) {
    if (s.mode !== 'simulation' || s.finished) return false;
    if (tickSimulation(s, now) > 0) return false;
    var q = currentQuestion(s);
    if (!q) return false;
    record(s, optionId !== null && validOption(q, optionId) ? optionId : null, false);
    advanceSim(s, now);
    return true;
  }

  function buildResults(s) {
    var correct = 0, incorrect = 0, unanswered = 0, topics = {}, order = [], details = [];
    s.answers.forEach(function (a, i) {
      var q = s.questions[i];
      var status = a.optionId === null ? 'unanswered' : (a.optionId === q.correctOptionId ? 'correct' : 'incorrect');
      if (status === 'correct') correct++; else if (status === 'incorrect') incorrect++; else unanswered++;
      if (!topics[q.topic]) { topics[q.topic] = { topic: q.topic, correct: 0, total: 0 }; order.push(q.topic); }
      topics[q.topic].total++;
      if (status === 'correct') topics[q.topic].correct++;
      details.push({
        question: q, status: status, timedOut: a.timedOut,
        selectedOptionId: a.optionId, correctOptionId: q.correctOptionId,
        explanation: q.explanation || null, sources: (q.sources || []).slice()
      });
    });
    return {
      total: s.answers.length, correct: correct, incorrect: incorrect, unanswered: unanswered,
      byTopic: order.map(function (t) { return topics[t]; }), details: details
    };
  }

  function failedQuestions(s) {
    return buildResults(s).details.filter(function (d) { return d.status !== 'correct'; })
      .map(function (d) { return d.question; });
  }

  function sourceHref(name) {
    if (typeof name !== 'string' || !/^[^\/\\:]+$/.test(name) || name.charAt(0) === '.') return null;
    return SOURCE_BASE + encodeURIComponent(name);
  }

  var api = {
    isGradable: isGradable, analyzeBank: analyzeBank, listTrayectos: listTrayectos, listTopics: listTopics,
    selectQuestions: selectQuestions, createSession: createSession, currentView: currentView,
    submitPractice: submitPractice, nextPractice: nextPractice, getFeedback: getFeedback,
    deadlineOf: deadlineOf, tickSimulation: tickSimulation, answerSimulation: answerSimulation,
    buildResults: buildResults, failedQuestions: failedQuestions, sourceHref: sourceHref
  };
  root.RiwiQuiz = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
