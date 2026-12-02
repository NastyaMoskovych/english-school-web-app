import { EnglishLevel } from '@firebase-api/models';

/** Questions are [question, correct answer, ...wrong answers]. */
export type Question = [string, string, string, string, string];

export interface LessonSeed {
  level: EnglishLevel;
  title: string;
  image: string;
  video: string;
  summary: string;
  takeaways: string[];
  html: string;
  quiz: Question[];
}

/**
 * Real lessons imported from the original English School platform
 * (text, infographics and videos), plus practice questions.
 */
export const REAL_LESSONS: LessonSeed[] = [
  {
    level: 'A1',
    title: 'This, that, these, those',
    image: 'assets/images/lessons/this-that.webp',
    video: 'Q4K0QllMCOk',
    summary: 'Point to things that are near or far, and introduce people.',
    takeaways: [
      'This / these: things that are near you',
      'That / those: things that are not near',
      'Use "This is…" to introduce people and on the phone',
    ],
    html: '<h2>This, these</h2><p>We use <strong>this</strong> and <strong>these</strong> for things that are here (near). <em>This</em> is singular and <em>these</em> is plural.</p><ul><li><strong>This</strong> is my new watch.</li><li><strong>These</strong> are my sisters Anna and Jenny.</li></ul><h2>That, those</h2><p>We use <strong>that</strong> and <strong>those</strong> for things that are there (not near). <em>That</em> is singular and <em>those</em> is plural.</p><ul><li><strong>That</strong> man is very strange.</li><li>I need <strong>those</strong> boxes over there.</li></ul><h2>With a noun or without a noun</h2><p>We can use this, that, these, those with a noun (this box, that car, etc.) or without a noun.</p><ul><li><strong>This</strong> watch is very expensive.</li><li>I like <strong>that</strong> woman in the park.</li><li>Who is <strong>that</strong>? (= that person)</li><li>‘What are <strong>those</strong>?’ ‘They are old pictures.’</li></ul><h2>This is John (introductions and on the phone)</h2><p>We use <em>this is</em> when we introduce people and on the telephone.</p><ul><li>Hi, <strong>this is</strong> Tim. (Tim on the telephone)</li><li>Laura: ‘Hi, Sara. <strong>This is</strong> my friend Paul.’ Sara: ‘Hi, Paul. Nice to meet you.’</li></ul>',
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
      ['Hi, Sara. ___ is my friend Paul.', 'This', 'These', 'Those', 'They'],
    ],
  },
  {
    level: 'A1',
    title: 'Present simple forms of ‘to be’ – am/is/are',
    image: 'assets/images/lessons/be.webp',
    video: 'LTR0FaDPU3w',
    summary: 'Say who you are, how old you are and what things are like.',
    takeaways: [
      'I am · he/she/it is · we/you/they are',
      'Always use a subject: "It is cold."',
      'In positive short answers do not shorten: "Yes, I am."',
    ],
    html: '<h2>The forms</h2><p>The present simple of the verb <strong>be</strong> has three forms:</p><ul><li><strong>I am.</strong></li><li><strong>He/She/It is.</strong></li><li><strong>We/You/They are.</strong></li></ul><h2>They = people and things</h2><p>We use <em>he</em> for a man, <em>she</em> for a woman, and <em>it</em> for a thing.</p><ul><li>He’s a little boy.</li><li>She’s beautiful.</li><li>I like this TV. It’s very big.</li></ul><p>We use <em>they</em> for people and for things.</p><ul><li>I love Sara and Jonas. They are my friends.</li><li>I love these chairs. They are very beautiful.</li></ul><h2>Don’t forget the subject</h2><p>We always need a subject before the verb.</p><ul><li>It is cold.</li><li><s>Is cold.</s></li><li>Sally is a wonderful woman.</li><li><s>Is a wonderful woman.</s></li></ul><h2>Contractions or short forms</h2><p>We use ’m, ’s and ’re with personal pronouns (I, you, he, etc.).</p><ul><li>I’m sad.</li><li>You’re tired.</li><li>She’s from Scotland.</li></ul><p>But we can also use ’s with names.</p><ul><li>Laura’s beautiful.</li><li>London’s an expensive city.</li></ul><h2>Contractions in short answers</h2><p>We can only use contractions in negative short answers. Not in positive short answers.</p><ul><li>Yes, I am.</li><li><s>Yes, I’m.</s></li><li>Yes, she is.</li><li><s>Yes, she’s.</s></li><li>Yes, they are.</li><li><s>Yes, they’re.</s></li></ul><h2>We use the verb be to talk about</h2><ul><li><strong>Who we are:</strong> I’m Steven, and this is Isabella. And this is my daughter, Alicia.</li><li><strong>Age:</strong> I’m 24 years old, and my father is 50.</li><li><strong>Job:</strong> I’m a teacher, and my wife is a doctor.</li><li><strong>Nationality:</strong> Alex is from Ireland, and Sonia is from Spain.</li><li><strong>Feelings:</strong> I’m scared. She is very tired.</li><li><strong>Colour:</strong> Our dog is black. His eyes are blue.</li><li><strong>Prices:</strong> It’s seven pounds. This T-shirt is twenty dollars.</li><li><strong>The weather:</strong> It’s sunny today. It is very cold this morning.</li><li><strong>The time:</strong> What time is it? It’s ten past four.</li><li><strong>Descriptions in general:</strong> He is very short and thin. The cars are old and cheap.</li></ul>',
    quiz: [
      ['She ___ a doctor.', 'is', 'am', 'are', 'be'],
      ['Are you happy? Yes, I ___.', 'am', '’m', 'are', 'do'],
      ['___ cold today.', 'It is', 'Is', 'They are', 'Am'],
      [
        'I love these chairs. ___ very beautiful.',
        'They are',
        'It is',
        'He is',
        'We is',
      ],
    ],
  },
  {
    level: 'A1',
    title: 'At, in, on – prepositions of time',
    image: 'assets/images/lessons/at-in-on.webp',
    video: 'j6yS2yUyOxo',
    summary: 'Choose the right preposition for times, days, months and years.',
    takeaways: [
      'at + clock time: at 3 o’clock, at night',
      'on + days and dates: on Sunday, on 6 March',
      'in + months, seasons, years: in May, in 1990',
    ],
    html: '<h2>At</h2><p>Use <strong>at</strong> with times of day, including mealtimes, bedtime, etc.</p><ul><li>at 3 o’clock, at 10.30 am, at noon, at dinnertime, at bedtime, at sunrise, at sunset, at the moment</li></ul><p>Use <strong>at</strong> in the following common expressions:</p><ul><li>at the weekend: I don’t usually work at the weekend.</li><li>at Christmas/Easter: I stay with my family at Christmas.</li><li>at the same time: We finished the test at the same time.</li><li>at present/at the moment: He’s not home at present. Try later.</li></ul><h2>In</h2><p>Use <strong>in</strong> with months, seasons, years, decades, centuries and long periods of time in general.</p><ul><li>in May, in the summer, in 1990, in the 1990s, in the 20th century, in the Ice Age, in the past/future</li></ul><h2>On</h2><p>Use <strong>on</strong> followed by days and dates.</p><ul><li>on Sunday, on Tuesday mornings, on 6 March, on 25 December 2010, on Christmas Day, on Independence Day, on my birthday, on New Year’s Eve</li></ul><h2>Parts of the day</h2><ul><li>in the morning</li><li>in the afternoon</li><li>in the evening</li><li>at night</li></ul><h2>Last, next, every and this</h2><p>When we say last, next, every, this, we do not use at, in, on.</p><ul><li>I went to London last June.</li><li><s>I went to London in last June.</s></li><li>He’s coming back next Tuesday.</li><li><s>He’s coming back on next Tuesday.</s></li><li>I go home every Easter.</li><li><s>I go home at every Easter.</s></li><li>We’ll call you this evening.</li><li><s>We’ll call you in this evening.</s></li></ul>',
    quiz: [
      ['The lesson starts ___ 9 o’clock.', 'at', 'on', 'in', 'by'],
      ['My birthday is ___ 24 August.', 'on', 'at', 'in', 'to'],
      ['We go skiing ___ winter.', 'in', 'on', 'at', 'for'],
      [
        'I’ll call you ___ evening. (this)',
        'this',
        'in this',
        'on this',
        'at this',
      ],
    ],
  },
  {
    level: 'A1',
    title: 'Present continuous – I’m doing, I’m not doing, Are you doing?',
    image: 'assets/images/lessons/present-continuous.webp',
    video: 'hU1--LlqZ9M',
    summary: 'Talk about what is happening now and around now.',
    takeaways: [
      'am / is / are + verb-ing',
      'Use it for actions now and temporary things these days',
      'Time words: now, at the moment, today, these days',
    ],
    html: '<p>We form the present continuous with <strong>am/is/are + the -ing form</strong> of the verb.</p><ul><li>I am writing a book.</li><li>She is listening to the radio.</li><li>They are doing their homework.</li></ul><p>The short forms of am/is/are are: ’m/’s/’re.</p><ul><li>I’m writing a book.</li><li>She’s listening to the radio.</li><li>They’re doing their homework.</li></ul><p>The negative short forms of am not/is not/are not are: ’m not/isn’t/aren’t.</p><ul><li>I’m not writing a book.</li><li>She isn’t listening to the radio.</li><li>They aren’t doing their homework.</li></ul><p>Note that we can use short forms only in negative short answers, but not in positive short answers.</p><ul><li>‘Are you writing a book?’ ‘No, I’m not/I am not.’</li><li>‘Are you writing a book?’ ‘Yes, I am.’</li><li><s>‘Are you writing a book?’ ‘Yes, I’m.’</s></li></ul><h2>Actions happening now</h2><p>We use the present continuous for things happening now, at the moment of speaking.</p><ul><li>‘What are you doing?’ ‘I’m watching TV.’</li></ul><h2>Actions happening around now</h2><p>We use the present continuous for temporary things that are happening around now (= not at the moment of speaking but these days, or weeks, etc.).</p><ul><li>I’m reading a very good book at the moment. (= I’m not reading it at the moment I’m speaking, but I’m reading it these days.)</li></ul><h2>Now, these days, at the moment, etc.</h2><p>We use the present continuous with time expressions that mean ‘now’ or ‘around now’: now, at the moment, at present, today, these days, this week, etc.</p>',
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
        '’m not',
        'not am',
        'amn’t',
        'don’t',
      ],
      [
        'I’m ___ a very good book these days.',
        'reading',
        'read',
        'reads',
        'to read',
      ],
    ],
  },
  {
    level: 'A1',
    title: 'Past Simple tense',
    image: 'assets/images/lessons/past-simple.webp',
    video: 'lGDpVzuAw10',
    summary:
      'Talk about finished actions: regular and irregular verbs, negatives and questions.',
    takeaways: [
      'Regular verbs: add -ed (lived, played, watched)',
      'Negative and questions: didn’t / did + base verb',
      'One form for all subjects: I lived, he lived',
    ],
    html: '<h2>One form for all subjects</h2><p>In the present simple we say <em>I live, you live, we live, they live</em>, but <em>he lives, she lives, it lives</em>. For the past simple it is much easier: there is only one form of each verb.</p><p>The exception is <strong>to be</strong>, which has two forms: <em>was</em> and <em>were</em>.</p><ul><li>I lived … / You lived … / We lived … / They lived …</li><li>He lived … / She lived … / It lived …</li></ul><h2>How can you make a past tense verb?</h2><p>To make a past tense verb, we normally just add <strong>-ed</strong> to a regular verb.</p><ul><li>play → played, rain → rained, cook → cooked</li><li>watch → watched, need → needed, want → wanted</li></ul><p>If the regular verb already ends in -e, we just add -d.</p><ul><li>live → lived, smile → smiled, dance → danced</li></ul><p>Examples with regular verbs:</p><ul><li>I played my guitar yesterday.</li><li>It rained last night.</li><li>He fixed his bike last weekend.</li><li>Angela watched TV all night.</li><li>Paul wanted to go to the museum.</li></ul><h2>Pronunciation of -ed</h2><p>The final -ed is pronounced in three different ways: <strong>/d/</strong>, <strong>/t/</strong> and <strong>/id/</strong>.</p><ul><li>played, rained: /d/</li><li>cooked, watched: /t/</li><li>needed, wanted: /id/</li></ul><h2>Negative sentences</h2><p>In the present simple we use don’t/doesn’t. In the past simple we only have one auxiliary: <strong>didn’t</strong>, for all subjects.</p><ul><li>They live in Spain. → They <strong>didn’t</strong> live in Spain.</li><li><s>They didn’t lived in Spain.</s></li></ul><p>The verb after didn’t is always the base form of the infinitive.</p><ul><li>I didn’t play the piano.</li><li>She didn’t live in Italy.</li><li>We didn’t need a dictionary.</li><li>Jack didn’t want to go.</li></ul><h2>Questions</h2><p>We add <strong>did</strong> to the beginning. Do and does are used in the present simple.</p><ul><li>They lived in Spain. → <strong>Did</strong> they live in Spain?</li><li><s>Did they lived in Spain?</s></li><li>Did you play football?</li><li>Did he want to go?</li><li>Did I need a ticket?</li></ul><h2>Short answers</h2><ul><li>Did you need my help? Yes, I did. / No, I didn’t.</li><li>Did she open the window? Yes, she did. / No, she didn’t.</li></ul><h2>Question words</h2><p>Use when, where, why, what, who, which, how before did.</p><ul><li>When did you arrive?</li><li>Where did they go?</li><li>Why did she leave early?</li><li>What did he say?</li><li>How did you learn English?</li></ul><h2>Irregular verbs</h2><p>Irregular verbs are only irregular in affirmative sentences, and there is only one form for each verb. <strong>go → went</strong> for all subjects.</p><ul><li>I went to the beach last weekend.</li><li>She went to the dentist last week.</li><li>They went to the library yesterday.</li></ul><p>In negatives and questions we use the base form.</p><ul><li>You went to the concert.</li><li>You <strong>didn’t go</strong> to the concert.</li><li><strong>Did</strong> you <strong>go</strong> to the concert?</li><li><s>You didn’t went to the concert.</s></li><li><s>Did you went to the concert?</s></li></ul>',
    quiz: [
      ['They ___ in Spain last year.', 'lived', 'live', 'lives', 'living'],
      ['She ___ open the door.', 'didn’t', 'not', 'doesn’t', 'no'],
      ['Did you ___ to the concert?', 'go', 'went', 'gone', 'going'],
      ['The past tense of go is ___.', 'went', 'goed', 'gone', 'going'],
    ],
  },
  {
    level: 'A1',
    title: 'The, an, a',
    image: 'assets/images/lessons/articles.webp',
    video: 'sA6tXGCdG34',
    summary: 'Know when to use a/an, the, or no article.',
    takeaways: [
      'a / an: first mention, jobs and descriptions',
      'the: second mention, specific things, only one',
      'No article: general meaning with plural or uncountable nouns',
    ],
    html: '<h2>Use a/an</h2><p><strong>First mention.</strong> We use a/an when we mention something for the first time.</p><ul><li>I saw an old woman with a dog in the park.</li></ul><p><strong>Jobs and descriptions.</strong> We use a/an to talk about people’s jobs or to say what kind of person or thing something/somebody is.</p><ul><li>Paula is a teacher.</li><li>Paris is an interesting city.</li><li>When I was a teenager, I enjoyed sleeping.</li></ul><p>Note that you cannot use singular countable nouns alone (without a, the, my, etc.).</p><ul><li><s>I don’t have driving license.</s></li><li>I don’t have a driving license.</li><li><s>This hotel doesn’t have spa.</s></li><li>This hotel doesn’t have a spa.</li></ul><h2>Use the</h2><p><strong>Second mention.</strong> We use the when we mention something for the second time.</p><ul><li>A man and a woman sat in front of me. The man was British, but I think the woman wasn’t.</li></ul><p><strong>Specific things.</strong> We use the to talk about specific things or people, when it’s clear which things or people we are talking about.</p><ul><li>‘Where are the kids?’ ‘They’re in the garden.’ (= We know which kids and which garden.)</li><li>Can you open the door? (= We know which door.)</li></ul><p><strong>There is only one.</strong> We use the when there’s only one of something.</p><ul><li>This company is very profitable. The manager must be really good.</li><li>I’d like to live in this country, but not in the capital.</li><li>The moon looks beautiful today.</li></ul><p><strong>Common places in town.</strong> With places in a town where we commonly go (the park, the cinema, the doctor, etc.).</p><ul><li>I’m going to the bank.</li><li>I found Peter at the station.</li><li>I’m at the library.</li></ul><h2>Use no article</h2><p><strong>General meaning.</strong> We do not use an article before plural or uncountable nouns to talk about something in general.</p><ul><li>I don’t drink milk.</li><li>Women drive more cautiously than men.</li></ul><p>Compare:</p><ul><li>I love music. (= Music in general.)</li><li>I loved the music at the party. (= Specific music.)</li><li>Children are often difficult. (= Children in general.)</li><li>They are a nice family. The children are very funny. (= The children in that family.)</li></ul>',
    quiz: [
      ['Paula is ___ teacher.', 'a', 'an', 'the', '—'],
      ['I saw a man. ___ man was old.', 'The', 'A', 'An', '—'],
      ['I don’t drink ___ milk.', '—', 'a', 'an', 'the'],
      ['Paris is ___ interesting city.', 'an', 'a', 'the', '—'],
    ],
  },
  {
    level: 'A2',
    title: 'Will vs be going to – Future forms',
    image: 'assets/images/lessons/will-going-to.webp',
    video: '5BrGFkTzj88',
    summary:
      'Know when to use will and when to use be going to for the future.',
    takeaways: [
      'will: instant decisions, offers, promises',
      'be going to: prior plans, evidence, about to happen',
      'Both work for general predictions',
    ],
    html: '<p>In general, <strong>will</strong> and <strong>going to</strong> are used to talk about the future.</p><ul><li>I will help you tomorrow. (Tomorrow is in the future)</li><li>I think it’s going to rain later. (Later is a non-specific time in the future)</li><li>We will visit you next week.</li><li>They’re going to get married next year.</li></ul><h2>Future predictions</h2><p>Both will and going to can be used for making predictions about the future without having a real difference in meaning. We think or expect something to happen in the future.</p><ul><li>I think it will rain tomorrow.</li><li>I think it’s going to rain tomorrow.</li><li>I’m sure you will do well in your exam.</li><li>I’m sure you’re going to do well in your exam.</li></ul><h2>Uses of WILL</h2><ul><li><strong>Instant decision.</strong> We decide at the same time the words are spoken. I’m thirsty. I think I’ll buy a drink.</li><li><strong>Offer.</strong> You look tired. I’ll cook dinner tonight. / I’ll drive you to work tomorrow if you like.</li><li><strong>Promise.</strong> I promise I will call you every day. / Don’t worry, we’ll make sure nothing happens to you.</li><li><strong>Threat.</strong> If you don’t stop, I will tell your mother. / You’ll pay for this!</li><li><strong>Habit, predictable behaviour.</strong> My son will fall asleep whenever we travel anywhere by car.</li><li><strong>Refusal (won’t).</strong> I don’t care what you say, I won’t do it! / My car won’t start.</li></ul><h2>Uses of GOING TO</h2><p>Be going to is normally used to indicate the future but with some type of connection to the present.</p><ul><li><strong>Prior plan.</strong> You have already decided to do something. They’re going to get married next year. / I’m going to accept the job offer.</li><li><strong>Evidence and signs.</strong> Something is likely to happen based on the evidence you have. I think it’s going to rain – I just felt some drops. / Jack hasn’t studied. He’s not going to pass his exam.</li><li><strong>About to happen.</strong> Watch out! It’s going to fall on you! / Run! I think it’s going to explode.</li></ul><h2>Compare will vs. going to</h2><p>If someone asks ‘What are you going to do tonight?’, you can say ‘I’m going to watch a movie.’ I use going to because it is a plan I made earlier. In this case we cannot use will.</p><p>But if I haven’t made any plans for this evening, I could say ‘I will probably watch TV.’ or ‘I’m probably going to watch TV.’ We can use either because we are predicting what will probably happen.</p>',
    quiz: [
      [
        'I’m thirsty. I think I ___ buy a drink. (instant decision)',
        '’ll',
        'am going to',
        'will to',
        'going',
      ],
      [
        'Look at those black clouds. It ___ rain.',
        'is going to',
        'will to',
        'goes to',
        'going to',
      ],
      [
        'They ___ get married next year. (they have planned it)',
        '’re going to',
        'will to',
        'are will',
        'going',
      ],
      [
        'I don’t care what you say, I ___ do it!',
        'won’t',
        'don’t will',
        'am not going',
        'willn’t',
      ],
    ],
  },
  {
    level: 'A2',
    title: 'All – Every – Each',
    image: 'assets/images/lessons/all-every-each.webp',
    video: 'y6iM7q5LH88',
    summary: 'Learn the difference between all, every and each.',
    takeaways: [
      'All: the whole group, plural noun',
      'Every: each one in a group, singular noun',
      'Each: one at a time, individually',
    ],
    html: '<h2>What is the difference between all, every and each?</h2><ul><li>We use <strong>all</strong> to talk about the total number of things, with everything considered as one group and not individually. A minimum of three things (for two, use <em>both</em>).</li><li>We use <strong>every</strong> to talk about things collectively as a group more than individually. Usually a large number, never two.</li><li>We use <strong>each</strong> to talk about the individual members of a group as separate items. Usually a small number, two or more.</li></ul><h2>All + plural noun</h2><ul><li>All houses need to have a roof.</li><li>All elephants are slow. (a generalization)</li></ul><h2>Every / each + singular noun</h2><ul><li>Every house on the street looks the same. (the houses collectively)</li><li>Each house on the street has a different number. (one by one)</li></ul><h2>Every + number + plural noun</h2><p>Every can be used for how often something happens.</p><ul><li>I take a break every two hours.</li><li>every ten days, every five minutes</li></ul><h2>Each + of + object pronoun</h2><ul><li>She gave each of us a small gift. (a gift to each of us individually)</li></ul><h2>Each and every</h2><p>Each considers all members individually while every refers to all members of a group collectively.</p><ul><li>Each book in the course must be read before the end of the semester.</li><li>Every book in the course must be read before the end of the semester.</li></ul><p>We cannot use each with almost or nearly. Here we use every.</p><ul><li><s>Almost each car pollutes the environment.</s></li><li>Almost every car pollutes the environment.</li></ul><h2>All and each</h2><p>All refers to the entire group as a whole. Each refers to the individual members of the group.</p><ul><li>I say goodbye to all of the students as they leave the room. (I just say goodbye once)</li><li>I say goodbye to each student as they leave the room. (Goodbye Ange, goodbye Diego…)</li></ul><h2>All and every</h2><p>All is with a plural noun and a plural verb. Every is with a singular noun and a singular verb.</p><ul><li>All students receive a certificate.</li><li>Every student receives a certificate.</li></ul><p>We use all with uncountable nouns, not every.</p><ul><li>I like all music. (not every music)</li><li>Place all luggage on the scales. (not every luggage)</li></ul>',
    quiz: [
      ['___ elephants are slow.', 'All', 'Every', 'Each', 'Both'],
      ['I take a break ___ two hours.', 'every', 'all', 'each', 'both'],
      ['She gave ___ of us a small gift.', 'each', 'every', 'all', 'almost'],
      [
        'Almost ___ car pollutes the environment.',
        'every',
        'each',
        'both',
        'a',
      ],
    ],
  },
];
