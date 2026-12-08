(() => {
  const supported = ['fr','en','es'];
  const key = 'inntime.language';
  const current = document.documentElement.lang.slice(0,2);
  const select = document.querySelector('[data-language-select]');
  if (!select) return;
  const routes = JSON.parse(select.dataset.routes);
  const valid = value => supported.includes(value) && Object.hasOwn(routes,value);
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  const browser = (navigator.languages || [navigator.language]).map(x => x.toLowerCase().split('-')[0]).find(valid);
  const desired = valid(saved) ? saved : browser || 'fr';
  select.value = current;
  select.addEventListener('change', () => {
    if (!valid(select.value)) return;
    try { localStorage.setItem(key,select.value); } catch {}
    location.assign(routes[select.value]);
  });
  const alreadyVisited = sessionStorageSafe();
  if (valid(desired) && desired !== current && !alreadyVisited) location.replace(routes[desired]);
  function sessionStorageSafe() {
    try { if (sessionStorage.getItem('inntime.language.initial')) return true; sessionStorage.setItem('inntime.language.initial','1'); return false; } catch { return true; }
  }
})();
