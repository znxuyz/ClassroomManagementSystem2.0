/* ============================================
   守護獸家具上架
   ────────────────────────────────────────────
   家具就是一般的兌換獎品,只是 id 有前綴 —— 所以申請、確認、扣點、
   進背包整條流程都沿用現成的,連安全規則都不必動。
   這和技能果實是同一套做法(見 js/skills/03-teacher.js),
   刻意保持一樣,不要為了「這是家具」另外長一套出來。

   家具本身長什麼樣子由 Blender 決定(tools/blender/room.py),
   名稱、說明、價格跟著算圖一起導出到 assets/room/items-data.js。
   所以要加一件新家具,是去改那支腳本重算,不是在這裡寫死。
============================================ */

const ROOM_ITEM_PREFIX = 'room_';
const ROOM_STYLE_PREFIX = 'roomstyle_';

const RoomShop = {
  itemId(id) { return ROOM_ITEM_PREFIX + id; },

  rawId(itemId) {
    return (itemId && itemId.indexOf(ROOM_ITEM_PREFIX) === 0)
      ? itemId.slice(ROOM_ITEM_PREFIX.length) : null;
  },

  isFurniture(itemId) { return !!this.rawId(itemId); },

  /* 家具與風格都算「房間相關」,商店分區時放在一起 */
  isRoomThing(itemId) { return this.isFurniture(itemId) || this.isStyle(itemId); },

  catalog() {
    return (typeof window !== 'undefined' && window.PET_ROOM_ITEMS) || [];
  },

  /* ---------- 房間風格 ----------
     和家具同一套做法,只是前綴不同。預設那一種不用買 ——
     不然學生一開始連房間都沒有。 */
  styleItemId(id) { return ROOM_STYLE_PREFIX + id; },

  rawStyleId(itemId) {
    return (itemId && itemId.indexOf(ROOM_STYLE_PREFIX) === 0)
      ? itemId.slice(ROOM_STYLE_PREFIX.length) : null;
  },

  isStyle(itemId) { return !!this.rawStyleId(itemId); },

  styleCatalog() {
    return ((typeof window !== 'undefined' && window.PET_ROOM_STYLES) || [])
      .filter(s => !s.free);
  },

  /* 這位學生能用哪幾種風格(免費那一種永遠算有) */
  ownedStyles(student) {
    const free = ((typeof window !== 'undefined' && window.PET_ROOM_STYLES) || [])
      .filter(s => s.free).map(s => s.id);
    const bought = ((student && student.inventory) || [])
      .map(id => this.rawStyleId(id)).filter(Boolean);
    return [...new Set(free.concat(bought))];
  },

  hasStyle(student, id) { return this.ownedStyles(student).includes(id); },

  styleShopItems() {
    return this.styleCatalog().map(st => ({
      id: this.styleItemId(st.id),
      name: st.name + '(房間風格)',
      icon: '🏠',
      price: st.price,
      starPrice: st.star,
      starAuto: true,
      stock: null,
      description: st.desc + '\n\n換到之後可以在守護獸的房間裡切換。',
      active: true,
      roomStyle: st.id
    }));
  },

  /* 這位學生買了哪幾件(背包裡的家具) */
  owned(student) {
    return ((student && student.inventory) || [])
      .map(id => this.rawId(id))
      .filter(Boolean);
  },

  has(student, id) { return this.owned(student).includes(id); },

  /* 產生商店資料。星星價直接用算圖時導出來的那一份。 */
  shopItems() {
    return this.catalog().map(it => ({
      id: this.itemId(it.id),
      name: it.name,
      icon: '🪑',
      price: it.price,
      starPrice: it.star,
      starAuto: true,
      stock: null,              // 不限量:每個人本來就只能買一件
      description: it.desc + '\n\n買了之後可以在守護獸的房間裡自由擺放。',
      active: true,
      roomItem: it.id
    }));
  }
};


/* 老師按一次就全部上架。和技能果實同一套規則:
   已經上架過的只更新說明,價格沿用老師自己設的。 */
function listRoomItems() {
  const items = RoomShop.shopItems().concat(RoomShop.styleShopItems());
  if (!items.length) {
    toast('找不到家具資料 —— assets/room/items-data.js 還沒放進來');
    return;
  }
  const existing = new Set(state.shopItems.map(i => i.id));
  const added = [];
  const updated = [];

  items.forEach(f => {
    if (existing.has(f.id)) {
      const cur = state.shopItems.find(i => i.id === f.id);
      let touched = false;
      if (cur.description !== f.description) {
        cur.description = f.description;
        /* 家具只有 roomItem、風格只有 roomStyle;沒有的那個不要寫成 undefined ——
           Firestore 不收 undefined,整份存檔會被擋下來(「資料格式有誤」) */
        if (f.roomItem !== undefined) cur.roomItem = f.roomItem;
        if (f.roomStyle !== undefined) cur.roomStyle = f.roomStyle;
        touched = true;
      }
      /* 星星價只有「從來沒設過」才補。用 === undefined 而不是看真假值 ——
         老師把它設成 0 就是「這一件不收星星」,那是一個決定,不是沒填。 */
      if (cur.starPrice === undefined) {
        cur.starPrice = f.starPrice;
        cur.starAuto = true;
        touched = true;
      }
      if (touched) updated.push(f.name);
    } else {
      state.shopItems.push(f);
      added.push(f.name);
    }
  });

  save();
  renderAll();
  toast(added.length
    ? `🪑 已上架 ${added.length} 件(家具與房間風格)`
    : updated.length ? `已更新 ${updated.length} 件的說明`
                     : '家具與房間風格都已經在架上了');
}
