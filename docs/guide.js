// Shapes a guide page (class "guide") from its plain Markdown, so the Markdown stays a copy of the source file:
// - everything before the first h2 becomes the intro, with a small "Setup guide" label above the title;
// - each h2 and what follows it becomes a section. "1. Title" becomes a step on a timeline with a number;
//   a heading without a number is an extra step ("+"), and troubleshooting is set apart below the steps;
//   "(optional)" becomes a badge;
// - a paragraph starting with "Important:" becomes a callout;
// - tables get a wrapper, so they scroll inside their border;
// - wide screens get an "On this page" list that follows the scroll.
// Runs before tabs.js.
(function () {
  var main = document.querySelector('.guide');
  if (!main) return;

  function isH2(node) {
    return node.nodeType === 1 && node.tagName === 'H2';
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  var content = el('div', 'content');
  while (main.firstChild) content.appendChild(main.firstChild);
  main.appendChild(content);

  var intro = el('header', 'intro');
  intro.appendChild(el('p', 'eyebrow', 'Setup guide'));
  while (content.firstChild && !isH2(content.firstChild)) intro.appendChild(content.firstChild);
  content.insertBefore(intro, content.firstChild);

  var toc = [];
  Array.prototype.forEach.call(content.querySelectorAll(':scope > h2'), function (h2) {
    var section = el('section', 'step');
    content.insertBefore(section, h2);
    section.appendChild(h2);
    while (section.nextSibling && !isH2(section.nextSibling)) section.appendChild(section.nextSibling);

    var text = h2.textContent.trim();
    var m = text.match(/^(\d+)\.\s*(.*)$/);
    if (m) text = m[2];
    var trouble = !m && /doesn.t work|troubleshoot/i.test(text);
    if (trouble) section.className = 'aside';
    var optional = /\s*\(optional\)\s*$/i.test(text);
    text = text.replace(/\s*\(optional\)\s*$/i, '');

    h2.textContent = '';
    if (!trouble) section.insertBefore(el('span', 'step-num', m ? m[1] : '+'), h2);
    h2.appendChild(document.createTextNode(text));
    if (optional) h2.appendChild(el('span', 'badge', 'Optional'));

    if (!h2.id) h2.id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    toc.push({ id: h2.id, text: text, h2: h2 });
  });

  Array.prototype.forEach.call(content.querySelectorAll('p'), function (p) {
    if (/^important\b/i.test(p.textContent.trim())) p.classList.add('callout');
  });

  Array.prototype.forEach.call(content.querySelectorAll('table'), function (table) {
    var wrap = el('div', 'table-wrap');
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });

  // "On this page", highlighting the section being read.
  if (toc.length < 2) return;
  var nav = el('nav', 'toc');
  nav.setAttribute('aria-label', 'On this page');
  nav.appendChild(el('p', 'toc-title', 'On this page'));
  var list = el('ul');
  var links = toc.map(function (t) {
    var li = el('li');
    var a = el('a', null, t.text);
    a.href = '#' + t.id;
    li.appendChild(a);
    list.appendChild(li);
    return a;
  });
  nav.appendChild(list);
  main.appendChild(nav);
  main.classList.add('has-toc');

  function update() {
    var current = 0;
    toc.forEach(function (t, i) {
      if (t.h2.getBoundingClientRect().top < 120) current = i;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = toc.length - 1;
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
