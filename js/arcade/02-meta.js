/* ============================================
   遊戲大廳 · 局外資料(存檔、解鎖、星塵、天賦、成就)
   ────────────────────────────────────────────
   存在 classes/{班}/arcade/{uid}:只有本人寫得了,老師讀得到
   (和房間擺設同一種規則,見 firestore.rules)。
   **遊戲結果不影響班級積分、守護獸經驗、兌換** —— 老師說好的,
   所以這份資料和班級主文件完全分開,學生改它最多就是騙到自己的星塵。

   雲端讀不到(老師的學生模擬、離線)就退回 localStorage,
   照樣玩得起來,只是換一台電腦就不在了。
============================================ */

const ArcMeta = {
  data: null,
  _key: null,

  blank() {
    return {
      v: 1, seenIntro: false, control: 'keyboard',
      dust: 0, dustTotal: 0, talents: [], achievements: [],
      runs: 0, bestFloor: 0, bestScore: 0, totalKills: 0,
      counts: {}, school: 'rune'
    };
  },

  localKey(classId, uid) { return 'arcade:' + (classId || '-') + ':' + (uid || 'guest'); },

  async load(classId, uid) {
    this._key = { classId, uid };
    let d = null;
    try {
      const raw = localStorage.getItem(this.localKey(classId, uid));
      if (raw) d = JSON.parse(raw);
    } catch (e) { /* 壞掉的本機存檔就當沒有 */ }
    if (classId && uid && typeof Cloud !== 'undefined' && Cloud.loadArcade) {
      try {
        const c = await Cloud.loadArcade(classId, uid);
        /* 兩份都有時取「玩得比較多」的那份 —— 本機的可能是上一台電腦的舊資料 */
        if (c && (!d || (c.runs || 0) >= (d.runs || 0))) d = c;
      } catch (e) {
        console.warn('[遊戲大廳] 讀不到雲端存檔,改用這台電腦的:', e.code || e.message);
      }
    }
    this.data = Object.assign(this.blank(), d || {});
    return this.data;
  },

  async save() {
    if (!this.data || !this._key) return;
    const { classId, uid } = this._key;
    this.data.at = Date.now();
    try { localStorage.setItem(this.localKey(classId, uid), JSON.stringify(this.data)); } catch (e) { /* 滿了也沒關係 */ }
    if (classId && uid && typeof Cloud !== 'undefined' && Cloud.saveArcade) {
      try { await Cloud.saveArcade(classId, uid, this.data); }
      catch (e) { console.warn('[遊戲大廳] 雲端存檔失敗,這台電腦有留一份:', e.code || e.message); }
    }
  },

  /* ---------- 流派 ---------- */
  schoolOpen(id) {
    const s = ARC_SCHOOLS.find(x => x.id === id);
    if (!s) return false;
    return !s.unlock || s.unlock.test(this.data || {});
  },

  /* ---------- 天賦 ---------- */
  hasTalent(id) { return (this.data.talents || []).includes(id); },
  canBuyTalent(t) {
    return !this.hasTalent(t.id) && (!t.need || this.hasTalent(t.need)) && this.data.dust >= t.cost;
  },
  buyTalent(id) {
    const t = ARC_TALENTS.find(x => x.id === id);
    if (!t || !this.canBuyTalent(t)) return false;
    this.data.dust -= t.cost;
    this.data.talents.push(id);
    this.save();
    return true;
  },

  /* 開局屬性 = 基礎 + 天賦 */
  /* 守護獸系列的開局加成(PET_SERIES_GAME,01-constants.js) */
  seriesBonus(petId) {
    const sp = PET_SPECIES.find(p => p.id === petId);
    return (sp && PET_SERIES_GAME[sp.series]) || null;
  },

  startStats(petId) {
    const st = Object.assign({ startShield: 0, startEnergy: 0 }, ARC_STATS);
    const sb = this.seriesBonus(petId);
    if (sb) Object.keys(sb.mod).forEach(k => { st[k] = (st[k] || 0) + sb.mod[k]; });
    (this.data.talents || []).forEach(id => {
      const t = ARC_TALENTS.find(x => x.id === id);
      if (!t) return;
      Object.keys(t.mod).forEach(k => { st[k] = (st[k] || 0) + t.mod[k]; });
    });
    st.Hand_Capacity = Math.min(7, st.Hand_Capacity);
    st.Draw_Delay = Math.max(0.2, st.Draw_Delay);
    return st;
  },

  /* ---------- 一局結束 ----------
     run:{ floor, kills, bosses, ults, relics, maxGold, cleanFloors, combosSeen, score, gate10 }
     guardian:這位學生已經是守護神獸 → 星塵 ×1.2 */
  settle(run, guardian) {
    const d = this.data;
    const base = run.floor * 10 + Math.floor(run.kills / 4) + run.bosses * 25;
    const dust = Math.round(base * (guardian ? ARC_GUARDIAN_BONUS : 1));
    d.runs = (d.runs || 0) + 1;
    d.totalKills = (d.totalKills || 0) + run.kills;
    const newBest = run.floor > (d.bestFloor || 0);
    d.bestFloor = Math.max(d.bestFloor || 0, run.floor);
    d.bestScore = Math.max(d.bestScore || 0, run.score);
    d.counts = d.counts || {};
    d.counts.gate10 = (d.counts.gate10 || 0) + (run.gate10 || 0);
    d.dust += dust;
    d.dustTotal = (d.dustTotal || 0) + dust;
    const got = [];
    ARC_ACHIEVEMENTS.forEach(a => {
      if (d.achievements.includes(a.id)) return;
      if (a.check(run, d)) { d.achievements.push(a.id); d.dust += a.dust; d.dustTotal += a.dust; got.push(a); }
    });
    this.save();
    return { dust, got, newBest };
  }
};
