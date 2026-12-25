(() => {
  const input=document.querySelector('#search');
  if (!input) return;
  const panel=document.querySelector('#results');
  const empty=document.querySelector('#no-results');
  const clean=text=>text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/generalized/g,'generalised').replace(/[^a-z0-9]+/g,' ').trim();
  const list=[...document.querySelectorAll('[data-week]')].map(row=>({
    row, weeks:row.dataset.week.split(' ').map(Number), text:clean(row.textContent+' '+row.dataset.text)
  }));
  function filter(){
    const q=clean(input.value);
    const w=q.match(/^(?:weeks?|wk|w)?\s*0?(\d{1,2})(?:\s+0?(\d{1,2}))?(?:\s|$)/);
    const rest=w?q.slice(w[0].length):q;
    const terms=rest.split(' ').filter(Boolean);
    let total=0;
    for(const item of list){
      const matchesWeek = x => item.weeks.includes(Number(x));
      const ok=(!w||matchesWeek(w[1])||matchesWeek(w[2])) && terms.every(term=>item.text.includes(term));
      item.row.hidden=!ok;
      if(ok) total++;
    }
    empty.hidden=total>0;
    panel.hidden=!q;
    panel.textContent=total===0?'No matching notes':total===1?'1 matching note':total+' matching notes';
  }
  input.closest('.search').hidden=false;
  input.addEventListener('input',filter);
  empty.querySelector('button').addEventListener('click',()=>{input.value='';filter();input.focus()});
  addEventListener('pageshow',filter);
})();
