import { ENGLISH_LEVELS } from '@firebase-api/constants';
import {
  EXAM_REFERENCE_ID,
  EnglishLevel,
  Lesson,
  LessonContent,
  QuizExtended,
} from '@firebase-api/models';

/**
 * Seed content for the mock data layer (no backend needed).
 * Questions are [question, correct answer, ...wrong answers].
 */
type Question = [string, string, string, string, string];

interface LessonSeed {
  level: EnglishLevel;
  title: string;
  html: string;
  image: string;
  video?: string;
  quiz: [Question, Question, Question];
}

/** Level check: 4 questions per level, A1 to C2 */
const EXAM: Record<EnglishLevel, Question[]> = {
  A1: [
    ['She ___ a student.', 'is', 'am', 'are', 'be'],
    ['I ___ coffee every morning.', 'drink', 'drinks', 'drinking', 'drank'],
    ['This is ___ apple.', 'an', 'a', 'the', 'two'],
    ['___ do you live? In Kyiv.', 'Where', 'Who', 'When', 'What'],
  ],
  A2: [
    ['Yesterday we ___ to the cinema.', 'went', 'go', 'goes', 'going'],
    ['My brother is ___ than me.', 'taller', 'tall', 'tallest', 'more tall'],
    ['There ___ any milk in the fridge.', "isn't", "aren't", "don't", 'not'],
    [
      'I am ___ to visit London next year.',
      'going',
      'go',
      'will going',
      'went',
    ],
  ],
  B1: [
    ['I ___ here for three years.', 'have lived', 'live', 'am living', 'lived'],
    [
      'If it rains, we ___ at home.',
      'will stay',
      'would stay',
      'stayed',
      'stay',
    ],
    [
      'You ___ wear a seatbelt. It is the law.',
      'must',
      'might',
      'can',
      'would',
    ],
    [
      'She asked me ___ I was from.',
      'where',
      'where was',
      'that where',
      'what',
    ],
  ],
  B2: [
    [
      'The report ___ by the team last week.',
      'was finished',
      'finished',
      'has finish',
      'is finishing',
    ],
    [
      'If I ___ more time, I would learn Spanish.',
      'had',
      'have',
      'will have',
      'would have',
    ],
    [
      'He said he ___ the book the day before.',
      'had read',
      'reads',
      'has read',
      'will read',
    ],
    ['I wish I ___ speak French fluently.', 'could', 'can', 'will', 'must'],
  ],
  C1: [
    [
      'Not only ___ late, but he also forgot the documents.',
      'did he arrive',
      'he arrived',
      'he did arrive',
      'arrived he',
    ],
    [
      'The plan was ___ to fail from the start.',
      'bound',
      'tied',
      'forced',
      'made',
    ],
    [
      'She is said ___ the best surgeon in the country.',
      'to be',
      'being',
      'to being',
      'that is',
    ],
    [
      'Hardly ___ the room when the phone rang.',
      'had she entered',
      'she had entered',
      'did she enter',
      'she entered',
    ],
  ],
  C2: [
    [
      'It is high time we ___ a decision.',
      'made',
      'make',
      'will make',
      'making',
    ],
    [
      'Were it not for your help, I ___ failed.',
      'would have',
      'will have',
      'had',
      'have',
    ],
    [
      'The proposal met with ___ opposition from all sides.',
      'fierce',
      'strong-willed',
      'hard',
      'heavy-handed',
    ],
    [
      'It was the manager ___ made the final call.',
      'who',
      'whom',
      'whose',
      'which',
    ],
  ],
};

