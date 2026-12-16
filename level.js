// Course levels. 1 = Hub 1 (Foundation 1), 2 = Hub 2 (Foundation 2), 3 = Hub 3 (Pre-TOEFL 1), 4 = Hub 4 (Pre-TOEFL 2).
// Each level keeps its own plans, progress, tests and words (its own localStorage key); groups carry g.level.
// Loaded after the data files: points window.CURRICULUM / SEED / GRAMMAR / WORDS at the active level's data.
(() => {
  const LV = {
    '1': { key: 'nextLevel', book: 'American Language Hub 1', short: 'Hub 1', grade: 'F1', name: 'Foundation 1' },
    '2': { key: 'nextLevel.2', book: 'American Language Hub 2', short: 'Hub 2', grade: 'F2', name: 'Foundation 2' },
    '3': { key: 'nextLevel.3', book: 'American Language Hub 3', short: 'Hub 3', grade: 'PT1', name: 'Pre-TOEFL 1' },
    '4': { key: 'nextLevel.4', book: 'American Language Hub 4', short: 'Hub 4', grade: 'PT2', name: 'Pre-TOEFL 2' },
  };
  let cur = '1';
  try { const q = new URLSearchParams(location.search).get('level'); cur = (q && LV[q]) ? q : (localStorage.getItem('nl.level') || '1'); } catch (e) {}
  if (!LV[cur]) cur = '1';
  window.LEVEL = { id: cur, all: LV, info: LV[cur], key: LV[cur].key,
    set(id) { try { localStorage.setItem('nl.level', id); } catch (e) {} },
    of: g => String((g && g.level) || '1'),
    // use a given level's data (hw.html uses the level from the link, not the phone's setting)
    // swap in level <id>'s data (*_2, *_3, *_4). A data file that hasn't loaded gives an empty set, never another level's data.
    use(id) { if (id === '1') return; const w = window;
      const E = { CURRICULUM: { book: LV[id].book, level: LV[id].grade, units: [] }, SEED: { plans: {}, routine: [], bank: '' }, GRAMMAR: {}, GRAMMAR_RULES: {}, GRAMMAR_NOTE: '', WORDS: {}, GRAMMAR_BOOK: {} };
      Object.keys(E).forEach(k => { w[k] = w[k + '_' + id] || E[k]; }); } };
  window.LEVEL.use(cur);
})();
