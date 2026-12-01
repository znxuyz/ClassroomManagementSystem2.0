/* ============================================
   Blockly ⇄ 這個專案的積木模型
   ────────────────────────────────────────────
   編輯器要換成 Google Blockly(學生要的是:欄位不超出積木、可以右鍵
   複製、可以自由放置),但**判對錯、匯入 .hex、模擬器、老師端全部不動**
   —— 它們讀的是這個專案自己的資料模型:

       { t: 'show_number', v: 7 }
       { t: 'on_start', body: [ … ] }
       { t: 'if', cond: {…}, body: [ … ], elseBody: [ … ] }

   所以這個檔案只做一件事:**把那個模型和 Blockly 的工作區互轉**。
   換了編輯器,老師出過的題目和學生寫到一半的程式都不必重來。

   ── 積木的定義是「生」出來的,不是手寫的 ──
   BLOCK_DEFS 已經有四十幾塊積木的標籤、參數、分類與顏色。
   再手寫一份 Blockly 的定義,兩邊遲早會對不起來(改了一邊忘了另一邊)。
   所以這裡直接從 BLOCK_DEFS 生成 —— 要加一塊新積木,還是只改 01-defs.js。

   ── 兩個刻意的對應 ──
   · 數字與文字的格子用 **shadow block**(Blockly 的影子積木),
     不是純欄位。這正是 MakeCode 的做法:平常看起來像嵌在積木裡的格子,
     但可以把別的積木拖進去蓋掉它。我們的模型本來就允許
     「這一格是數字,也可以是一整塊運算式」,兩邊剛好對上。
   · 「如果 / 否則如果 / 否則」直接用 Blockly 內建的 controls_if ——
     它自帶那顆 ⊕,按一下多一條「否則如果」,正是老師要的。
     我們的模型裡那是**巢狀的 if**,所以轉換時要攤平與還原(見下面)。
============================================ */

