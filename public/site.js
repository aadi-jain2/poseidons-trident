const find = (selector) => document.querySelector(selector);
const bar = find('.bar');
const menu = find('#menu');
function setMenu(open) {
  bar.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!bar.classList.contains('open')));
bar.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && bar.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', e => {
  if (!bar.contains(e.target)) setMenu(false);
});
bar.addEventListener('focusout', e => {
  if (e.relatedTarget && !bar.contains(e.relatedTarget)) setMenu(false);
});
if (find('.hero')) {
  find('.lens').addEventListener('click', e => {
    const close = find('.hero').classList.toggle('zoom');
    e.currentTarget.setAttribute('aria-expanded', String(close));
    find('.far-title').hidden = close;
    find('.near-title').hidden = !close;
    find('#far').hidden = close;
    find('#near').hidden = !close;
    find('.zoom-text').textContent = close ? 'Back to surface' : 'Zoom to carrier';
    document.querySelectorAll('.scene picture').forEach((el,i) => el.setAttribute('aria-hidden', String(i !== Number(close))));
  });
  find('.about-image').onclick = () => find('#credit').showModal();
  find('#credit').addEventListener('click', e => { if(e.target === e.currentTarget) e.target.close(); });
  for(const btn of document.querySelectorAll('[data-mode]')){
    btn.addEventListener('click', () => {
      const mode=btn.dataset.mode;
      find('#drawing').dataset.trace=mode;
      document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      find('#removal').hidden=mode!=='oil';
      find('#recovery').hidden=mode!=='solid';
    });
  }
}
if (find('#search')) {
  const all=[...document.querySelectorAll('#papers li')];
  find('#search').addEventListener('input', e=>{
    const q=e.target.value.trim().toLowerCase();
    let n=0;
    for (const el of all) {
      el.hidden=!(el.textContent+' '+el.dataset.key).toLowerCase().includes(q);
      if(!el.hidden)n++;
    }
    find('#count').textContent=n?(n+' of '+all.length+' papers'):'No matches. Try a different material or author.';
  });
  window.addEventListener('hashchange',()=>{
    find('#search').value='';
    find('#search').dispatchEvent(new Event('input'));
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  });
}

// Keep links from the original project overview usable after the redesign.
if (find('.hero')) {
  const anchors = new Map(Object.entries({
    'main-content':'main', 'overview-heading':'main', 'why-heading':'problem',
    'experiment-heading':'evidence', 'rq-heading':'material', 'results-heading':'evidence',
    'novelty-heading':'material', 'limitations-heading':'evidence', 'contribution-heading':'material'
  }));
  function followBookmark() {
    const target = anchors.get(location.hash.slice(1));
    if (target) document.getElementById(target)?.scrollIntoView();
  }
  window.addEventListener('hashchange', followBookmark);
  followBookmark();
}
