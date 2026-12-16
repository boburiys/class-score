// Course levels. Level 1 = American Language Hub 1 (F1), Level 2 = American Language Hub 2 (F2).
// Each level keeps its own plans, progress, tests and words (its own localStorage key); groups carry g.level.
// Loaded after the data files: points window.CURRICULUM / SEED / GRAMMAR / WORDS at the active level's data.
(() => {
  const LV = {
    '1': { key: 'nextLevel', book: 'American Language Hub 1', short: 'Hub 1', grade: 'F1', name: 'Foundation 1' },
    '2': { key: 'nextLevel.2', book: 'American Language Hub 2', short: 'Hub 2', grade: 'F2', name: 'Foundation 2' },
  };
  let cur = '1';
  try { const q = new URLSearchParams(location.search).get('level'); cur = (q && LV[q]) ? q : (localStorage.getItem('nl.level') || '1'); } catch (e) {}
  if (!LV[cur]) cur = '1';
  window.LEVEL = { id: cur, all: LV, info: LV[cur], key: LV[cur].key,
    set(id) { try { localStorage.setItem('nl.level', id); } catch (e) {} },
    of: g => String((g && g.level) || '1'),
    // use a given level's data (hw.html uses the level from the link, not the phone's setting)
    use(id) { if (id !== '2') return; const w = window;
      if (w.CURRICULUM_2) w.CURRICULUM = w.CURRICULUM_2; if (w.SEED_2) w.SEED = w.SEED_2;
      if (w.GRAMMAR_2) w.GRAMMAR = w.GRAMMAR_2; if (w.GRAMMAR_RULES_2) w.GRAMMAR_RULES = w.GRAMMAR_RULES_2;
      if (w.GRAMMAR_NOTE_2) w.GRAMMAR_NOTE = w.GRAMMAR_NOTE_2; if (w.WORDS_2) w.WORDS = w.WORDS_2; } };
  window.LEVEL.use(cur);
})();