const BlocklyBridge = {

  /* 我們的分類顏色就是 MakeCode 的顏色,直接給 Blockly 用 */
  theme() {
    const styles = {};
    BLOCK_CATS.forEach(c => { styles['cat_' + c.id] = { colourPrimary: c.color }; });
    return Blockly.Theme.defineTheme('guardian', {
      base: Blockly.Themes.Zelos,     // MakeCode 用的就是這一套渲染
      blockStyles: styles,
      componentStyles: {
        workspaceBackgroundColour: '#f5f6f8',
        toolboxBackgroundColour: '#ffffff',
        flyoutBackgroundColour: '#eceef2'
      }
    });
  },

  /* ---------- 把 BLOCK_DEFS 生成 Blockly 的積木定義 ---------- */

  /* 參數名稱在 Blockly 裡習慣用大寫,而且不能和欄位撞名 */
  slot(name) { return 'A_' + name.toUpperCase(); },

  /* 注意:積木定義裡用的是 `type`,不是 `kind` —— kind 是**工具箱**的語法。
     寫錯的話 Blockly 會在 interpolateArguments 那裡炸掉,
     而且錯誤訊息完全看不出是這個原因(踩過)。 */
  argToBlockly(a) {
    const name = this.slot(a.name);
    switch (a.type) {
      case 'num':
      case 'rawnum':
        return { type: 'input_value', name };
      case 'text':
        return { type: 'input_value', name };
      case 'bool':
        return { type: 'input_value', name, check: 'Boolean' };
      case 'pick':
        return { type: 'field_dropdown', name,
                 options: (a.options || []).map(o => [String(o), String(o)]) };
      case 'icon':
        return { type: 'field_dropdown', name,
                 options: (typeof ICON_LIST !== 'undefined' ? ICON_LIST : ['愛心'])
                   .map(o => [String(o), String(o)]) };
      case 'var':
        /* 變數清單是會變的(學生自己新增),所以要動態的下拉。
           JSON 裡塞不進函式,所以註冊成一個自己的欄位型別(見 defineVarField)。
           不用 Blockly 內建的變數欄位 —— 我們的模型存的是名字字串,
           而內建那套存的是 id,轉回去會對不上。 */
        return { type: 'field_vars', name };
      case 'leds':
        return { type: 'field_leds', name, value: a.def };
      default:
        return { type: 'field_label', text: '?' };
    }
  },

  /* 影子積木(數字與文字那種看起來嵌在積木裡的小格)。
     積木定義裡放不進去,所以在工具箱與還原程式時才掛上。 */
  shadowFor(a) {
    if (a.type === 'num' || a.type === 'rawnum') {
      return { type: 'math_number', fields: { NUM: Number(a.def) || 0 } };
    }
    if (a.type === 'text') {
      return { type: 'text', fields: { TEXT: String(a.def == null ? '' : a.def) } };
    }
    return null;
  },

  varOptions() {
    const list = (this._vars && this._vars.length) ? this._vars : ['步數'];
    return list.map(v => [v, v]);
  },

  setVars(list) { this._vars = (list || []).slice(); },

  /* 一塊積木的 Blockly 定義。
     標籤 '顯示 數字 ${v}' 要變成 Blockly 的 '顯示 數字 %1' + 參數表。 */
  defOf(d) {
    const args = [];
    let i = 0;
    const msg = d.label.replace(/\$\{(\w+)\}/g, (m, key) => {
      const a = (d.args || []).find(x => x.name === key);
      if (!a) return m;
      args.push(this.argToBlockly(a));
      return '%' + (++i);
    });

    const json = {
      type: 'g_' + d.t + (d.variant ? '_' + d.variant : ''),
      message0: msg || d.label,
      args0: args,
      colour: (BLOCK_CATS.find(c => c.id === d.cat) || {}).color || '#888',
      inputsInline: true,
      tooltip: '',
      helpUrl: ''
    };

    if (d.kind === 'expr') {
      json.output = d.ret === 'bool' ? 'Boolean' : 'Number';
    } else if (d.kind === 'event') {
      /* 事件積木是「帽子」:上面不能接東西,下面也不接 ——
         它本來就是一段程式的起點。 */
      json.hat = 'cap';
    } else {
      json.previousStatement = null;
      json.nextStatement = null;
    }

    if (d.body) {
      json.message0 += ' %' + (++i);
      json.args0.push({ type: 'input_statement', name: 'BODY' });
    }
    return json;
  },

  /* 全部定義一次。重複呼叫沒關係(換班級、重開題目都會再叫一次)。 */
  defineAll() {
    if (this._defined) return;
    this._defined = true;
    this.defineLedField();
    this.defineVarField();

    const defs = BLOCK_DEFS
      // 如果 / 否則如果 / 否則用 Blockly 內建的 controls_if(自帶那顆 ⊕)
      .filter(d => d.t !== 'if')
      .map(d => this.defOf(d));
    Blockly.defineBlocksWithJsonArray(defs);
  },

  /* 變數的下拉。清單會變(學生自己新增),所以選項要當場算。 */
  defineVarField() {
    if (Blockly.FieldVars) return;
    class FieldVars extends Blockly.FieldDropdown {
      constructor() {
        super(() => BlocklyBridge.varOptions());
        this.SERIALIZABLE = true;
      }
      static fromJson() { return new FieldVars(); }
    }
    Blockly.FieldVars = FieldVars;
    Blockly.fieldRegistry.register('field_vars', FieldVars);
  },

  /* ---------- 5×5 的指示燈欄位 ----------
     Blockly 沒有這種欄位,但這是這個專案最常用的一塊積木 ——
     用下拉選單列 2²⁵ 種可能顯然不行,所以自己寫一個:
     平常在積木上畫成一個小方陣,點下去展開成可以點的 5×5。 */
  defineLedField() {
    if (Blockly.FieldLeds) return;

    /* 做成「圖片欄位」而不是自己畫 SVG。
       自己畫的版本會被 zelos 渲染器的白色底板蓋住 —— 看起來是一格白方塊,
       燈完全看不到。圖片欄位沒有那層底板,而且縮放、存檔都是現成的。 */
    class FieldLeds extends Blockly.FieldImage {
      constructor(value) {
        super(FieldLeds.uri(value || '0'.repeat(25)), 54, 54, '指示燈');
        this.value_ = value || '0'.repeat(25);
        this.SERIALIZABLE = true;
        this.EDITABLE = true;
        this.CURSOR = 'pointer';
      }
      static fromJson(options) { return new FieldLeds(options.value); }

      /* 5×5 畫成一張 SVG。深色底板 + 亮的白、暗的半透明白 ——
         沒有底板的話,沒亮的燈在藍色積木上幾乎看不見。 */
      static uri(v) {
        let cells = '';
        for (let i = 0; i < 25; i++) {
          const on = v[i] === '1';
          cells += `<rect x="${(i % 5) * 10 + 3}" y="${Math.floor(i / 5) * 10 + 3}"`
            + ` width="8" height="8" rx="2"`
            + ` fill="${on ? '#ffffff' : 'rgba(255,255,255,.18)'}"/>`;
        }
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="54" height="54">`
          + `<rect width="54" height="54" rx="6" fill="rgba(0,0,0,.34)"/>${cells}</svg>`;
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      }

      doClassValidation_(v) {
        const s = String(v == null ? '' : v);
        return /^[01]{25}$/.test(s) ? s : null;
      }

      /* **不要**呼叫 super:FieldImage 把「值」當成圖片網址,
         而我們的值是那 25 格字串 —— 交給它會直接拿去當 src,
         畫出來是一張破圖(第一版就是這樣)。
         所以值自己存,圖片自己換。 */
      doValueUpdate_(v) {
        this.value_ = v;
        if (this.imageElement) {
          this.imageElement.setAttribute('href', FieldLeds.uri(v));
          this.imageElement.setAttributeNS(
            Blockly.utils.dom.XLINK_NS, 'xlink:href', FieldLeds.uri(v));
        }
      }

      /* 初始化時 FieldImage 會用 value 去設 src,所以掛好之後再換一次 */
      initView() {
        super.initView();
        this.doValueUpdate_(this.value_);
      }

      getValue() { return this.value_; }

      /* 點開之後的編輯器:可以點的 5×5 */
      showEditor_() {
        const box = document.createElement('div');
        box.className = 'bk-led-editor';
        const v = (this.getValue() || '0'.repeat(25)).split('');
        for (let i = 0; i < 25; i++) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'bk-led' + (v[i] === '1' ? ' on' : '');
          b.onclick = () => {
            v[i] = v[i] === '1' ? '0' : '1';
            b.classList.toggle('on', v[i] === '1');
            this.setValue(v.join(''));
          };
          box.appendChild(b);
        }
        Blockly.DropDownDiv.getContentDiv().appendChild(box);
        Blockly.DropDownDiv.showPositionedByField(this);
      }
    }
    Blockly.FieldLeds = FieldLeds;
    Blockly.fieldRegistry.register('field_leds', FieldLeds);
  },

  /* ============================================================
     模型 → Blockly
     ============================================================ */

  /* 一整支程式。回傳 Blockly 的 serialization JSON。 */
  toJson(program) {
    const blocks = (program || []).map((b, i) => {
      const j = this.blockToJson(b);
      if (j) { j.x = 40; j.y = 40 + i * 140; }
      return j;
    }).filter(Boolean);
    return { blocks: { languageVersion: 0, blocks } };
  },

  blockToJson(b) {
    if (b === null || b === undefined) return null;
    // 純數字就是一塊 math_number(MakeCode 的白色小格也是這個)
    if (typeof b === 'number') {
      return { type: 'math_number', fields: { NUM: b } };
    }
    if (typeof b === 'string') {
      return { type: 'text', fields: { TEXT: b } };
    }
    if (b.t === 'if') return this.ifToJson(b);

    const d = blockDef(b.t);
    if (!d) return null;

    const out = { type: 'g_' + b.t + (b.variant ? '_' + b.variant : '') };
    const fields = {};
    const inputs = {};

    (d.args || []).forEach(a => {
      const name = this.slot(a.name);
      const v = b[a.name];
      if (a.type === 'pick' || a.type === 'icon' || a.type === 'var'
          || a.type === 'leds') {
        fields[name] = v === undefined ? a.def : v;
        return;
      }
      // 值的格子:放一塊積木(或影子積木)
      const child = this.blockToJson(v === undefined ? a.def : v);
      if (!child) return;
      const isShadow = typeof v !== 'object' || v === null;
      inputs[name] = isShadow ? { shadow: child } : { block: child };
    });

    if (Object.keys(fields).length) out.fields = fields;
    if (d.body) {
      const body = this.listToJson(b.body);
      if (body) inputs.BODY = { block: body };
    }
    if (Object.keys(inputs).length) out.inputs = inputs;
    return out;
  },

  /* 一串指令接成 Blockly 的 next 鏈 */
  listToJson(list) {
    const items = (list || []).map(x => this.blockToJson(x)).filter(Boolean);
    if (!items.length) return null;
    for (let i = 0; i < items.length - 1; i++) {
      items[i].next = { block: items[i + 1] };
    }
    return items[0];
  },

  /* 巢狀的 if → Blockly 的 controls_if(含 elseif 的 ⊕)。

     我們的模型裡,「否則如果」是**放在 else 裡面的另一個 if**。
     Blockly 的 controls_if 則是一塊積木配 N 個條件。
     所以這裡要把那條鏈攤平:只要 else 裡**剛好只有一個 if**,
     就把它收成下一個 elseif。 */
  ifToJson(b) {
    const conds = [];
    const bodies = [];
    let cur = b;
    let tail = null;
    while (true) {
      conds.push(cur.cond);
      bodies.push(cur.body);
      const e = cur.elseBody || [];
      if (e.length === 1 && e[0] && e[0].t === 'if') { cur = e[0]; continue; }
      tail = e.length ? e : null;
      break;
    }

    const out = { type: 'controls_if', inputs: {}, fields: {} };
    if (conds.length > 1 || tail) {
      out.extraState = { elseIfCount: conds.length - 1, hasElse: !!tail };
    }
    conds.forEach((c, i) => {
      const cj = this.blockToJson(c);
      if (cj) out.inputs['IF' + i] = { block: cj };
      const bj = this.listToJson(bodies[i]);
      if (bj) out.inputs['DO' + i] = { block: bj };
    });
    if (tail) {
      const tj = this.listToJson(tail);
      if (tj) out.inputs.ELSE = { block: tj };
    }
    return out;
  },

  /* ============================================================
     Blockly → 模型
     ============================================================ */

  fromWorkspace(ws) {
    return ws.getTopBlocks(true)
      .map(b => this.blockFrom(b))
      .filter(Boolean);
  },

  /* 一塊積木 → 我們的模型。回傳物件、數字或字串。 */
  blockFrom(block) {
    if (!block) return null;
    const type = block.type;

    if (type === 'math_number') return Number(block.getFieldValue('NUM')) || 0;
    if (type === 'text') return String(block.getFieldValue('TEXT') || '');
    if (type === 'controls_if') return this.ifFrom(block);
    if (type.indexOf('g_') !== 0) return null;

    const rest = type.slice(2);
    const d = blockDef(rest) || BLOCK_DEFS.find(x =>
      rest === x.t + (x.variant ? '_' + x.variant : ''));
    if (!d) return null;

    const out = { t: d.t };
    if (d.variant) out.variant = d.variant;

    (d.args || []).forEach(a => {
      const name = this.slot(a.name);
      if (a.type === 'pick' || a.type === 'icon' || a.type === 'var'
          || a.type === 'leds') {
        out[a.name] = block.getFieldValue(name);
        return;
      }
      const target = block.getInputTargetBlock(name);
      const v = this.blockFrom(target);
      out[a.name] = (v === null || v === undefined) ? a.def : v;
    });

    if (d.body) out.body = this.chainFrom(block.getInputTargetBlock('BODY'));
    return out;
  },

  /* next 鏈 → 陣列 */
  chainFrom(first) {
    const out = [];
    let b = first;
    while (b) {
      const v = this.blockFrom(b);
      if (v) out.push(v);
      b = b.getNextBlock();
    }
    return out;
  },

  /* controls_if → 巢狀的 if。
     攤平的那條鏈要原樣還原回去,判對錯那一端才認得。 */
  ifFrom(block) {
    const conds = [];
    const bodies = [];
    for (let i = 0; ; i++) {
      if (!block.getInput('IF' + i)) break;
      conds.push(this.blockFrom(block.getInputTargetBlock('IF' + i)));
      bodies.push(this.chainFrom(block.getInputTargetBlock('DO' + i)));
    }
    const tail = block.getInput('ELSE')
      ? this.chainFrom(block.getInputTargetBlock('ELSE')) : [];

    let node = null;
    for (let i = conds.length - 1; i >= 0; i--) {
      const me = { t: 'if', cond: conds[i] === undefined ? null : conds[i],
                   body: bodies[i] };
      if (i === conds.length - 1) {
        if (tail.length) me.elseBody = tail;
      } else {
        me.elseBody = [node];
      }
      node = me;
    }
    return node;
  }
};


/* ============================================================
   工具箱與掛載
   ============================================================ */
Object.assign(BlocklyBridge, {

  /* 左邊那排分類。顏色、順序、名稱都沿用 BLOCK_CATS —— 和舊編輯器一致,
     也和 MakeCode 一致。

     palette:這一題只開放哪幾塊(老師可以限制)。沒給就是全部。 */
  toolbox(palette) {
    const allow = palette && palette.length ? new Set(palette) : null;
    const contents = [];

    BLOCK_CATS.forEach(cat => {
      const blocks = BLOCK_DEFS.filter(d => d.cat === cat.id
        && (!allow || allow.has(d.t)));
      if (!blocks.length) return;

      const items = [];
      if (cat.id === 'var') {
        /* 變數那一類照 MakeCode:最上面是「建立一個變數…」。
           按鈕的行為在 mount() 裡註冊。 */
        items.push({ kind: 'button', text: '建立一個變數…', callbackKey: 'newVar' });
      }

      blocks.forEach(d => {
        if (d.t === 'if') {
          // 如果/否則如果用 Blockly 內建的(自帶那顆 ⊕)
          items.push({ kind: 'block', type: 'controls_if' });
          items.push({ kind: 'block', type: 'controls_if',
                       extraState: { hasElse: true } });
          return;
        }
        const item = { kind: 'block',
                       type: 'g_' + d.t + (d.variant ? '_' + d.variant : '') };
        /* 數字與文字的格子要帶影子積木進來,不然拖出來是一個空洞 ——
           MakeCode 的白色小格就是影子積木。 */
        const inputs = {};
        (d.args || []).forEach(a => {
          const sh = this.shadowFor(a);
          if (sh) inputs[this.slot(a.name)] = { shadow: sh };
        });
        if (Object.keys(inputs).length) item.inputs = inputs;
        items.push(item);
      });

      contents.push({
        kind: 'category', name: cat.name, colour: cat.color, contents: items
      });
    });

    return { kind: 'categoryToolbox', contents };
  },

  /* 掛一個工作區上去。
     回傳 Blockly 的 workspace,外面只需要 value() / setProgram()。 */
  mount(el, opt) {
    const o = opt || {};
    this.defineAll();
    this.setVars(o.vars && o.vars.length ? o.vars : blockVars(o.program || []));

    const host = typeof el === 'string' ? document.getElementById(el) : el;
    if (!host) return null;
    if (this.ws) { try { this.ws.dispose(); } catch (e) { /* 已經沒了 */ } }

    const ws = Blockly.inject(host, {
      toolbox: this.toolbox(o.palette),
      theme: this.theme(),
      renderer: 'zelos',               // MakeCode 用的就是這一套
      readOnly: !!o.readonly,
      trashcan: true,
      sounds: false,
      media: 'vendor/blockly/media/',
      move: { scrollbars: true, drag: true, wheel: true },
      zoom: { controls: true, wheel: false, startScale: 0.85,
              minScale: 0.4, maxScale: 1.6 },
      grid: { spacing: 28, length: 2, colour: '#e3e6ec', snap: false }
    });
    this.ws = ws;

    // 「建立一個變數…」
    ws.registerButtonCallback('newVar', () => {
      const name = (prompt('變數的名字(例:步數)') || '').trim();
      if (!name) return;
      if (name.length > 10) { toast('名字太長了,十個字以內'); return; }
      if (!this._vars.includes(name)) this._vars.push(name);
      ws.refreshToolboxSelection();
    });

    if (o.program && o.program.length) {
      Blockly.serialization.workspaces.load(this.toJson(o.program), ws);
      /* 自己排一次。我們的模型沒有存座標(本來就不需要),
         所以載進來的時候每一塊都要給位置 —— 用固定間距的話,
         長一點的事件就會疊在下一塊上面(第一版四塊疊成一團)。
         cleanUp() 會依實際高度排成一直排。 */
      ws.cleanUp();
      ws.scrollCenter();
    }

    if (o.onChange) {
      ws.addChangeListener(e => {
        // 只有真的改到程式才回報 —— 捲動、選取、打開工具箱都不算
        if (e.isUiEvent || !ws.isDragging || ws.isDragging()) return;
        o.onChange(this.fromWorkspace(ws));
      });
    }
    return ws;
  },

  value() { return this.ws ? this.fromWorkspace(this.ws) : []; },

  setProgram(program) {
    if (!this.ws) return;
    this.ws.clear();
    if (program && program.length) {
      Blockly.serialization.workspaces.load(this.toJson(program), this.ws);
    }
  }
});
