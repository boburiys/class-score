// Teacher's grammar guide for American Language Hub 2 (F2), one entry per lesson code. Same markup as grammar.js:
// **word** = highlight, *text* = example. Traps are [wrong, right, why]. Written for adult learners whose first languages are Uzbek / Russian.
window.GRAMMAR_2 = {
/* ================= UNIT 1 ================= */
'1.1': {
  t: 'Question forms',
  gist: 'In English questions, a **helping verb** (do / does / did, am / is / are, was / were, have / has) comes **before the subject**. Uzbek and Russian make questions with intonation or a particle, so learners often keep statement word order.',
  form: { head: ['Tense', 'Yes/no question', 'Wh- question'], rows: [
    ['simple present', '**Do** you **have** children?', 'Where **does** he **work**?'],
    ['simple past', '**Did** you **enjoy** the party?', 'Where **did** you **study**?'],
    ['be / present progressive', '**Are** you **having** fun?', 'What **is** your favorite band?'],
    ['past of be', '**Were** you at school together?', 'Who **was** the first person you met?'],
    ['present perfect', '**Have** you ever **met** a famous person?', 'Where **have** you **been**?'] ] },
  use: ['Starting a conversation with someone new: *Are you having fun? How do you know Sam?*', 'Finding out facts and experiences: *Did you enjoy the ceremony? Have you ever been to Mexico?*', 'Keeping a conversation going: ask one question, answer, then ask one back.'],
  ex: ['**Do** you know our teacher?', 'How **did** you **meet** your best friend?', '**Have** you ever **been** to a wedding?', 'What **are** you **studying**?'],
  traps: [
    ['You like coffee?', '**Do** you like coffee?', 'Rising intonation alone works in Uzbek / Russian, but written and careful English needs the helping verb.'],
    ['Where you did go?', 'Where **did you** go?', 'Helping verb before the subject, also after a wh- word.'],
    ['Did you went?', 'Did you **go**?', 'The helping verb carries the past; the main verb goes back to the base form.'],
    ['What your name is?', 'What **is your name**?', 'Statement order inside a question.'],
    ['Have you ever meet…?', 'Have you ever **met**…?', 'Present perfect needs the past participle.'] ],
  teach: ['Lead-in "Guess my facts": the class must ask real questions, so you collect their errors before teaching.', 'Board one statement per tense and move the helping verb to the front with an arrow: *You are having fun. → Are you having fun?*', 'Colour-code: helping verb red, subject blue, main verb black. Keep the colours all lesson.', 'Exercise E rewrite, then personalised pairs. Push for a follow-up question each time.'],
  ccq: ['"Did you enjoy it?" Is this about now or the past? (past)', 'Where does "did" go: before or after "you"? (before)', 'After "did", is the verb "went" or "go"? (go)'],
  scope: ['Do: yes/no and wh- questions in four tenses with helping verbs.', 'Leave: subject vs object questions (Who called you? / Who did you call?) for Unit 4.3; indirect questions are later levels.'],
  tip: 'A great quick correction: say the student’s question back with a puzzled face and tap the place where the helping verb is missing.' },

'1.2': {
  t: 'Frequency words and phrases',
  gist: 'Frequency **words** (always, rarely, occasionally) usually sit **in the middle**: before the main verb, after be. Frequency **phrases** (once a week, every so often) usually go **at the start or the end**.',
  form: { head: ['', 'Position', 'Example'], rows: [
    ['frequency word + main verb', 'before the main verb', 'I **sometimes** watch vlogs.'],
    ['be / can + frequency word', 'after be and can', 'He is **normally** sensible. I can **never** read it.'],
    ['frequency phrase', 'start or end', '**Every so often**, I travel. / I walk the dog **twice a day**.'] ] },
  use: ['Habits and routines: *I rarely go out on weekdays.*', 'How often you use websites and apps: *I check Instagram ten times a day.*', 'Describing people: *She’s always positive.*'],
  ex: ['I **hardly ever** read the news online.', 'We meet up for coffee **once a week**.', '**Now and then**, I post a comment.', 'She is **rarely** late.'],
  traps: [
    ['I go always to the gym.', 'I **always go** to the gym.', 'The word goes before the main verb, not after it (Russian word order is freer).'],
    ['He always is late.', 'He **is always** late.', 'With be, the word goes after it.'],
    ['I go to the gym two times in week.', '…**twice a** week.', 'once, twice, three times + **a** + day / week / month.'],
    ['I don\'t never…', 'I **never** … / I **don\'t ever** …', 'Never is already negative.'] ],
  teach: ['Draw a 0–100% line on the board and have students place the words from the listening.', 'Human sentences: give students word cards (I / always / drink / coffee) and they stand in the right order. Add "is" cards to show the be rule.', 'Personalise at once: "How often do you…?" chain round the class.'],
  ccq: ['"I occasionally eat meat." Do I eat meat a lot? (no, sometimes but not often)', 'Where does "usually" go in "She is late"? (after is)'],
  scope: ['Do: always → never, normally, occasionally, rarely, hardly ever; once/twice/… a day; every so often, now and then, most of the time.', 'Leave: "used to" (Unit 7) and "be used to" (not in this level).'],
  tip: 'Students will hear "often" with and without the /t/. Both are correct; do not let them waste time on it.' },

'1.3': {
  t: 'Indefinite pronouns',
  gist: 'We use **some- / any- / no- / every-** + **-one / -body / -thing / -where** to talk about people, things and places **without saying exactly who, what or where**. They always take a **singular** verb.',
  form: { head: ['', 'some-', 'any-', 'no-', 'every-'], rows: [
    ['people', 'someone / somebody', 'anyone / anybody', 'no one / nobody', 'everyone / everybody'],
    ['things', 'something', 'anything', 'nothing', 'everything'],
    ['places', 'somewhere', 'anywhere', 'nowhere', 'everywhere'] ] },
  use: ['Positive sentences: *Someone left a comment.*', 'Negatives and questions: *I don’t know anyone here. Is there anything unusual?*', 'Offers and requests with some-: *Do you want something to eat?*'],
  ex: ['**Everybody** has their own handwriting.', 'They live **somewhere** in Italy.', 'There is **nothing** I can do.', 'Is this **anybody’s** phone?'],
  traps: [
    ['Everybody are happy.', 'Everybody **is** happy.', 'The meaning is plural, but the grammar is singular.'],
    ['I don\'t know nobody.', 'I don\'t know **anybody**. / I know **nobody**.', 'Uzbek and Russian use double negatives (hech kim… yo‘q / никто не…); English allows only one.'],
    ['Nobody didn\'t come.', 'Nobody **came**.', 'No- words already make the sentence negative.'],
    ['Do you want anything to drink? (as an offer)', 'Do you want **something** to drink?', 'Offers expect yes, so we use some-.'] ],
  teach: ['Board the 3×4 grid and fill it with students; colour the endings -one/-body (people), -thing, -where.', 'Find examples in the handwriting article.', 'Quick test: say a sentence in Uzbek with "hech kim … yo‘q" and students give the English version with nobody OR not … anybody.'],
  ccq: ['"I know nobody here." Do I know any people here? (no)', '"Everyone is here." Is the verb singular or plural? (singular)'],
  scope: ['Do: the 12 pronouns, singular verb, any- in negatives/questions, \'s possessive.', 'Leave: else (someone else) can be mentioned but not drilled.'],
  tip: 'The double negative is the big one for this class. Make "not + any-" OR "no-" a board rule that stays up all unit.' },

'1.4': {
  cafe: true, t: 'Greet people, give personal information, make introductions',
  gist: 'Fixed chunks for meeting new people, greeting people you know and introducing others. Teach them as chunks with natural stress and intonation.',
  phrases: ['Meeting someone new: Hello, my name\'s… · Nice / Good to meet you. · I\'m originally from…', 'Greeting someone you know: Hi! How\'s it going? · Long time, no see! · What\'s new with you? – Not much.', 'Introducing someone: This is my friend, Sam. · Have you met Neena?', 'Leaving: I\'ve gotta go. · See you later. · Come over this weekend. – Will do.'],
  traps: [['Nice to meet you. (to an old friend)', 'Good to **see** you (again).', '"Meet" is only for the first time.'], ['How\'s it going? – I\'m going to class.', 'Good, thanks. How about you?', 'It means "how are you?", not where you are going.'], ['I\'m originally Tashkent.', 'I\'m originally **from** Tashkent.', 'Keep "from".']],
  teach: ['Watch the video in two parts with the timings from the plan.', 'Shadowing: students speak at the same time as Sam and Zac to copy stress and intonation.', 'Mingle twice: first as strangers, then as old friends.'],
  tip: 'Contrast the intonation: a big friendly rise on "Long time, no see!" and a flat, quick "Not much."' },
};

