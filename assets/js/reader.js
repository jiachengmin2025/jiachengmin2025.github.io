// A full document is already typeset. Change only the scale of the page images.
const documentPages = document.querySelector('.sheets');
if (documentPages) {
  const tools = document.querySelector('.sheet-tools');
  const sheets = [...documentPages.querySelectorAll('.sheet')];
  const current = tools.querySelector('select');
  const less = tools.querySelector('[data-zoom="out"]');
  const more = tools.querySelector('[data-zoom="in"]');
  const fit = tools.querySelector('[data-zoom="fit"]');
  let scale = 100;
  function updatePage() {
    const y = tools.getBoundingClientRect().bottom + window.innerHeight * 0.25;
    const i = sheets.findIndex(el => el.getBoundingClientRect().bottom >= y);
    if (document.activeElement !== current) current.selectedIndex = i < 0 ? sheets.length - 1 : i;
  }
  function zoom(next) {
    const y = innerHeight / 2;
    const active = sheets.find(el => el.getBoundingClientRect().bottom >= y) || sheets.at(-1);
    const before = active.getBoundingClientRect();
    const offset = (y - before.top) / before.height;
    const center = (documentPages.scrollLeft + documentPages.clientWidth / 2) / documentPages.scrollWidth;
    scale = Math.max(75, Math.min(350, next));
    documentPages.style.setProperty('--zoom', scale + '%');
    const after = active.getBoundingClientRect();
    documentPages.scrollLeft = center * documentPages.scrollWidth - documentPages.clientWidth / 2;
    if (offset >= 0 && offset <= 1) window.scrollBy(0, after.top + offset * after.height - y);
    less.disabled = scale === 75;
    more.disabled = scale === 350;
    fit.textContent = scale === 100 ? 'Fit width' : scale + '%';
  }
  less.addEventListener('click', () => zoom(scale - 25));
  more.addEventListener('click', () => zoom(scale + 25));
  fit.addEventListener('click', () => zoom(100));
  current.addEventListener('change', () => {
    sheets[current.selectedIndex].scrollIntoView({block: 'start'});
    current.blur();
  });
  tools.hidden = false;
  window.addEventListener('scroll', updatePage, {passive:true});
  window.addEventListener('resize', updatePage);
  updatePage();
} else {
  // Keep the previous snapshot readable while rolling out the new format.
  const {default: katex} = await import('./lib/katex.js');
  const article = document.querySelector('.maths');
  const contents = document.querySelector('.contents');
  const navigation = contents.querySelector('nav');
  const headings = [...article.querySelectorAll('h2,h3')];

  // Create the table of contents from the note, so each heading is edited only once.
  for (const [i, heading] of headings.entries()) {
    if (!heading.id) heading.id = 'section-' + (i + 1);
    const link = document.createElement('a');
    link.className = 'link-' + heading.localName;
    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent.replace(/\$([^$]+)\$/g, (_, tex) => {
      const symbols = { '\\rho': 'ρ', '\\tau': 'τ', 'r_s': 'rₛ', '\\sigma^2': 'σ²', 'R^2': 'R²' };
      return symbols[tex] || tex;
    });
    navigation.append(link);
  }
  if (!headings.length) contents.hidden = true;

  // Use Unicode glyphs when a browser ignores the double-struck variant.
  const bbKeys = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const bbGlyphs = [...'𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡'];

  // Code spans keep LaTeX symbols intact during Markdown processing. Other code, including R, stays unchanged.
  for (const code of article.querySelectorAll('code')) {
    const token = code.textContent.trim();
    const block = token.startsWith('$$') && token.endsWith('$$');
    if (!token.startsWith('$') || !token.endsWith('$') || token.length < 3) continue;
    const tex = block ? token.slice(2, -2) : token.slice(1, -1);
    const output = document.createElement('span');
    try {
      katex.render(tex, output, {
        output: 'mathml', displayMode: block, strict: 'ignore', trust: false,
        macros: { '\\bm': '\\boldsymbol', '\\mbox': '\\text' }
      });
      for (const symbol of output.querySelectorAll('mi[mathvariant="double-struck"], mn[mathvariant="double-struck"]')) {
        if (!/^[A-Za-z0-9]+$/.test(symbol.textContent)) continue;
        symbol.textContent = Array.from(symbol.textContent, c => bbGlyphs[bbKeys.indexOf(c)]).join('');
        symbol.setAttribute('mathvariant', 'normal');
      }
      // KaTeX uses the divides sign (U+2223) for \left| and \right|. Use a stretchable bar for fences only.
      for (const fence of output.querySelectorAll('mo[fence="true"]:not([stretchy="false"])')) {
        if (fence.textContent !== '∣') continue;
        fence.textContent = '|';
        fence.setAttribute('stretchy', 'true');
        fence.setAttribute('symmetric', 'true');
      }
      if (block) output.className = 'equation';
      else {
        const length = output.querySelector('math semantics').firstElementChild.textContent.length;
        if (length >= 16 || output.querySelector('mtable')) output.className = 'inline-equation';
      }
      code.replaceWith(output);
    } catch {
      code.classList.add('render-error');
      code.title = 'Check the LaTeX in this expression';
    }
  }
  for (const table of article.querySelectorAll('table')) {
    const frame = document.createElement('div');
    frame.className = 'table-scroll';
    table.replaceWith(frame);
    frame.append(table);
  }

  const small = matchMedia('(max-width: 850px)');
  function adapt() { contents.open = !small.matches; }
  adapt();
  small.addEventListener('change', adapt);
  contents.addEventListener('click', event => {
    if (small.matches && event.target.closest('a')) contents.open = false;
  });
  const links = [...navigation.querySelectorAll('a')];
  let current = -1;
  function mark() {
    if (!links.length) return;
    const active = headings.reduce((last, heading, i) => heading.getBoundingClientRect().top < 120 ? i : last, 0);
    if (active === current) return;
    current = active;
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const box = contents.getBoundingClientRect();
    const bounds = links[current].getBoundingClientRect();
    if (!small.matches && contents.open && (bounds.bottom > box.bottom || bounds.top < box.top)) {
      contents.scrollTop += bounds.top - box.top - 64;
    }
  }
  // A wide accent must span the whole base, unlike a single-letter hat.
  // Prefer the font's native horizontal variants. Some browsers draw the
  // same small caret for both forms even with stretchy="true".
  function fitWideHats() {
    for (const hat of article.querySelectorAll('mover[accent="true"] > mo[stretchy="true"]:last-child')) {
      if (hat.textContent !== '^') continue;
      const base = hat.parentElement.firstElementChild;
      const width = base.getBoundingClientRect().width;
      const natural = hat.getBoundingClientRect().width;
      if (!natural || width <= natural * 1.2) continue;
      // U+0302 is the combining circumflex used by OpenType math fonts.
      hat.textContent = '\u0302';
      const stretched = hat.getBoundingClientRect().width;
      if (stretched >= width * 0.84 && stretched <= width * 1.22) continue;
      hat.textContent = '^';
      const scale = width / natural;
      hat.style.transformOrigin = 'center bottom';
      hat.style.transform = 'translateY(-0.04em) scale(' + scale + ', ' + Math.min(1.65, Math.sqrt(scale)) + ')';
    }
  }
  function checkWidth() {
    for (const el of article.querySelectorAll('.equation,.inline-equation,.table-scroll')) {
      if (el.scrollWidth > el.clientWidth + 1) el.tabIndex = 0;
      else el.removeAttribute('tabindex');
    }
  }
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', checkWidth);
  document.fonts.ready.then(() => {
    fitWideHats();
    mark();
    checkWidth();
    if (location.hash) {
      const id = location.hash.slice(1);
      const target = document.getElementById(id);
      if (target && article.contains(target)) target.scrollIntoView();
    }
  });
}