const LESSONS: LessonSeed[] = [
  {
    level: 'A1',
    title: 'This, that, these, those',
    image: 'assets/images/lessons/this-that.svg',
    video: 'Q4K0QllMCOk',
    html: '<h2>This, these</h2><p>Use <strong>this</strong> (one) and <strong>these</strong> (many) for things that are near you.</p><ul><li><strong>This</strong> is my new watch.</li><li><strong>These</strong> are my sisters Anna and Jenny.</li></ul><h2>That, those</h2><p>Use <strong>that</strong> (one) and <strong>those</strong> (many) for things that are far from you.</p><ul><li><strong>That</strong> man is very strange.</li><li>I need <strong>those</strong> boxes over there.</li></ul><h2>This is John</h2><p>We use <em>this</em> to introduce people and on the phone: <em>Hi, this is Tim.</em></p>',
    quiz: [
      ['___ is my new watch. (near, one)', 'This', 'That', 'These', 'Those'],
      ['I need ___ boxes over there.', 'those', 'these', 'this', 'that'],
      [
        '___ are my sisters Anna and Jenny. (near)',
        'These',
        'Those',
        'That',
        'This',
      ],
    ],
  },
  {
    level: 'A1',
    title: 'Present simple of "to be"',
    image: 'assets/images/lessons/be.svg',
    video: '',
    html: "<h2>Am, is, are</h2><p><strong>I am</strong>, <strong>he / she / it is</strong>, <strong>we / you / they are</strong>.</p><p><em>They</em> can be people and things. Don't forget the subject: <em>It is cold</em>, not <em>Is cold</em>.</p><h2>Short answers</h2><p><em>Are you happy? Yes, I am.</em> (not <em>Yes, I'm</em>)</p><h2>We use be for</h2><ul><li>who we are, age, job, nationality</li><li>feelings, colours, prices, weather, time</li></ul>",
    quiz: [
      ['She ___ a doctor.', 'is', 'am', 'are', 'be'],
      ['Are you happy? Yes, I ___.', 'am', "'m", 'are', 'do'],
      ['___ cold today.', 'It is', 'Is', 'They are', 'Am'],
    ],
  },
  {
    level: 'A1',
    title: 'At, in, on: prepositions of time',
    image: 'assets/images/lessons/at-in-on.svg',
    video: '',
    html: '<h2>At</h2><p>Clock times and points in time: <em>at 8:30, at noon, at night, at the weekend</em>.</p><h2>On</h2><p>Days and dates: <em>on Monday, on 24th August, on my birthday</em>.</p><h2>In</h2><p>Parts of the day, months, seasons, years: <em>in the morning, in January, in summer, in 2026</em>.</p><p>No preposition with <em>last, next, every, this</em>: <em>next week, every day</em>.</p>',
    quiz: [
      ["The lesson starts ___ 9 o'clock.", 'at', 'on', 'in', 'by'],
      ['My birthday is ___ 24th August.', 'on', 'at', 'in', 'to'],
      ['We go skiing ___ winter.', 'in', 'on', 'at', 'for'],
    ],
  },
  {
    level: 'A1',
    title: 'Present continuous',
    image: 'assets/images/lessons/present-continuous.svg',
    video: '',
    html: "<h2>Form</h2><p><strong>am / is / are + verb-ing</strong>: <em>I am writing a book. She is listening to the radio. They are doing homework.</em></p><h2>Negative and questions</h2><p><em>I'm not writing. She isn't listening. Are you working?</em></p><h2>Use</h2><ul><li>actions happening <strong>now</strong>: <em>I'm watching TV.</em></li><li>things happening <strong>around now</strong>: <em>I'm reading a very good book these days.</em></li></ul><p>Time words: now, at the moment, today, these days, this week.</p>",
    quiz: [
      [
        'She ___ to the radio now.',
        'is listening',
        'listens',
        'listen',
        'are listening',
      ],
      ['They ___ their homework.', 'are doing', 'is doing', 'does', 'do'],
      [
        'Are you writing a book? No, I ___.',
        "'m not",
        'not am',
        "amn't",
        "don't",
      ],
    ],
  },
  {
    level: 'A1',
    title: 'Past Simple tense',
    image: 'assets/images/lessons/past-simple.svg',
    video: '',
    html: "<h2>One form for all</h2><p>Regular verbs add <strong>-ed</strong>: <em>played, cooked, watched</em>. If a verb ends in -e, add -d: <em>lived, smiled</em>.</p><h2>Negatives and questions</h2><p>Use <strong>didn't / did</strong> + base verb: <em>They didn't live in Spain. Did they live in Spain?</em></p><h2>Irregular verbs</h2><p><em>go → went</em>, but <em>You didn't go</em> and <em>Did you go?</em></p>",
    quiz: [
      ['They ___ in Spain last year.', 'lived', 'live', 'lives', 'living'],
      ['She ___ open the door.', "didn't", 'not', "doesn't", 'no'],
      ['Did you ___ to the concert?', 'go', 'went', 'gone', 'going'],
    ],
  },
  {
    level: 'A1',
    title: 'The, an, a',
    image: 'assets/images/lessons/articles.svg',
    video: '',
    html: '<h2>Use a / an</h2><p>First mention, jobs and descriptions: <em>I saw an old woman with a dog. Paula is a teacher.</em></p><h2>Use the</h2><p>Second mention, specific things, only one: <em>The man was British. Open the door. The moon looks beautiful.</em></p><h2>No article</h2><p>General meaning with plural or uncountable nouns: <em>I love music. Children are often difficult.</em></p>',
    quiz: [
      ['Paula is ___ teacher.', 'a', 'an', 'the', '—'],
      ['I saw a man. ___ man was old.', 'The', 'A', 'An', '—'],
      ["I don't drink ___ milk.", '—', 'a', 'an', 'the'],
    ],
  },
  {
    level: 'A2',
    title: 'What happened? Past Simple',
    image: 'assets/images/lessons/past-simple.svg',
    html: "<h2>Talk about the past</h2><p>Regular verbs end in <strong>-ed</strong>: <em>played, watched</em>. Many common verbs are irregular: <em>go → went, see → saw, eat → ate</em>.</p><p>For questions and negatives use <strong>did / didn't</strong> + the base verb: <em>Did you see it? I didn't go.</em></p>",
    quiz: [
      ['She ___ her homework last night.', 'did', 'does', 'do', 'doing'],
      ['I ___ him at the party.', 'saw', 'see', 'seen', 'seeing'],
      ['___ you watch the match?', 'Did', 'Do', 'Were', 'Have'],
    ],
  },
  {
    level: 'A2',
    title: 'Bigger, better: comparatives',
    image: 'assets/images/lessons/comparatives.svg',
    html: '<h2>Compare things</h2><p>Short adjectives take <strong>-er</strong>: <em>fast → faster</em>. Long adjectives use <strong>more</strong>: <em>more interesting</em>. Then add <strong>than</strong>.</p><p>Irregular: <em>good → better, bad → worse</em>.</p>',
    quiz: [
      [
        'This book is ___ than that one.',
        'more interesting',
        'interesting',
        'most interesting',
        'interestinger',
      ],
      [
        'Her English is ___ than mine.',
        'better',
        'gooder',
        'best',
        'more good',
      ],
      ['Winter is ___ than autumn.', 'colder', 'more cold', 'coldest', 'cold'],
    ],
  },
  {
    level: 'B1',
    title: 'Life experience: Present Perfect',
    image: 'assets/images/lessons/present-perfect.svg',
    html: '<h2>Connect past and now</h2><p>Form: <strong>have / has + past participle</strong>.</p><ul><li>I <strong>have visited</strong> Prague twice. (experience)</li><li>She <strong>has lived</strong> here since 2020. (still true)</li><li><strong>Have</strong> you ever <strong>tried</strong> sushi?</li></ul>',
    quiz: [
      [
        'I ___ never ___ a horse.',
        'have / ridden',
        'has / rode',
        'have / rode',
        'am / riding',
      ],
      [
        'She ___ here since 2021.',
        'has worked',
        'worked',
        'works',
        'is working',
      ],
      ['___ you ever been to Spain?', 'Have', 'Did', 'Are', 'Do'],
    ],
  },
  {
    level: 'B1',
    title: 'What if? First conditional',
    image: 'assets/images/lessons/first-conditional.svg',
    html: "<h2>Real possibilities</h2><p><strong>If + Present Simple, will + base verb.</strong></p><ul><li>If you <strong>study</strong>, you <strong>will pass</strong>.</li><li>If it <strong>rains</strong>, we <strong>won't go</strong> out.</li></ul><p>Do not use <em>will</em> after <em>if</em>.</p>",
    quiz: [
      [
        'If he ___ hard, he will win.',
        'trains',
        'will train',
        'trained',
        'would train',
      ],
      ['We ___ late if we miss the bus.', 'will be', 'are', 'would be', 'were'],
      [
        'If you call me, I ___ you.',
        'will answer',
        'answer',
        'answered',
        'would answered',
      ],
    ],
  },
  {
    level: 'B2',
    title: 'Who did it? The Passive',
    image: 'assets/images/lessons/passive.svg',
    html: '<h2>Focus on the action</h2><p>Form: <strong>to be + past participle</strong>.</p><ul><li>The app <strong>was created</strong> in 2024.</li><li>English <strong>is spoken</strong> in many countries.</li><li>The room <strong>is being cleaned</strong> now.</li></ul><p>Add <strong>by</strong> only when the doer matters.</p>',
    quiz: [
      [
        'The window ___ yesterday.',
        'was broken',
        'broke',
        'is broken',
        'has break',
      ],
      ['Many films ___ in this city.', 'are made', 'make', 'is made', 'made'],
      [
        'The report ___ at the moment.',
        'is being written',
        'writes',
        'is write',
        'was writing',
      ],
    ],
  },
  {
    level: 'B2',
    title: 'Dreaming: Second & third conditional',
    image: 'assets/images/lessons/conditionals.svg',
    html: '<h2>Unreal situations</h2><p><strong>Second:</strong> If + Past Simple, would + base verb (now / future).</p><p><strong>Third:</strong> If + Past Perfect, would have + past participle (past).</p><ul><li>If I <strong>had</strong> a car, I <strong>would drive</strong> to work.</li><li>If I <strong>had studied</strong>, I <strong>would have passed</strong>.</li></ul>',
    quiz: [
      [
        'If I ___ rich, I would travel more.',
        'were',
        'am',
        'will be',
        'would be',
      ],
      [
        'If she ___ earlier, she would have caught the train.',
        'had left',
        'left',
        'leaves',
        'would leave',
      ],
      [
        'I ___ the job if I had applied.',
        'would have got',
        'would get',
        'got',
        'will get',
      ],
    ],
  },
  {
    level: 'C1',
    title: 'Emphasis with inversion',
    image: 'assets/images/lessons/inversion.svg',
    html: '<h2>Sound more formal</h2><p>After negative adverbs, put the auxiliary before the subject.</p><ul><li><strong>Never have I</strong> seen such a view.</li><li><strong>Rarely does he</strong> arrive late.</li><li><strong>Not only did she</strong> win, but she also broke the record.</li></ul>',
    quiz: [
      [
        'Never ___ such a beautiful place.',
        'have I seen',
        'I have seen',
        'I saw',
        'did I seen',
      ],
      [
        'Rarely ___ so honest.',
        'is a person',
        'a person is',
        'does a person',
        'person is',
      ],
      [
        'Only after the call ___ the truth.',
        'did she learn',
        'she learned',
        'she did learn',
        'learned she',
      ],
    ],
  },
  {
    level: 'C1',
    title: 'Mixed conditionals',
    image: 'assets/images/lessons/mixed.svg',
    html: '<h2>Past cause, present result</h2><p><strong>If + Past Perfect, would + base verb</strong> links a past condition to a present result.</p><ul><li>If I <strong>had taken</strong> that job, I <strong>would be</strong> living abroad now.</li></ul><p>And the other way: <strong>If + Past Simple, would have + participle</strong>.</p>',
    quiz: [
      [
        'If I had taken it, I ___ abroad now.',
        'would be living',
        'would have lived',
        'lived',
        'am living',
      ],
      [
        'If she were braver, she ___ the offer.',
        'would have accepted',
        'would accept',
        'accepted',
        'accepts',
      ],
      [
        'If we ___ earlier, we would be home now.',
        'had left',
        'left',
        'leave',
        'would leave',
      ],
    ],
  },
  {
    level: 'C2',
    title: 'Cleft sentences',
    image: 'assets/images/lessons/cleft.svg',
    html: '<h2>Put the focus where you want it</h2><ul><li><strong>It was Maria who</strong> solved the problem.</li><li><strong>What I need is</strong> a quiet place to think.</li><li><strong>All she wanted was</strong> a little respect.</li></ul><p>They add emphasis without changing the meaning.</p>',
    quiz: [
      ['___ I need is more time.', 'What', 'That', 'Which', 'It'],
      ['It was in 2019 ___ we first met.', 'that', 'what', 'when did', 'who'],
      ['All he wanted ___ to be heard.', 'was', 'were', 'is being', 'been'],
    ],
  },
  {
    level: 'C2',
    title: 'The subjunctive',
    image: 'assets/images/lessons/subjunctive.svg',
    html: '<h2>Formal wishes and demands</h2><p>After verbs like <em>suggest, insist, demand, recommend</em>, use the base form.</p><ul><li>I suggest that he <strong>be</strong> present.</li><li>It is vital that she <strong>arrive</strong> on time.</li><li>If need <strong>be</strong>, we will adjust the plan.</li></ul>',
    quiz: [
      [
        'The board demands that he ___ immediately.',
        'resign',
        'resigns',
        'resigned',
        'will resign',
      ],
      [
        'It is essential that every student ___ on time.',
        'be',
        'is',
        'are',
        'was',
      ],
      [
        'She insisted that the meeting ___ postponed.',
        'be',
        'is',
        'was being',
        'has',
      ],
    ],
  },
];

