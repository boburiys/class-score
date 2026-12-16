// Grammar Studio (#/studio, #/studio/<id>): big visual grammar pages that join lessons, review the level below,
// and give the teacher tricks, games and a ready lesson path. Content is written here; no answer keys (public repo).
// Sentence markup: {h:helper} {s:subject} {v:main verb} {w:wh- word} {f:frequency word} {p:frequency phrase} {x:wrong} · **bold**
window.STUDIO = {
'f2-u1': {
  level: '2', grade: 'F2', unit: 1, codes: ['1.1', '1.2'], draft: true,
  t: 'Get to know anyone',
  sub: 'Question forms (1.1) + frequency words and phrases (1.2), taught as one lesson',
  unitT: 'Relationships',
  pages: 'SB p.2–5', hub: 'Grammar Hub p.122–123',
  brief: ['Every question = the helper jumps in front of the subject. No helper? Borrow do / does / did.', 'Frequency words go before the main verb but after be (they know this from F1 3.2). New today: normally, occasionally, rarely, and phrases like once a week, which go at the start or the end.', 'Your students already know all of it from F1. Today you join the pieces, then let them talk.'],
  goal: 'By the end, students can meet a stranger and find out what kind of person they are.',
  // the two halves and the glue
  map: [
    { c: '1.1', k: 'Ask', t: 'Start a conversation', g: 'question forms', ex: '{h:Have} {s:you} ever {v:met} a famous person?' },
    { c: '1.2', k: 'How often', t: 'Find out what they’re like', g: 'frequency words + phrases', ex: '{s:I} {f:rarely} {v:watch} TV.' } ],
  glue: '{w:How often} {h:do} {s:you} {v:read} blogs? · {s:I} {v:read} them {p:every so often}.',

  jump: {
    formula: [['w', 'question word'], ['h', 'helper'], ['s', 'subject'], ['v', 'main verb'], ['x2', '…rest?']],
    cases: [
      { l: 'be (now)', f1: 'F1 1.2', S: [['s', 'You'], ['h', 'are'], ['o', 'from Samarkand.']], Q: [['h', 'Are'], ['s', 'you'], ['o', 'from Samarkand?']], W: [['w', 'Where'], ['h', 'are'], ['s', 'you'], ['o', 'from?']],
        say: ['be is its own helper.', 'It jumps over the subject. That’s it.', 'Add a question word at the front. Same jump.'] },
      { l: 'do / does', f1: 'F1 4.1', steal: '-s', S: [['s', 'She'], ['v', 'works'], ['o', 'here.']], Q: [['h', 'Does'], ['s', 'she'], ['v', 'work'], ['o', 'here?']], W: [['w', 'Where'], ['h', 'does'], ['s', 'she'], ['v', 'work?']],
        say: ['No helper here. We have to borrow one.', '“does” arrives and takes the -s: works → work.', 'Question word first, then the same order.'] },
      { l: 'did (past)', f1: 'F1 7.3', steal: 'past', S: [['s', 'You'], ['v', 'went'], ['o', 'to Bukhara.']], Q: [['h', 'Did'], ['s', 'you'], ['v', 'go'], ['o', 'to Bukhara?']], W: [['w', 'When'], ['h', 'did'], ['s', 'you'], ['v', 'go'], ['o', 'to Bukhara?']],
        say: ['Past verb, no helper.', '“did” steals the past: went → go.', 'When / Where / Why + did + you + base verb.'] },
      { l: 'was / were', f1: 'F1 6.2', S: [['s', 'They'], ['h', 'were'], ['o', 'at the wedding.']], Q: [['h', 'Were'], ['s', 'they'], ['o', 'at the wedding?']], W: [['w', 'Why'], ['h', 'were'], ['s', 'they'], ['o', 'at the wedding?']],
        say: ['Past of be: it can jump by itself.', 'were jumps over they.', 'Question word in front. The rest stays the same.'] },
      { l: '-ing (now)', f1: 'F1 9.1', S: [['s', 'You'], ['h', 'are'], ['v', 'reading'], ['o', 'a blog.']], Q: [['h', 'Are'], ['s', 'you'], ['v', 'reading'], ['o', 'a blog?']], W: [['w', 'What'], ['h', 'are'], ['s', 'you'], ['v', 'reading?']],
        say: ['are is the helper, reading is the main verb.', 'Only the helper jumps. reading stays.', 'The question word replaces “a blog”.'] },
      { l: 'have / has', f1: 'F1 11.2', S: [['s', 'You'], ['h', 'have'], ['v', 'met'], ['o', 'a famous person.']], Q: [['h', 'Have'], ['s', 'you'], ['e', 'ever'], ['v', 'met'], ['o', 'a famous person?']], W: [['w', 'Who'], ['h', 'have'], ['s', 'you'], ['v', 'met?']],
        say: ['have is the helper, met is the 3rd form.', 'have jumps; add ever for “in your life”.', 'Who have you met? (no did here)'] } ],
    helpers: [['now', ['am · is · are', 'do · does', 'have · has']], ['past', ['was · were', 'did']]],
    tricks: [
      { t: 'The Jump', say: 'Look: You are happy. Are you happy? What moved?', d: 'The helper jumps over the subject. Show it with your hands: right hand = helper, left hand = subject. Swap them.' },
      { t: 'No helper? Borrow one', d: 'Present: borrow do / does. Past: borrow did. The borrowed helper takes the -s or the past, so the main verb goes back to the base form.' },
      { t: 'did is a thief', d: 'did steals the past from the verb: went → did + go, liked → did + like. If students say “Did you went?”, ask “Who stole the past?”' } ] },

  meter: {
    words: [['always', 100], ['usually', 90], ['normally', 85], ['often', 70], ['sometimes', 50], ['occasionally', 30], ['rarely', 15], ['hardly ever', 7], ['never', 0]],
    hand: [['✋', 'always'], ['4 fingers', 'usually'], ['3', 'often'], ['2', 'sometimes'], ['1', 'rarely'], ['✊', 'never']],
    rules: [
      { k: 'Before the main verb (F1 review)', ex: '{s:I} {f:often} {v:read} blogs.', no: 'I read often blogs.' },
      { k: 'After be (F1 review)', ex: '{s:She} {h:is} {f:always} late.', no: 'She always is late.' },
      { k: 'New: phrases at the edges', ex: '{p:Every so often}, {s:I} {v:post} a vlog. · {s:I} {v:go} to the gym {p:twice a week}.', no: 'I twice a week go to the gym.' } ],
    phrases: [['once', 'a day'], ['twice', 'a week'], ['three times', 'a month'], ['every', 'day / week / year'], ['every so often', ''], ['now and then', ''], ['most of the time', ''], ['all the time', '']],
    mnemo: 'Before the verb, after BE. Phrases sit at the edges.' },

  pairs: [
    ['{w:How often} {h:do} {s:you} {v:check} your phone?', '{s:I} {v:check} it {p:about fifty times a day}!'],
    ['{h:Are} {s:you} {f:always} late?', 'No, {s:I}’m {f:rarely} late.'],
    ['{h:Have} {s:you} ever {v:written} a blog?', 'Yes, {p:once}. Just one post.'],
    ['{w:What} {h:do} {s:you} {f:usually} {v:do} on weekends?', '{s:I} {f:usually} {v:meet} my friends.'],
    ['{h:Did} {s:you} {v:play} games yesterday?', 'Yes. {s:I} {v:play} {p:every day}. I’m a gamer.'],
    ['{h:Is} {s:your brother} a foodie?', 'Yes! {s:He} {h:is} {f:always} hungry.'] ],

  build: [
    [['w', 'Where'], ['h', 'do'], ['s', 'you'], ['v', 'live'], ['o', '?']],
    [['h', 'Did'], ['s', 'you'], ['v', 'enjoy'], ['o', 'the party'], ['o', '?']],
    [['w', 'How often'], ['h', 'do'], ['s', 'you'], ['v', 'play'], ['o', 'games'], ['o', '?']],
    [['h', 'Have'], ['s', 'you'], ['o', 'ever'], ['v', 'met'], ['o', 'a famous person'], ['o', '?']],
    [['s', 'She'], ['h', 'is'], ['f', 'always'], ['o', 'late'], ['o', '.']],
    [['s', 'I'], ['f', 'rarely'], ['v', 'watch'], ['o', 'TV'], ['o', '.']],
    [['w', 'What'], ['h', 'are'], ['s', 'you'], ['v', 'reading'], ['o', '?']],
    [['s', 'We'], ['v', 'meet'], ['o', 'for coffee'], ['p', 'once a week'], ['o', '.']],
    [['w', 'Where'], ['h', 'did'], ['s', 'you'], ['v', 'go'], ['p', 'last weekend'], ['o', '?']],
    [['h', 'Does'], ['s', 'your sister'], ['f', 'usually'], ['v', 'cook'], ['o', '?']] ],

  f1: [
    { c: '1.2', t: 'be questions', ex: '{h:Are} {s:you} from Tashkent?', q: 'Is your teacher from here?' },
    { c: '4.1', t: 'do / does questions', ex: '{h:Does} {s:he} {v:work} here?', q: 'Do you like tea or coffee?' },
    { c: '6.2', t: 'was / were', ex: '{h:Were} {s:you} at home last night?', q: 'Where were you at 8 this morning?' },
    { c: '7.3', t: 'did questions', ex: '{h:Did} {s:you} {v:enjoy} the weekend?', q: 'What did you eat for breakfast?' },
    { c: '9.1', t: 'present progressive', ex: '{h:Are} {s:you} {v:having} fun?', q: 'What is your neighbour doing now?' },
    { c: '11.2', t: 'present perfect', ex: '{h:Have} {s:you} ever {v:been} to Khiva?', q: 'Have you ever met a famous person?' },
    { c: '3.2', t: 'adverbs of frequency', ex: '{s:I} {f:sometimes} {v:cook}.', q: 'What do you always do in the morning?' } ],

  life: [
    { t: 'First day at a new job', l: ['Hi, I’m Dilnoza. Are you new here too?', 'Which team are you in?'] },
    { t: 'At a wedding (to’y)', l: ['How do you know the couple?', 'Did you come from far?'] },
    { t: 'In a taxi', l: ['Do you drive every day?', 'How often do you get tourists?'] },
    { t: 'A new roommate', l: ['Are you a morning person?', 'How often do you cook?'] },
    { t: 'Online, in a game chat', l: ['Where are you from?', 'Do you play every night?'] },
    { t: 'A job interview', l: ['What do you usually do in a team?', 'Have you ever worked with clients?'] } ],

  magic: [
    { t: 'Guess my facts', m: 5, prep: 'none', d: 'Write 4 things about you: a number, a name, a place, a year. Students ask yes/no questions to guess what each one means. Collect their mistakes quietly for later.' },
    { t: 'Human sentence', m: 4, prep: '5 paper cards', d: 'Five students hold cards: YOU · ARE · HAVING · FUN · ?. The class tells the helper to “jump”. Then swap in DID + GO for the past.' },
    { t: 'Hand meter', m: 2, prep: 'none', d: 'Say a habit (“I eat plov…”). Students show how often with fingers: 5 = always, fist = never. Then say the sentence.' },
    { t: 'Question tennis', m: 4, prep: 'none', d: 'Pairs. Every answer must end with a question back (“Yes, I do. And you?”). Whoever stops or freezes loses the point.' },
    { t: 'Coffeepot', m: 4, prep: 'none', d: 'Hide a word (blog, gamer, foodie) and call it “coffeepot”. Students ask “How often do you coffeepot?” until they guess it.' },
    { t: 'The secret helper', m: 3, prep: 'none', d: 'Say a statement. Students clap once if it needs a borrowed helper (do / does / did) and stand if it has its own (be / have).' },
    { t: 'Find someone who…', m: 6, prep: 'board list', d: '…rarely watches TV · …has been to Khiva · …is always late · …plays games every day. Students must ask the full question.' },
    { t: '20-second interview', m: 6, prep: 'timer', d: 'New partner every 20 seconds (Pairs tool). Ask as many questions as you can. Then each student reports one fact with a frequency word.' } ],

  traps: [
    ['You like coffee?', '{h:Do} you like coffee?', 'Voice alone is not enough. Borrow do.'],
    ['Where you did go?', 'Where {h:did you} go?', 'Helper before the subject, also after Where.'],
    ['Did you went?', 'Did you {v:go}?', 'did already has the past.'],
    ['What your name is?', 'What {h:is} your name?', 'Question order, not statement order.'],
    ['Have you ever meet…?', 'Have you ever {v:met}…?', 'have + 3rd form.'],
    ['I go always to the gym.', 'I {f:always} go to the gym.', 'Before the main verb.'],
    ['He always is late.', 'He {h:is} {f:always} late.', 'After be.'],
    ['two times in week', '{p:twice a week}', 'once / twice / three times + a.'],
    ['I don’t never eat meat.', 'I {f:never} eat meat.', 'never is already negative.'] ],

  ccq: [
    ['“Did you enjoy it?” Now or past?', 'past'],
    ['Where does “did” go: before or after “you”?', 'before'],
    ['After did: “went” or “go”?', 'go'],
    ['“I occasionally eat meat.” A lot?', 'no, not often'],
    ['Where does “usually” go in “She is late”?', 'after is'] ],
  exit: 'Ask the person next to you one question and answer theirs with a frequency word or phrase.',

  plan: [
    { m: 5, t: 'Guess my facts', say: 'Here are four facts about me. Ask me questions and guess!', d: 'Warm-up. They ask questions, you collect mistakes.', p: 'speak' },
    { m: 3, t: 'Unit opener p.2', say: 'Look at page 2. You meet someone new at a party. What do you ask first?', d: '“How do you start a conversation with a stranger?”', p: 'talk' },
    { m: 10, t: 'Listening 1.1 + 1.2', say: 'Listen. How many tips does she give? Just the number.', d: 'Pre-teach stranger, break the ice. Gist (how many tips?), then detail, then complete the questions.', p: 'listen' },
    { m: 10, t: 'The Jump', d: 'Board one question per tense. Helper + subject + verb. Fix the warm-up mistakes.', p: 'grammar' },
    { m: 3, t: 'Bridge', say: 'Now we can start a conversation. Next: what kind of person are they?', d: '“Do you follow any blogs? How often?” Today’s second half in one question.', p: 'talk' },
    { m: 10, t: 'Reading p.4', say: 'Read fast, one minute. Which blog would you follow?', d: 'Pre-teach blog, vlog, foodie, gamer. Gist (what is each blog about?), then the book task.', p: 'read' },
    { m: 9, t: 'The meter', say: 'Show me with your hand: how often do you eat plov?', d: 'Students put the F1 words on the 0–100 line, then add normally, occasionally, rarely and the phrases. Before the verb, after BE; phrases at the edges.', p: 'grammar' },
    { m: 5, t: 'Glue: interview', say: 'Find a new partner. Three questions. Then tell us one thing about them.', d: 'New partner: How often…? / Are you a…? / Have you ever…? Report one fact.', p: 'speak' },
    { m: 3, t: 'Exit + homework', say: 'Before you go: one question to your neighbour, one answer with how often.', d: 'Exit ticket, then explain the homework and get a nod from everyone.', p: 'talk' } ],
  steps5: ['Pre-teach 3–4 words.', 'Give the task BEFORE they listen or read.', 'Once for gist, once for detail.', 'Pairs check first.', 'Class check: “Why? Where did you hear it?”'],
  board: { l: ['{w:Wh-} + {h:helper} + {s:subject} + {v:verb}?', '{h:Do} {s:you} {v:like}…?  {h:Did} {s:you} {v:go}…?', '{h:Are} {s:you} {v:having}…?  {h:Have} {s:you} ever {v:met}…?'],
           r: ['always 100% ……… never 0%', '{s:I} {f:often} {v:read}.  {s:She} {h:is} {f:always} late.', '{p:once / twice / 3 times} + a day / week'],
           c: 'How often do you…?' },
  book: [
    ['Student’s Book', '1.1 Breaking the ice p.2–3 · 1.2 Blogs and bloggers p.4–5'],
    ['Grammar Hub', 'Rules p.122 · Exercises 1.1 and 1.2 (A, B) p.123'],
    ['Vocabulary Hub', 'People · types of people p.146'],
    ['Audio', '1.1–1.4 (podcast, questions, alphabet) · 1.5–1.6 (Humans of New York)'],
    ['Workbook', '1.1 and 1.2'],
    ['Skip if short of time', 'Alphabet 1.3–1.4, listening 1.5–1.6, the dictionary box: set them as homework.'] ],
  hw: 'Grammar Hub 1.1 + 1.2 (p.123). Write 6 questions for a new classmate (one per helper) and 5 true sentences about your week with frequency words and phrases.'
} };

