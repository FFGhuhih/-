(function(){
  const catalog=window.GAME_CATALOG||[];
  const categories=['全部','撲克牌類','麻將類','卡牌收集類','其他類'];
  const requestedCategory=new URLSearchParams(location.search).get('category');
  let active=['撲克牌類','麻將類','卡牌收集類','其他類'].includes(requestedCategory)?requestedCategory:'全部';
  const filters=document.getElementById('category-filters');
  const grid=document.getElementById('game-catalog');
  const search=document.getElementById('game-search');
  const count=document.getElementById('visible-count');
  const marks={'撲克牌類':'P','麻將類':'M','卡牌收集類':'C','其他類':'A'};
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function hashColor(text){let h=0;for(let i=0;i<text.length;i++)h=(h*31+text.charCodeAt(i))|0;return `hsl(${Math.abs(h)%360} 38% 68%)`;}
  function renderFilters(){filters.innerHTML=categories.map(c=>`<button class="filter-chip ${active===c?'active':''}" data-category="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('');}
  function render(){
    const q=search.value.trim().toLocaleLowerCase();
    const shown=catalog.filter(g=>(active==='全部'||g.category===active)&&(!q||g.title.toLocaleLowerCase().includes(q)));
    count.textContent=shown.length;
    grid.innerHTML=shown.length?shown.map(g=>`<a class="game-tile" href="${g.href}" style="--tile-accent:${g.accent||hashColor(g.title)}"><div class="tile-top"><span class="tile-mark">${marks[g.category]||'G'}</span><span class="tile-category">${escapeHtml(g.category)}</span></div><img class="tile-art" src="${g.art}" alt="" loading="lazy"><h3>${escapeHtml(g.title)}</h3><div class="tile-bottom"><span class="tile-open">開啟遊戲 <span aria-hidden="true">→</span></span></div></a>`).join(''):'<div class="no-results">找不到符合的遊戲。換個名稱或分類再試試。</div>';
  }
  filters.addEventListener('click',event=>{const button=event.target.closest('[data-category]');if(!button)return;active=button.dataset.category;renderFilters();render();});
  search.addEventListener('input',render);
  renderFilters();render();
})();
