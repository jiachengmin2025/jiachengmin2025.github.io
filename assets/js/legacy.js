// Keep bookmarks to the first, single-page version working.
function openBookmark() {
  const hash = location.hash.slice(1);
  const pages = {research: '/research/', teaching: '/teaching/', weekly: '/teaching/actl30004/#weekly'};
  const note = /^weeks?-(\d{2}(?:-\d{2})?)(?:--(.+))?$/.exec(hash);
  if (note) {
    location.replace('/teaching/actl30004/week-' + note[1] + '/' + (note[2] ? '#' + note[2] : ''));
  } else if (Object.hasOwn(pages, hash)) {
    location.replace(pages[hash]);
  }
}
window.addEventListener('hashchange', openBookmark);
openBookmark();
