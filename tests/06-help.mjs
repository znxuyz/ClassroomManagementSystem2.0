/* 使用說明的分類:每一段都要有歸屬,每一個分類點了都要有內容。
   規則那幾段是依實際設定動態產生的,不在靜態 HELP 裡,要一起算。 */
import { loadPlaywright, openApp, prepare, okSrc, report } from './lib.mjs';

const chromium = await loadPlaywright();
const { page, errors, close } = await openApp(chromium);
await page.evaluate(okSrc);
await prepare(page);

const lines = await page.evaluate(() => {
  const t = window.__mk();
  window.__apply(window.__fixture());
  showApp();

  ['student', 'teacher'].forEach(which => {
    const titles = new Set(
      [...AppInfo.helpSections(which), ...helpRuleSections(state.rules), ...HELP[which]].map(s => s.title));
    const grouped = HELP_GROUPS[which].flatMap(g => g.titles);
    const missing = grouped.filter(x => !titles.has(x));
    const orphan = [...titles].filter(x => !grouped.includes(x));
    t.ok(which + ':分類指到的段落都存在', missing.length === 0, missing.join('、'));
    t.ok(which + ':每一段都有分類(不會憑空消失)', orphan.length === 0, orphan.join('、'));
    t.ok(which + ':沒有兩個分類指同一段', grouped.length === new Set(grouped).size);
  });

  ['helpTeacher', 'helpStudent'].forEach(sub => {
    navGoItem('help', 'help', sub);
    const body = document.getElementById(
      sub === 'helpStudent' ? 'helpStudentBody' : 'helpTeacherBody');
    const btns = body.querySelectorAll('[data-help-nav]');
    t.ok(sub + ':分類列出來了', btns.length >= 2, btns.length + ' 個');
    const empty = [];
    btns.forEach(b => {
      b.click();
      const panel = body.querySelector('.help-group.active');
      if (!panel || panel.dataset.helpGroup !== b.dataset.helpNav
          || panel.querySelectorAll('.help-sec').length === 0) {
        empty.push(b.textContent.trim());
      }
    });
    t.ok(sub + ':點每個分類都會切到對應的、有內容的那一塊',
         empty.length === 0, empty.join('、'));
  });

  /* 版本更新與意見回饋 */
  const stu = AppInfo.helpSections('student').map(x => x.items.join('')).join('');
  const tea = AppInfo.helpSections('teacher').map(x => x.items.join('')).join('');
  const teacherOnly = CHANGELOG.flatMap(v => v.items).filter(i => i.who === '老師').map(i => i.text);
  t.ok('版本更新:學生端看不到「老師」才有的那幾行', teacherOnly.every(x => !stu.includes(x)) && teacherOnly.every(x => tea.includes(x)));
  t.ok('版本更新:目前版本是最上面那一筆', CHANGELOG[0].version === APP_INFO.version && CHANGELOG[0].date === APP_INFO.date);
  const saved = APP_INFO.feedbackUrl;
  APP_INFO.feedbackUrl = '';
  const noBtn = !AppInfo.helpSections('student').some(x => x.items.join('').includes('<a '));
  APP_INFO.feedbackUrl = 'https://forms.gle/test';
  const withBtn = AppInfo.helpSections('student').some(x => x.items.join('').includes('href="https://forms.gle/test"'));
  APP_INFO.feedbackUrl = saved;
  t.ok('意見回饋:沒設定表單就沒有按鈕,設定了就有', noBtn && withBtn);
  t.ok('版本更新:每一版都列得出來,舊的收進「更早的版本」',
       CHANGELOG.every(v => tea.includes('v' + v.version)) && tea.includes('changelog-older'));
  const vers = CHANGELOG.map(v => v.version.split('.').map(Number));
  t.ok('版本更新:新的在上面、版本號一路往下',
       vers.every((v, i) => i === 0 || v[0] * 1e6 + v[1] * 1e3 + v[2] < vers[i - 1][0] * 1e6 + vers[i - 1][1] * 1e3 + vers[i - 1][2]));

  return t.out;
});

/* 寬螢幕(說明會並排兩欄):版本更新那一類不能被擠出畫面 */
for (const w of [1280, 1600, 1920]) {
  await page.setViewportSize({ width: w, height: 900 });
  const r = await page.evaluate(() => {
    navGoItem('help', 'help', 'helpTeacher');
    const body = document.getElementById('helpTeacherBody');
    body.querySelector('[data-help-nav="news"]').click();
    const secs = [...body.querySelectorAll('.help-group.active .help-sec')];
    const right = Math.max(...secs.map(s => s.getBoundingClientRect().right));
    return { right, vw: document.documentElement.clientWidth, n: secs.length,
             scroll: document.documentElement.scrollWidth };
  });
  const good = r.n === 2 && r.right <= r.vw + 1 && r.scroll <= r.vw + 1;
  lines.push(`${good ? '✓' : '✗'} ${w}px:版本更新、意見回饋兩段都在畫面裡` + (good ? '' : ' — ' + JSON.stringify(r)));
}

await close();
process.exit(report('使用說明分類', lines, errors) ? 0 : 1);