const BASE_TIME = new Date('2026-01-01T00:00:00Z').getTime();

const toQuiz = (
  referenceId: string,
  level: EnglishLevel,
  [question, correct, ...wrong]: Question,
  index: number,
): QuizExtended => ({
  id: `${referenceId}-${index}`,
  referenceId,
  level,
  question,
  correctAnswer: correct,
  answers: [correct, ...wrong],
  createdAt: new Date(BASE_TIME + index * 1000),
});

export const seedLessons = (): Lesson[] =>
  LESSONS.map((lesson, index) => ({
    id: `lesson-${index + 1}`,
    level: lesson.level,
    title: lesson.title,
    imageURL: lesson.image,
    createdAt: new Date(BASE_TIME + index * 1000),
  }));

export const seedLessonContent = (): LessonContent[] =>
  LESSONS.map((lesson, index) => ({
    lessonId: `lesson-${index + 1}`,
    contentHTML: lesson.html,
    videoURL: lesson.video
      ? `https://www.youtube.com/embed/${lesson.video}`
      : '',
  }));

export const seedQuizzes = (): QuizExtended[] => [
  ...ENGLISH_LEVELS.flatMap((level) =>
    EXAM[level].map((q, i) =>
      toQuiz(
        EXAM_REFERENCE_ID,
        level,
        q,
        ENGLISH_LEVELS.indexOf(level) * 10 + i,
      ),
    ),
  ),
  ...LESSONS.flatMap((lesson, lessonIndex) =>
    lesson.quiz.map((q, i) =>
      toQuiz(
        `lesson-${lessonIndex + 1}`,
        lesson.level,
        q,
        1000 + lessonIndex * 10 + i,
      ),
    ),
  ),
];