(() => {
  const CSS = `
.sd{--sh:hsl(var(--uh) 60% 50%);--c-h:var(--accent);--c-s:var(--sky);--c-v:var(--text);--c-w:var(--amber);--c-f:var(--green);--c-p:var(--green);max-width:860px;margin:0 auto}
.sd .hz{position:relative;margin:-4px -4px 14px;padding:20px 18px 18px;border-radius:20px;color:#fff;background:hsl(var(--uh) 48% 36%);overflow:hidden}
.sd .hz .crumb{color:rgba(255,255,255,.8)}
.sd .hz h1{font-size:32px;line-height:1.05;margin:10px 0 6px;letter-spacing:-.6px}
.sd .hz p{margin:0;opacity:.9;font-size:15px;line-height:1.4;max-width:560px}
.sd .hz .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.sd .hz .chips span,.sd .hz .chips a{font-size:12px;font-weight:600;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.16);color:#fff;text-decoration:none}
.sd .hz .draft{background:#fff!important;color:hsl(var(--uh) 48% 30%)!important}
.sd .hz .hrow{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.sd .hz .hrow button,.sd .hz .hrow a{border:0;font:inherit;font-weight:700;font-size:14px;padding:10px 14px;border-radius:12px;background:#fff;color:hsl(var(--uh) 48% 28%);display:inline-flex;gap:6px;align-items:center;text-decoration:none;cursor:pointer}
.sd .hz .hrow .gh{background:rgba(255,255,255,.16);color:#fff}
.sd .goal{margin:0 0 16px;padding:14px 16px;border-radius:14px;background:var(--card);border:1px solid var(--line);font-size:16px;font-weight:600;line-height:1.4}
.sd .goal small{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:700;margin-bottom:4px}
.sd .brief{margin:-6px 0 16px;padding:14px 16px;border-radius:14px;background:color-mix(in srgb,var(--amber) 10%,var(--card));border:1px solid color-mix(in srgb,var(--amber) 30%,transparent)}
.sd .brief .k{display:flex;gap:6px;align-items:center;color:var(--amber)}.sd .brief ol{margin:8px 0 0;padding-left:20px;font-size:15px;line-height:1.45}.sd .brief li+li{margin-top:4px}
.sd .toc{display:flex;gap:6px;overflow-x:auto;margin:0 -4px 16px;padding:2px 4px 6px;scrollbar-width:none;position:sticky;top:0;z-index:4;background:var(--bg)}
.sd .toc::-webkit-scrollbar{display:none}
.sd .toc a{flex:none;font-size:13px;font-weight:600;padding:7px 12px;border-radius:999px;background:var(--card2);color:var(--text);text-decoration:none;white-space:nowrap}
.sd .toc a.on{background:var(--text);color:var(--bg)}
.sd section{margin:0 0 26px;scroll-margin-top:52px}
.sd h2{font-size:22px;letter-spacing:-.3px;margin:0 0 4px;display:flex;align-items:center;gap:8px}
.sd h2 .n{display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:hsl(var(--uh) 60% 50% / .16);color:hsl(var(--uh) 55% 45%);font-size:13px;font-weight:800}
.sd .lead{color:var(--muted);margin:0 0 12px;font-size:14.5px;line-height:1.45}
.sd .card2{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}
.sd .k{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:700}
/* role colours: meaning, not decoration */
.sd .r-h{color:var(--c-h);font-weight:800}.sd .r-s{color:var(--c-s);font-weight:700}.sd .r-v{font-weight:700;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.sd .r-w{color:var(--c-w);font-weight:800}.sd .r-f{color:var(--c-f);font-weight:800}.sd .r-p{color:var(--c-p);font-weight:700;background:color-mix(in srgb,var(--green) 12%,transparent);border-radius:6px;padding:0 4px}
.sd .r-x{text-decoration:line-through;color:var(--muted)}
.sd .legend{display:flex;flex-wrap:wrap;gap:10px 14px;font-size:13px;margin:8px 0 0}
.sd .legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:0}
/* the map */
.sd .map{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:stretch}
.sd .map .nd{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px}
.sd .map .nd b{display:block;font-size:22px;letter-spacing:-.3px}
.sd .map .nd .c{font-size:12px;font-weight:700;color:hsl(var(--uh) 55% 45%)}
.sd .map .nd p{margin:4px 0 8px;color:var(--muted);font-size:14px}
.sd .map .nd .ex{font-size:15px}
.sd .map .ar{display:grid;place-items:center;color:var(--muted);font-size:22px}
.sd .glue{margin-top:10px;padding:14px;border-radius:16px;border:2px dashed hsl(var(--uh) 55% 55% / .55);font-size:16px;text-align:center;line-height:1.6}
.sd .glue .k{display:block;margin-bottom:4px}
@media (max-width:560px){.sd .map{grid-template-columns:1fr}.sd .map .ar{transform:rotate(90deg);height:18px}}
/* the Jump machine */
.sd .jm{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px}
.sd .jm .tabs2{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 0 12px}
.sd .jm .tabs2 button{flex:none;border:1px solid var(--line);background:var(--card2);color:var(--text);font:inherit;font-size:13px;font-weight:600;padding:7px 11px;border-radius:999px;cursor:pointer}
.sd .jm .tabs2 button.on{background:var(--text);color:var(--bg);border-color:var(--text)}
.sd .stage{min-height:120px;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:8px;padding:18px 6px;border-radius:14px;background:var(--card2)}
.sd .tile{display:inline-block;font-size:clamp(19px,5.6vw,30px);font-weight:700;padding:6px 11px;border-radius:12px;background:var(--card);border:2px solid var(--line);will-change:transform}
.sd .tile.h{border-color:var(--c-h);color:var(--c-h)}.sd .tile.s{border-color:var(--c-s);color:var(--c-s)}
.sd .tile.v{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px}.sd .tile.w{border-color:var(--c-w);color:var(--c-w)}
.sd .tile.e{border-style:dashed;color:var(--muted)}.sd .tile.o{border-color:transparent;background:transparent;font-weight:500}
.sd-steal{position:fixed;left:0;top:0;z-index:50;pointer-events:none;font:800 15px/1 system-ui,sans-serif;padding:5px 8px;border-radius:999px;background:var(--accent);color:#fff;box-shadow:0 6px 16px -6px rgba(0,0,0,.4)}
.sd .say{margin:12px 2px 0;font-size:15px;min-height:42px;line-height:1.4}
.sd .say b{color:var(--c-h)}
.sd .ctl{display:flex;gap:8px;margin-top:10px}
.sd .ctl button{flex:1;border:0;font:inherit;font-weight:700;font-size:15px;padding:12px;border-radius:12px;background:var(--card2);color:var(--text);cursor:pointer}
.sd .ctl button.go{background:var(--accent);color:#fff}
.sd .steps3{display:flex;gap:4px;justify-content:center;margin-top:10px}
.sd .steps3 i{width:28px;height:4px;border-radius:2px;background:var(--line)}.sd .steps3 i.on{background:var(--accent)}
.sd .f1tag{font-size:11px;font-weight:700;color:var(--muted);margin-left:4px}
.sd .formula{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 12px}.sd .formula i{font-style:normal;font-weight:800;color:var(--muted)}
.sd .formula span{font-size:13px;font-weight:700;padding:6px 10px;border-radius:10px;border:2px solid var(--line);background:var(--card)}
.sd .formula .w{border-color:var(--c-w);color:var(--c-w)}.sd .formula .h{border-color:var(--c-h);color:var(--c-h)}.sd .formula .s{border-color:var(--c-s);color:var(--c-s)}.sd .formula .v{text-decoration:underline}
.sd .helpers{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.sd .helpers div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px}
.sd .helpers b{display:block;color:var(--c-h);font-size:17px;margin-top:4px}
.sd .tricks{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:12px}
.sd .trick{border-radius:14px;padding:14px;background:color-mix(in srgb,var(--amber) 10%,var(--card));border:1px solid color-mix(in srgb,var(--amber) 30%,transparent)}
.sd .trick b{display:flex;gap:6px;align-items:center;font-size:16px;margin-bottom:4px}
.sd .trick b .ic{color:var(--amber)}
.sd .trick p{margin:0;font-size:14px;line-height:1.45}
/* the meter */
.sd .meter{display:grid;gap:4px}
.sd .mrow{display:grid;grid-template-columns:128px 1fr 40px;gap:10px;align-items:center;padding:6px 8px;border-radius:10px;cursor:pointer;border:0;background:none;font:inherit;color:inherit;text-align:left}
.sd .mrow b{font-size:15px;white-space:nowrap}
.sd .mrow .mb{height:12px;border-radius:6px;background:var(--card2);overflow:hidden}
.sd .mrow .mb i{display:block;height:100%;border-radius:6px;background:color-mix(in srgb,var(--green) 55%,transparent);transform-origin:left;transition:background .2s}
.sd .mrow small{color:var(--muted);font-size:12px;text-align:right}
.sd .mrow.on{background:var(--card2)}.sd .mrow.on .mb i{background:var(--green)}
.sd .mrow.new b::after{content:'new';margin-left:6px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--accent)}
.sd .live{margin-top:10px;padding:14px;border-radius:14px;background:var(--card2);font-size:20px;line-height:1.6;text-align:center}
.sd .live div+div{font-size:17px;color:var(--muted)}
.sd .hand{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.sd .hand span{font-size:13px;padding:6px 10px;border-radius:999px;background:var(--card2)}
.sd .rules3{display:grid;gap:8px;margin-top:12px}
.sd .rule{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
.sd .rule .k{color:var(--green)}
.sd .rule .ex{font-size:17px;margin:4px 0 2px;line-height:1.5}
.sd .rule .no{font-size:13px;color:var(--muted)}.sd .rule .no s{color:var(--red)}
.sd .mnemo{margin-top:10px;padding:14px;border-radius:14px;text-align:center;font-size:19px;font-weight:800;letter-spacing:-.2px;background:color-mix(in srgb,var(--green) 12%,var(--card));border:1px solid color-mix(in srgb,var(--green) 30%,transparent)}
.sd .phr{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.sd .phr span{font-size:14px;padding:7px 11px;border-radius:10px;background:var(--card);border:1px solid var(--line)}
.sd .phr span b{color:var(--green)}
/* pairs */
.sd .qa{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px}
.sd .qa div{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px;font-size:15.5px;line-height:1.5}
.sd .qa div p{margin:0}.sd .qa div p+p{margin-top:6px;padding-top:6px;border-top:1px dashed var(--line);color:var(--muted)}
.sd .qa div p+p span{filter:saturate(.9)}
/* full screen */
.sd .fsable{position:relative}
.sd .fsb{position:absolute;top:10px;right:10px;z-index:2;width:34px;height:34px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--muted);display:grid;place-items:center;cursor:pointer}
.sd .jm .tabs2{margin-right:40px}.sd .bgtop{margin-right:44px}
.sd .fsable:fullscreen{background:var(--bg);padding:5vh 6vw;display:flex;flex-direction:column;justify-content:center;border-radius:0}
.sd .fsable:fullscreen .tile{font-size:clamp(28px,5vw,64px)!important;padding:.2em .45em}
.sd .fsable:fullscreen .stage,.sd .fsable:fullscreen .bgans{min-height:30vh}
.sd .fsable:fullscreen .say,.sd .fsable:fullscreen .bgmsg{font-size:clamp(18px,2.4vw,30px);text-align:center}
.sd .fsable:fullscreen .ctl button{font-size:clamp(16px,2vw,24px);padding:.8em}
/* Build it */
.sd .bg2{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px}
.sd .bgtop{display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:8px}
.sd .bgtop #bgS{color:var(--green)}
.sd .bgans{min-height:74px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;padding:12px;border-radius:14px;border:2px dashed var(--line);background:var(--card2)}
.sd .bgph{color:var(--muted);font-size:14px}
.sd .bgend{font-size:28px;font-weight:800}
.sd .bgpool{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px;min-height:56px}
.sd .bg2 button.tile{cursor:pointer;font-family:inherit;color:inherit;font-size:clamp(17px,4.8vw,24px)}
.sd .bg2 .tile.h{color:var(--c-h)}.sd .bg2 .tile.s{color:var(--c-s)}.sd .bg2 .tile.w{color:var(--c-w)}
.sd .bg2 .tile.f,.sd .bg2 .tile.p{border-color:var(--green);color:var(--green)}
.sd .bg2 .tile.o{border-color:var(--line);background:var(--card)}
.sd .bg2 .tile.ghost{opacity:.18;font-size:clamp(17px,4.8vw,24px)}
.sd .bgmsg{min-height:24px;text-align:center;font-weight:700;margin-top:10px;font-size:15px}
.sd .bgmsg.ok{color:var(--green)}.sd .bgmsg.no{color:var(--accent)}
/* F1 review */
.sd .f1{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
.sd .f1 div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
.sd .f1 .c{font-size:12px;font-weight:800;color:var(--muted)}
.sd .f1 b{display:block;font-size:16px;margin:2px 0 4px}
.sd .f1 .ex{font-size:15px}
.sd .f1 .q{margin-top:8px;font-size:13px;color:var(--muted)}
/* life */
.sd .life{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
.sd .life div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
.sd .life b{display:block;font-size:15px;margin-bottom:6px}
.sd .life p{margin:0 0 4px;font-size:14.5px;padding:6px 10px;border-radius:12px 12px 12px 4px;background:var(--card2);display:table}
/* magic */
.sd .magic{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
.sd .mg{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px}
.sd .mg b{display:block;font-size:17px}
.sd .mg .meta{display:flex;gap:6px;margin:6px 0 8px}
.sd .mg .meta span{font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;background:var(--card2);color:var(--muted)}
.sd .mg p{margin:0;font-size:14px;line-height:1.45}
/* traps */
.sd .traps2{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}
.sd .tp{position:relative;min-height:92px;border:0;padding:0;background:none;font:inherit;color:inherit;cursor:pointer;perspective:800px;text-align:left}
.sd .tp .in{position:relative;display:block;height:100%;min-height:92px;transition:transform .5s cubic-bezier(.2,.8,.2,1);transform-style:preserve-3d}
.sd .tp.flip .in{transform:rotateY(180deg)}
.sd .tp .fa,.sd .tp .ba{position:absolute;inset:0;border-radius:14px;padding:12px 14px;backface-visibility:hidden;display:flex;flex-direction:column;justify-content:center}
.sd .tp .fa{background:color-mix(in srgb,var(--red) 9%,var(--card));border:1px solid color-mix(in srgb,var(--red) 28%,transparent)}
.sd .tp .fa span{font-size:15.5px;font-weight:600}.sd .tp .fa small{font-size:11px;color:var(--muted);margin-top:6px}
.sd .tp .ba{transform:rotateY(180deg);background:color-mix(in srgb,var(--green) 10%,var(--card));border:1px solid color-mix(in srgb,var(--green) 30%,transparent)}
.sd .tp .ba span{font-size:15.5px;font-weight:600}.sd .tp .ba small{font-size:12.5px;color:var(--muted);margin-top:4px}
/* checks */
.sd .ccq{display:grid;gap:6px}
.sd .ccq button{display:flex;justify-content:space-between;gap:10px;align-items:center;text-align:left;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit;font-size:15px;padding:11px 14px;border-radius:12px;cursor:pointer}
.sd .ccq button em{font-style:normal;font-weight:700;color:var(--green);opacity:0;transition:opacity .2s}
.sd .ccq button.on em{opacity:1}
.sd .exit{margin-top:10px;padding:14px;border-radius:14px;background:var(--text);color:var(--bg);font-size:16px;font-weight:600;line-height:1.4}
.sd .exit .k{color:inherit;opacity:.7}
/* plan timeline */
.sd .tline{display:grid;gap:4px}
.sd .tb{display:grid;grid-template-columns:54px 1fr;gap:12px;padding:10px 12px;border-radius:12px;background:hsl(var(--uh) 70% 55% / .12);border:1px solid hsl(var(--uh) 60% 55% / .22)}
.sd .tb.grammar{background:hsl(var(--uh) 70% 55% / .24)}
.sd .tb .m{font-size:12px;font-weight:800;color:var(--muted);font-variant-numeric:tabular-nums}
.sd .tb .m b{display:block;font-size:20px;color:var(--text)}
.sd .tb .tsay{color:var(--text);font-style:italic;margin-top:4px}
.sd .tb strong{font-size:15.5px}.sd .tb p{margin:2px 0 0;font-size:14px;color:var(--muted);line-height:1.4}
.sd .five{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;margin-top:10px;counter-reset:f}
.sd .five div{counter-increment:f;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.35}
.sd .five div::before{content:counter(f);display:block;font-weight:800;font-size:18px;color:hsl(var(--uh) 55% 45%)}
/* board */
.sd .bd{border-radius:16px;padding:16px;background:#1f2a24;color:#eef3ee;display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:16px;line-height:1.7;border:8px solid #6b5641}
.sd .bd .r-h{color:#ff8f78}.sd .bd .r-s{color:#8fc6ff}.sd .bd .r-w{color:#ffcf73}.sd .bd .r-f,.sd .bd .r-p{color:#8fe0b0;background:none}
.sd .bd .ctr{grid-column:1/-1;text-align:center;font-size:20px;font-weight:800;border-top:1px dashed rgba(255,255,255,.3);padding-top:10px}
.sd .bd .k{color:rgba(255,255,255,.6)}
@media (max-width:560px){.sd .bd{grid-template-columns:1fr}}
/* book */
.sd .bk{display:grid;gap:6px}
.sd .bk div{display:grid;grid-template-columns:130px 1fr;gap:10px;padding:10px 12px;border-radius:12px;background:var(--card);border:1px solid var(--line);font-size:14.5px}
.sd .bk b{font-size:13px}
@media (max-width:460px){.sd .bk div{grid-template-columns:1fr;gap:2px}}
.sd .hwk{margin-top:8px;padding:12px 14px;border-radius:12px;background:color-mix(in srgb,var(--amber) 10%,var(--card));border:1px solid color-mix(in srgb,var(--amber) 30%,transparent);font-size:14.5px;line-height:1.45}
/* student view: hide teacher-only parts, make it bigger */
.sd.stu [data-t]{display:none!important}
.sd.stu{font-size:110%}.sd.stu .tile{font-size:30px}.sd.stu .rule .ex,.sd.stu .qa div{font-size:19px}
/* studio index */
.sdx{display:grid;gap:10px}
.sdx a{display:block;text-decoration:none;color:#fff;border-radius:18px;padding:16px;background:hsl(var(--uh) 48% 36%)}
.sdx a b{display:block;font-size:22px;letter-spacing:-.3px;margin:4px 0}
.sdx a span{font-size:12px;font-weight:700;opacity:.85}.sdx a p{margin:0;opacity:.9;font-size:14px}
.gstudio{display:flex;gap:12px;align-items:center;text-decoration:none;color:#fff;border-radius:16px;padding:14px;margin:0 0 12px;background:hsl(var(--uh) 48% 36%)}
.gstudio .ic{width:22px;height:22px}.gstudio div{flex:1}.gstudio b{display:block;font-size:16px}.gstudio span{font-size:13px;opacity:.88}
`;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => esc(s).replace(/\{(\w):([^}]+)\}/g, (_, r, t) => `<span class="r-${r}">${t}</span>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const hueOf = n => (200 + (n - 1) * 31) % 360;
  const ic = n => (window.NL && NL.ic) ? NL.ic(n) : '';
  function css() { if (document.getElementById('sdcss')) return; const s = document.createElement('style'); s.id = 'sdcss'; s.textContent = CSS; document.head.appendChild(s); }
  css();

  // pages a teacher at this level should see first
  window.studioFor = lv => Object.entries(window.STUDIO).filter(([, p]) => p.level === lv);

  window.renderStudioIndex = app => {
    css();
    const all = Object.entries(window.STUDIO);
    app.innerHTML = `<div class="top"><a class="ibtn" href="#/grammar" aria-label="Back">‹</a><h1>Grammar Studio<small>Visual lessons that join grammar points</small></h1></div>
      <div class="sdx">${all.map(([id, p]) => `<a href="#/studio/${id}" style="--uh:${hueOf(p.unit)}"><span>${p.grade} · Unit ${p.unit} · ${p.codes.join(' + ')}${p.draft ? ' · draft' : ''}</span><b>${esc(p.t)}</b><p>${esc(p.sub)}</p></a>`).join('')}</div>
      <p class="sub" style="margin:14px 4px">More pages are on the way. Each one joins the lessons of a unit into one visual guide.</p>`;
  };

  window.renderStudio = (app, id) => {
    css();
    const P = window.STUDIO[id]; if (!P) return window.renderStudioIndex(app);
    const stu = sessionStorage.getItem('nl.sdStu') === '1';
    const here = window.LEVEL && LEVEL.id === P.level;
    const J = P.jump, M = P.meter; P.mins = P.plan.reduce((a, b) => a + b.m, 0);
    const S = [['map', 'Big idea'], ['jump', 'Questions'], ['meter', 'How often'], ['glue', 'Together'], ['build', 'Game'], ['f1', 'From F1'], ['life', 'Real life'], ['magic', 'Tricks & games', 1], ['traps', 'Mistakes'], ['check', 'Check', 1], ['plan', 'Lesson', 1], ['board', 'Board', 1], ['book', 'Book', 1]];
    let n = 0; const H = (k, t, lead, tch) => `<section id="sd-${k}"${tch ? ' data-t' : ''}><h2><span class="n">${++n}</span>${t}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}`;
    app.innerHTML = `<div class="sd${stu ? ' stu' : ''}" style="--uh:${hueOf(P.unit)}">
      <div class="hz"><a class="crumb" href="#/studio">‹ Grammar Studio</a>
        <h1>${esc(P.t)}</h1><p>${esc(P.sub)}</p>
        <div class="chips">${P.draft ? '<span class="draft">Draft</span>' : ''}<span>${P.grade} · Unit ${P.unit} ${esc(P.unitT)}</span><span>${esc(P.pages)} · ${esc(P.hub)}</span><span data-t>${P.mins} min</span>
          ${here ? P.codes.map(c => `<a data-t href="#/lesson/${c}">Plan ${c} ›</a>`).join('') : ''}</div>
        <div class="hrow"><button id="sdStu">${ic(stu ? 'teach' : 'screens')} ${stu ? 'Back to teacher view' : 'Student view (for the screen)'}</button></div></div>
      <div class="goal"><small>Today’s goal</small>${esc(P.goal)}</div>
      ${P.brief ? `<div class="brief" data-t><span class="k">${ic('bulb')} If you read only this</span><ol>${P.brief.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>` : ''}
      <nav class="toc">${S.map(([k, t, tch]) => `<a href="#sd-${k}" data-k="${k}"${tch ? ' data-t' : ''}>${t}</a>`).join('')}</nav>

      ${H('map', 'The big idea', `Unit ${P.unit} is “${esc(P.unitT)}”: how we meet people and get to know them. Two lessons, one story.`)}
        <div class="map">${P.map.map((m, i) => `${i ? '<div class="ar">→</div>' : ''}<div class="nd"><span class="c">${m.c} · ${esc(m.g)}</span><b>${esc(m.k)}</b><p>${esc(m.t)}</p><div class="ex">${fmt(m.ex)}</div></div>`).join('')}</div>
        <div class="glue"><span class="k">Put them together</span>${fmt(P.glue)}</div>
        <div class="legend"><span><i style="background:var(--c-w)"></i>question word</span><span><i style="background:var(--c-h)"></i>helper</span><span><i style="background:var(--c-s)"></i>subject</span><span><i style="background:var(--text)"></i><u>main verb</u></span><span><i style="background:var(--green)"></i>how often</span></div>
      </section>

      ${H('jump', 'Questions: the Jump', 'Every question is one move: the helper jumps in front of the subject. Pick a tense and press the button.')}
        <div class="formula">${J.formula.map(([r, t]) => `<span class="${r}">${t}</span>`).join('<i>+</i>')}</div>
        <div class="jm fsable"><button class="fsb" aria-label="Full screen">${ic('screens')}</button><div class="tabs2">${J.cases.map((c, i) => `<button data-c="${i}">${esc(c.l)}<span class="f1tag">${c.f1}</span></button>`).join('')}</div>
          <div class="stage" id="sdStage" aria-live="polite"></div>
          <div class="say" id="sdSay"></div>
          <div class="steps3" id="sdDots"><i></i><i></i><i></i></div>
          <div class="ctl"><button id="sdBack">Back</button><button class="go" id="sdGo">Make it a question</button></div></div>
        <div class="helpers">${J.helpers.map(([k, a]) => `<div><span class="k">Helpers · ${k}</span>${a.map(x => `<b>${x}</b>`).join('')}</div>`).join('')}</div>
        <div class="tricks">${J.tricks.map(t => `<div class="trick"><b>${ic('star')} ${esc(t.t)}</b><p>${esc(t.d)}</p></div>`).join('')}</div>
      </section>

      ${H('meter', 'How often: the meter', 'In F1 (3.2) they learned always, usually, often, sometimes, hardly ever, never, and where they go. Today: three new words and the phrases. Tap a word.')}
        <div class="card2"><div class="meter">${M.words.map(([w, p], i) => `<button class="mrow${['normally', 'occasionally', 'rarely'].includes(w) ? ' new' : ''}" data-i="${i}"><b>${w}</b><span class="mb"><i style="width:${Math.max(p, 2)}%"></i></span><small>${p}%</small></button>`).join('')}</div>
          <div class="live" id="sdLive"></div>
          <div class="hand"><span class="k" style="align-self:center">Hand meter</span>${M.hand.map(([a, b]) => `<span>${a} ${b}</span>`).join('')}</div></div>
        <div class="rules3">${M.rules.map(r => `<div class="rule"><span class="k">${esc(r.k)}</span><div class="ex">${fmt(r.ex)}</div><div class="no">Not: <s>${esc(r.no)}</s></div></div>`).join('')}</div>
        <div class="mnemo">${esc(M.mnemo)}</div>
        <div class="phr">${M.phrases.map(([a, b]) => `<span><b>${a}</b> ${b}</span>`).join('')}</div>
      </section>

      ${H('glue', 'Both together', 'The real conversation: a 1.1 question, a 1.2 answer. Read them in pairs, then make your own.')}
        <div class="qa">${P.pairs.map(([q, a]) => `<div><p>${fmt(q)}</p><p>${fmt(a)}</p></div>`).join('')}</div>
      </section>

      ${H('build', 'Build it', 'A game for the class: tap the pieces in the right order. Put it on the screen and let teams take turns.')}
        <div class="bg2 fsable"><button class="fsb" aria-label="Full screen">${ic('screens')}</button><div class="bgtop"><span id="bgN"></span><span id="bgS"></span></div>
          <div class="bgans" id="bgA"></div><div class="bgpool" id="bgP"></div>
          <div class="bgmsg" id="bgM"></div>
          <div class="ctl"><button id="bgR">Reset</button><button class="go" id="bgX">Skip</button></div></div>
      </section>

      ${H('f1', 'Remember from F1', 'Everything today grows from these F1 lessons. Ask the question on each card as a 30-second warm-up.')}
        <div class="f1">${P.f1.map(f => `<div><span class="c">F1 ${f.c}</span><b>${esc(f.t)}</b><div class="ex">${fmt(f.ex)}</div><div class="q">Ask: “${esc(f.q)}”</div></div>`).join('')}</div>
      </section>

      ${H('life', 'In real life', 'Where students will really use this, here in Uzbekistan and online.')}
        <div class="life">${P.life.map(l => `<div><b>${esc(l.t)}</b>${l.l.map(x => `<p>${esc(x)}</p>`).join('')}</div>`).join('')}</div>
      </section>

      ${H('magic', 'Tricks & games', 'Short, no-stress activities. Pick two or three.', 1)}
        <div class="magic">${P.magic.map(g => `<div class="mg"><b>${esc(g.t)}</b><div class="meta"><span>${g.m} min</span><span>prep: ${esc(g.prep)}</span></div><p>${esc(g.d)}</p></div>`).join('')}</div>
      </section>

      ${H('traps', 'Mistakes to catch', 'Tap a card to see the fix.')}
        <div class="traps2">${P.traps.map(([w, r, y]) => `<button class="tp"><span class="in"><span class="fa"><span>✗ ${esc(w)}</span><small>Tap to fix</small></span><span class="ba"><span>✓ ${fmt(r)}</span><small>${esc(y)}</small></span></span></button>`).join('')}</div>
      </section>

      ${H('check', 'Check they got it', 'Ask, wait, then tap to see the answer you want to hear.', 1)}
        <div class="ccq">${P.ccq.map(([q, a]) => `<button>${esc(q)}<em>${esc(a)}</em></button>`).join('')}</div>
        <div class="exit"><span class="k">Exit ticket</span><br>${esc(P.exit)}</div>
      </section>

      ${H('plan', `Your ${P.mins}-minute lesson`, 'Follow it top to bottom. Short on time? Keep the last block: it ties everything together.', 1)}
        <div class="tline">${(() => { let t = 0; return P.plan.map(b => { const s = t; t += b.m; return `<div class="tb ${b.p}"><span class="m"><b>${s}′</b>${b.m} min</span><div><strong>${esc(b.t)}</strong><p>${esc(b.d)}</p>${b.say ? `<p class="tsay">Say: “${esc(b.say)}”</p>` : ''}</div></div>`; }).join(''); })()}</div>
        <p class="lead" style="margin-top:14px"><b>Every listening and reading, the same 5 steps:</b></p>
        <div class="five">${P.steps5.map(x => `<div>${esc(x)}</div>`).join('')}</div>
      </section>

      ${H('board', 'On the board', 'Left: questions. Right: how often. Middle: the glue.', 1)}
        <div class="bd"><div><span class="k">1.1 Questions</span>${P.board.l.map(x => `<div>${fmt(x)}</div>`).join('')}</div><div><span class="k">1.2 How often</span>${P.board.r.map(x => `<div>${fmt(x)}</div>`).join('')}</div><div class="ctr">${esc(P.board.c)}</div></div>
      </section>

      ${H('book', 'In the book', 'Where everything is.', 1)}
        <div class="bk">${P.book.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
        <div class="hwk"><b>Homework</b><br>${esc(P.hw)}</div>
      </section>
    </div>`;

    // --- the Jump machine ---
    let ci = 0, st = 0;
    const stage = app.querySelector('#sdStage'), say = app.querySelector('#sdSay'), go = app.querySelector('#sdGo');
    const drawJ = (anim) => {
      const c = J.cases[ci], seq = [c.S, c.Q, c.W][st];
      const before = {}; if (anim) stage.querySelectorAll('.tile').forEach(el => before[el.dataset.k] = el.getBoundingClientRect());
      stage.innerHTML = seq.map((t, i) => `<span class="tile ${t[0]}" data-k="${t[0] === 'o' ? 'o' : t[0]}">${esc(t[1])}</span>`).join(' ');
      say.innerHTML = fmt(c.say[st]).replace(/(“[^”]+”)/g, '<b>$1</b>');
      app.querySelectorAll('#sdDots i').forEach((d, i) => d.classList.toggle('on', i <= st));
      go.textContent = ['Make it a question', 'Add a Wh- word', 'Start again'][st];
      app.querySelectorAll('.jm .tabs2 button').forEach((b, i) => b.classList.toggle('on', i === ci));
      const on = app.querySelector('.jm .tabs2 button.on'); if (on) on.parentNode.scrollTo({ left: on.offsetLeft - 40, behavior: 'smooth' });
      if (!anim || still()) return;
      stage.querySelectorAll('.tile').forEach(el => { const b = before[el.dataset.k], a = el.getBoundingClientRect();
        if (b) { const dx = b.left - a.left, dy = b.top - a.top; if (Math.abs(dx) + Math.abs(dy) < 1) return;
          const jumpy = el.dataset.k === 'h' && dx > 0;
          el.animate(jumpy ? [{ transform: `translate(${dx}px,${dy}px)` }, { transform: `translate(${dx / 2}px,${dy / 2 - 46}px) rotate(-8deg)`, offset: .5 }, { transform: 'none' }]
                           : [{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: jumpy ? 620 : 480, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
        else el.animate([{ opacity: 0, transform: 'scale(.4) translateY(-20px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 160, easing: 'cubic-bezier(.2,.8,.2,1.3)', fill: 'backwards' }); });
      if (c.steal && st === 1 && before.v) { const h = stage.querySelector('[data-k="h"]').getBoundingClientRect(), tk = document.createElement('span');
        tk.className = 'sd-steal'; tk.textContent = c.steal; document.body.appendChild(tk);
        const x0 = before.v.left + before.v.width - 20, y0 = before.v.top - 6, x1 = h.left + h.width - 24, y1 = h.top - 14;
        tk.animate([{ transform: `translate(${x0}px,${y0}px) scale(.6)`, opacity: 0 }, { transform: `translate(${x0}px,${y0 - 18}px) scale(1.1)`, opacity: 1, offset: .2 },
          { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 70}px) scale(1.1)`, offset: .6 }, { transform: `translate(${x1}px,${y1}px) scale(.8)`, opacity: 1, offset: .92 }, { transform: `translate(${x1}px,${y1}px) scale(.5)`, opacity: 0 }],
          { duration: 1100, delay: 250, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }).finished.then(() => tk.remove(), () => tk.remove()); }
      if (window.NL && NL.sfx) NL.sfx(st === 1 ? 'pop' : 'soft');
    };
    app.querySelectorAll('.jm .tabs2 button').forEach(b => b.onclick = () => { ci = +b.dataset.c; st = 0; drawJ(false); });
    go.onclick = () => { st = (st + 1) % 3; drawJ(st !== 0); };
    app.querySelector('#sdBack').onclick = () => { st = Math.max(0, st - 1); drawJ(true); };
    drawJ(false);

    // --- the meter ---
    const live = app.querySelector('#sdLive');
    const pick = i => { const [w] = M.words[i]; app.querySelectorAll('.mrow').forEach((r, k) => r.classList.toggle('on', k === i));
      live.innerHTML = `<div>${fmt(`{s:I} {f:${w}} {v:read} blogs.`)}</div><div>${fmt(`{s:She} {h:is} {f:${w}} late.`)}</div>`; };
    app.querySelectorAll('.mrow').forEach(r => r.onclick = () => { pick(+r.dataset.i); if (window.NL && NL.sfx) NL.sfx('soft'); });
    pick(3);

    // --- Build it ---
    const BQ = P.build.map((x, i) => i).sort(() => Math.random() - .5); let bi = 0, got = 0, picked = [], done = false;
    const bA = app.querySelector('#bgA'), bP = app.querySelector('#bgP'), bM = app.querySelector('#bgM'), bX = app.querySelector('#bgX');
    const sentence = () => P.build[BQ[bi % BQ.length]];
    let pool = [];
    const newRound = () => { const sn = sentence(); pool = sn.map((t, i) => ({ t, i })).filter(x => x.t[1] !== '?' && x.t[1] !== '.');
      for (let k = pool.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [pool[k], pool[j]] = [pool[j], pool[k]]; }
      const bad = () => pool.every((x, k) => x.i === k) || (pool.length > 2 && pool.every((x, k) => x.i === pool.length - 1 - k));
      for (let g = 0; g < 20 && pool.length > 1 && bad(); g++) pool.push(pool.shift()), g > 3 && pool.sort(() => Math.random() - .5);
      picked = []; done = false; bM.textContent = ''; bM.className = 'bgmsg'; bX.textContent = 'Skip'; drawB(); };
    const end = () => { const l = sentence().slice(-1)[0][1]; return l === '?' || l === '.' ? l : ''; };
    const drawB = () => { app.querySelector('#bgN').textContent = `${(bi % BQ.length) + 1} / ${BQ.length}`; app.querySelector('#bgS').textContent = got ? `${got} right` : '';
      bA.innerHTML = picked.length ? picked.map((x, k) => `<button class="tile ${x.t[0]}" data-a="${k}">${esc(x.t[1])}</button>`).join('') + (picked.length === pool.length ? `<span class="bgend">${end()}</span>` : '') : '<span class="bgph">Tap the pieces below</span>';
      bP.innerHTML = pool.map((x, k) => picked.includes(x) ? `<span class="tile ghost">${esc(x.t[1])}</span>` : `<button class="tile ${x.t[0]}" data-p="${k}">${esc(x.t[1])}</button>`).join('');
      bP.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { if (done) return; picked.push(pool[+b.dataset.p]); NL.sfx && NL.sfx('tick', picked.length); drawB(); if (picked.length === pool.length) check(); });
      bA.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (done) return; picked.splice(+b.dataset.a, 1); NL.sfx && NL.sfx('untick', 1); bM.textContent = ''; bM.className = 'bgmsg'; drawB(); }); };
    const check = () => { const ok = picked.every((x, k) => x.i === k) || picked.map(x => x.t[1]).join(' ') === pool.slice().sort((a, b) => a.i - b.i).map(x => x.t[1]).join(' ');
      if (ok) { done = true; got++; bM.textContent = ['Perfect!', 'Yes! That’s it.', 'Great!', 'Spot on.'][got % 4]; bM.className = 'bgmsg ok'; bX.textContent = 'Next';
        const r = bA.getBoundingClientRect(); NL.sfx && NL.sfx('done'); NL.burst && !still() && NL.burst(r.left + r.width / 2, r.top + r.height / 2); drawB(); }
      else { const first = picked.findIndex((x, k) => x.i !== k), want = pool.find(x => x.i === first);
        bM.textContent = want && want.t[0] === 'h' ? 'Look again: where does the helper go?' : want && (want.t[0] === 'f') ? 'Look again: before the verb, after be.' : want && want.t[0] === 'w' ? 'Question word first!' : 'Almost. Tap a piece to take it back.';
        bM.className = 'bgmsg no'; NL.sfx && NL.sfx('clunk'); if (!still()) bA.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(-4px)' }, { transform: 'none' }], { duration: 360 }); } };
    bX.onclick = () => { bi++; newRound(); };
    app.querySelector('#bgR').onclick = () => { picked = []; done = false; bM.textContent = ''; bM.className = 'bgmsg'; drawB(); };
    newRound();

    // --- full screen for the projector ---
    app.querySelectorAll('.fsb').forEach(b => { const box = b.parentNode;
      if (!box.requestFullscreen) { b.remove(); return; }
      b.onclick = () => document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen().catch(() => {}); });

    // --- flips, checks, view toggle, toc ---
    app.querySelectorAll('.tp').forEach(b => b.onclick = () => b.classList.toggle('flip'));
    app.querySelectorAll('.ccq button').forEach(b => b.onclick = () => b.classList.toggle('on'));
    app.querySelector('#sdStu').onclick = () => { sessionStorage.setItem('nl.sdStu', stu ? '0' : '1'); window.renderStudio(app, id); };
    if ('IntersectionObserver' in window) { const tl = [...app.querySelectorAll('.toc a')];
      const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const k = e.target.id.slice(3);
        tl.forEach(a => { const on = a.dataset.k === k; a.classList.toggle('on', on); if (on && a.offsetParent) a.parentNode.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' }); }); }), { rootMargin: '-45% 0px -50% 0px' });
      app.querySelectorAll('.sd section').forEach(x => io.observe(x)); }
    app.querySelectorAll('.toc a').forEach(a => a.onclick = e => { e.preventDefault(); const t = app.querySelector('#sd-' + a.dataset.k); if (t) t.scrollIntoView({ behavior: still() ? 'auto' : 'smooth' }); });
  };
})();