window.GRAMMAR_NOTE_2 = 'Teacher reference for American Language Hub 2 · Level 2 (F2). Written for adult learners who speak Uzbek or Russian.';

// Rules for students' notebooks: complete, simple sentences with one example each.
window.GRAMMAR_RULES_2 = {
'1.1': ['In a question, the helping verb (**do, does, did, am, is, are, was, were, have, has**) comes **before** the subject. (**Did you** enjoy it?)', 'After a question word, we keep the same order: question word + helping verb + subject + main verb. (Where **did you** study?)', 'After **do, does** and **did**, the main verb is in the base form. (Did you **go**? NOT Did you went?)', 'For life experiences, we ask "**Have you ever** + past participle?" (Have you ever **met** a famous person?)'],
'1.2': ['Frequency words (always, usually, often, sometimes, rarely, never) go **before the main verb**. (I **often** read blogs.)', 'Frequency words go **after be** and **can**. (She **is always** positive.)', 'Frequency phrases go at the **start** or the **end** of the sentence. (I go to the gym **twice a week**.)', 'We say **once, twice, three times** + **a** day / week / month / year.'],
'1.3': ['We use indefinite pronouns when we don’t say exactly who, what or where: **someone, something, somewhere**.', '-one and -body are for people, -thing is for things, and -where is for places.', 'We use **any-** in negatives and questions, and we use only **one** negative word. (I don’t know **anybody**. = I know **nobody**.)', 'Indefinite pronouns take a **singular** verb. (Everyone **is** here.)', 'We use adjective + preposition: interested **in**, good **at**, responsible **for**, happy **with**.'],
'1.4': ['When we meet someone for the first time, we say "**Nice to meet you**."', 'When we see someone we know, we say "**Good to see you**" or "**Long time, no see!**"', 'To introduce a person, we say "**This is** my friend, …" or "**Have you met** …?"', 'Before we hand in our writing, we check capital letters, spelling and verb forms.'],
};
