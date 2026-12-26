// The first view of the practice quiz: a deck of questions for every week, the mixed bag and the sample exam, with how many
// of them the reader has answered correctly. quiz.js shows it; scripts/sync.mjs writes it into quiz/index.html with nothing
// answered yet, so that the page does not grow when quiz.js runs. (Without JavaScript it is not shown: _quiz.scss.)

// The questions of a mixed bag.
export const MIX_LENGTH = 20;

// Every question has a stable id: "3-7" is question 7 of week 3, "exam-2" question 2 of the sample exam.
export function idsOf(deck) {
  return deck.questions.map((question, index) => `${deck.week || 'exam'}-${index + 1}`);
}

const span = (className, ...children) => ['span', { class: className }, ...children];
const icon = name => ['i', { class: `fa ${name}`, 'aria-hidden': 'true' }];

// Described as in markup.js. `weeks` and `exam` are quiz/questions.json and quiz/exam.json, `results` says for the ids
// that have been answered whether that was correct, and the rest is what the buttons do.
export function quizHome(weeks, exam, results = {}, { startWeek, startMix, startExam, reset } = {}) {
  const ids = [...weeks, exam].flatMap(idsOf);
  const correct = list => list.filter(id => results[id] === true).length;

  // (The ids of the decks make quiz/#week-3 and quiz/#sample-exam anchors of the page.)
  const deck = (id, className, onClick, ...children) => ['li', id ? { id } : {},
    ['button', { type: 'button', class: className, onClick }, ...children]];
  const score = list => [
    ['span', { class: 'quiz-meter', 'aria-hidden': 'true' }, ['span', { style: `width:${(100 * correct(list)) / list.length}%` }]],
    span('quiz-deck__score', list.some(id => id in results) ? `${correct(list)} of ${list.length} correct` : `${list.length} questions`),
  ];

  return ['div', { class: 'quiz-home' },
    ['p', { class: 'quiz-home__total' },
      ['b', {}, `${correct(ids)} of ${ids.length}`], ' questions answered correctly so far',
      ...(Object.keys(results).length ? [' · ', ['button', { type: 'button', class: 'quiz-link', onClick: reset }, 'Reset my results']] : [])],
    ['ul', { class: 'quiz-decks' },
      ...weeks.map(week => deck(`week-${week.week}`, 'quiz-deck', startWeek && (() => startWeek(week.week)),
        span('quiz-deck__week', `Week ${week.week}`),
        span('quiz-deck__title', week.title),
        span('quiz-deck__tagline', week.tagline),
        ...score(idsOf(week)))),
      deck('', 'quiz-deck quiz-deck--mix', startMix,
        span('quiz-deck__week', icon('fa-random'), ' All weeks'),
        span('quiz-deck__title', 'Mixed bag'),
        span('quiz-deck__tagline', `${MIX_LENGTH} random questions from the whole course.`),
        span('quiz-deck__score', `${ids.length} questions in the pool`)),
      deck('sample-exam', 'quiz-deck quiz-deck--exam', startExam,
        span('quiz-deck__week', icon('fa-pencil'), ' Exam practice'),
        span('quiz-deck__title', exam.title),
        span('quiz-deck__tagline', exam.tagline),
        ...score(idsOf(exam)))]];
}
