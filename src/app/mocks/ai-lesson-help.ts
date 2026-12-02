import { AiHelpMode } from '@app/shared/models';

interface LessonHelp {
  match: RegExp;
  simpler: string[];
  ukrainian: string[];
  example: string[];
}

/**
 * Canned answers that stand in for the AI tutor. In the real app the same
 * request goes to the backend together with the lesson text as context.
 */
const HELP: LessonHelp[] = [
  {
    match: /this, that/i,
    simpler: [
      'Near me → this (one) or these (many).',
      'Far from me → that (one) or those (many).',
      'Touch it or point at it? Say “this”. Too far to touch? Say “that”.',
    ],
    ukrainian: [
      'this / these — те, що поруч із тобою (цей, ці).',
      'that / those — те, що далеко (той, ті).',
      '“This is Anna” — так представляють людину або кажуть по телефону.',
    ],
    example: [
      'This is my phone. (it is in my hand)',
      'Those birds are beautiful. (they are far away)',
      'Hello, this is Max. (on the phone)',
    ],
  },
  {
    match: /to be/i,
    simpler: [
      'I → am. He, she, it → is. We, you, they → are.',
      'Never skip the little word: “It is cold”, not “Cold”.',
      'Short answer “yes”? Keep it full: “Yes, I am.”',
    ],
    ukrainian: [
      'I am · he/she/it is · we/you/they are — «бути» змінюється за особою.',
      'В англійській завжди потрібен підмет: “It is cold.” (холодно)',
      'У короткій позитивній відповіді не скорочуємо: “Yes, I am.”',
    ],
    example: [
      'She is a doctor.',
      'We are at school today.',
      'Are you happy? Yes, I am.',
    ],
  },
  {
    match: /at, in, on/i,
    simpler: [
      'AT = a small exact point: 3 o’clock, night.',
      'ON = one day: Monday, 6 March.',
      'IN = a longer time: May, summer, 1990.',
    ],
    ukrainian: [
      'at — точний час: at 3 o’clock, at night.',
      'on — дні та дати: on Sunday, on 6 March.',
      'in — місяці, пори року, роки: in May, in 1990.',
    ],
    example: [
      'The lesson starts at 9 o’clock.',
      'My birthday is on 24 August.',
      'We go skiing in winter.',
    ],
  },
  {
    match: /present continuous/i,
    simpler: [
      'Happening right now? Use am / is / are + verb with -ing.',
      'I am eating. She is reading. They are playing.',
      'Clue words: now, at the moment, today.',
    ],
    ukrainian: [
      'am / is / are + дієслово з -ing — дія відбувається зараз.',
      'Також для тимчасових речей: “I am living in Kyiv this year.”',
      'Слова-підказки: now, at the moment, today, these days.',
    ],
    example: [
      'I am reading a book now.',
      'She is not sleeping at the moment.',
      'Are they playing football today?',
    ],
  },
  {
    match: /past simple/i,
    simpler: [
      'Finished in the past? Add -ed: played, lived, watched.',
      'No, or a question? Use did / didn’t + the normal verb.',
      'The verb does not change for he or I: “he lived”, “I lived”.',
    ],
    ukrainian: [
      'Правильні дієслова: додаємо -ed (lived, played, watched).',
      'Заперечення й питання: did / didn’t + дієслово без змін.',
      'Форма одна для всіх: I lived, he lived, they lived.',
    ],
    example: [
      'I watched a film yesterday.',
      'She didn’t play tennis last week.',
      'Did you live in Lviv?',
    ],
  },
  {
    match: /the, an, a/i,
    simpler: [
      'First time you talk about it → a / an.',
      'Second time, or only one exists → the.',
      'Plural or “general” things → no article.',
    ],
    ukrainian: [
      'a / an — вперше згадуємо, професія, опис.',
      'the — вже відомий предмет, єдиний у своєму роді.',
      'Без артикля — загальне значення з множиною або незлічуваними.',
    ],
    example: [
      'I have a dog. The dog is very small.',
      'She is an engineer.',
      'I like music. (in general, no article)',
    ],
  },
  {
    match: /will vs/i,
    simpler: [
      'Decide right now, offer, promise → will.',
      'Plan already made, or you can see it coming → be going to.',
      'Just a guess about the future? Both are fine.',
    ],
    ukrainian: [
      'will — рішення «прямо зараз», пропозиція, обіцянка.',
      'be going to — заздалегідь спланована дія або очевидний знак.',
      'Загальні прогнози можна робити обома.',
    ],
    example: [
      'I’ll help you with that bag. (offer)',
      'I’m going to visit my gran on Sunday. (plan)',
      'Look at those clouds! It’s going to rain.',
    ],
  },
  {
    match: /all . every/i,
    simpler: [
      'ALL = the whole group together: all the students.',
      'EVERY = each one, but say it as one: every student.',
      'EACH = one by one: each student gets a book.',
    ],
    ukrainian: [
      'all + множина — вся група разом.',
      'every + однина — кожен у групі.',
      'each + однина — кожен окремо, по одному.',
    ],
    example: [
      'All the children are happy.',
      'Every day I walk to school.',
      'Each student has a different book.',
    ],
  },
];

const FALLBACK = {
  simpler: ['Read the key points once more, then try the quiz.'],
  ukrainian: ['Перечитай ключові пункти й пройди тест.'],
  example: ['Look at the examples in the lesson text.'],
};

export const getAiHelp = (title: string, mode: AiHelpMode): string[] =>
  HELP.find(({ match }) => match.test(title))?.[mode] ?? FALLBACK[mode];
