(()=>{const q=document.getElementById('q'),secs=[...document.querySelectorAll('[data-cat]')],none=document.getElementById('none');
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
q.addEventListener('input',()=>{const t=norm(q.value.trim());let shown=0;
secs.forEach(sec=>{let n=0;sec.querySelectorAll('.item').forEach(it=>{const ok=!t||norm(it.textContent).includes(t);it.hidden=!ok;if(ok)n++});sec.hidden=n===0;shown+=n});
none.hidden=shown>0});})();
