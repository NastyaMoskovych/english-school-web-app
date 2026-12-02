import { ENGLISH_LEVELS } from '@firebase-api/constants';
import {
  EXAM_REFERENCE_ID,
  EnglishLevel,
  Lesson,
  QuizExtended,
} from '@firebase-api/models';
import { LessonContentView } from '@shared/models';
import { Question, REAL_LESSONS as LESSONS } from './real-lessons';

/**
 * Seed content for the mock data layer (no backend needed).
 * Questions are [question, correct answer, ...wrong answers].
 */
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

export const seedLessonContent = (): LessonContentView[] =>
  LESSONS.map((lesson, index) => ({
    lessonId: `lesson-${index + 1}`,
    contentHTML: lesson.html,
    videoURL: lesson.video
      ? `https://www.youtube.com/embed/${lesson.video}`
      : '',
    summary: lesson.summary,
    takeaways: lesson.takeaways,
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
