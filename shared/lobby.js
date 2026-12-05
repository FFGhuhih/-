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
  const descriptions={
    poker:'檢視手牌與牌面組合，依牌型和對手比出勝負。',blackjack:'調整手牌點數，挑戰在不爆牌下接近 21 點。',
    baccarat:'選擇閒家或莊家，依牌面點數比較結果。',niuniu:'整理五張手牌，計算牛數並挑戰牌型。',
    guess:'觀察已發出的牌，判斷下一張牌的點數走向。',war:'輪流翻牌比較大小，累積勝場取得牌堆。',
    slap:'留意牌面條件，抓準時機完成快速反應。',bluff:'出牌並判斷對手說法，運用策略累積優勢。',
    shedding:'依照桌面規則出牌，想辦法率先打完手牌。',trick:'跟隨花色出牌，爭取贏下更多牌墩。',
    rummy:'整理手牌並組成牌組或連續牌，完成回合目標。',solitaire:'移動牌張與整理牌序，完成接龍關卡。',
    memory:'記住牌面位置，翻出配對並完成挑戰。',mahjong:'摸牌與整理牌型，依牌桌規則完成胡牌目標。',
    tcg:'打出卡牌、管理能量，逐回合和對手交鋒。',rps:'選擇出拳方式，觀察對手並爭取連勝。',
    stocks:'查看模擬價格變化，調整買賣並管理資金。',property:'購買地產、管理資產，規劃你的地產版圖。',
    dice:'擲出骰子並完成回合，累積分數與紀錄。'
  };
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function hashColor(text){let h=0;for(let i=0;i<text.length;i++)h=(h*31+text.charCodeAt(i))|0;return `hsl(${Math.abs(h)%360} 38% 68%)`;}
  function renderFilters(){filters.innerHTML=categories.map(c=>`<button class="filter-chip ${active===c?'active':''}" data-category="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('');}
  function render(){
    const q=search.value.trim().toLocaleLowerCase();
    const shown=catalog.filter(g=>(active==='全部'||g.category===active)&&(!q||g.title.toLocaleLowerCase().includes(q)));
    count.textContent=shown.length;
    grid.innerHTML=shown.length?shown.map(g=>`<a class="game-tile" href="${g.href}" style="--tile-accent:${g.accent||hashColor(g.title)}"><div class="tile-top"><span class="tile-mark">${marks[g.category]||'G'}</span><span class="tile-category">${escapeHtml(g.category)}</span></div><img class="tile-art" src="${g.art}?v=${encodeURIComponent(g.version||'0.5.03')}" alt="${escapeHtml(g.title)} 專屬遊戲插畫" loading="lazy" decoding="async"><h3>${escapeHtml(g.title)}</h3><p class="tile-description">${descriptions[g.engine]||'選擇遊戲並依照桌面提示，完成這場單機挑戰。'}</p><div class="tile-bottom"><span class="tile-open">開始遊戲 <span aria-hidden="true">→</span></span></div></a>`).join(''):'<div class="no-results">找不到符合的遊戲。換個名稱或分類再試試。</div>';
  }
  filters.addEventListener('click',event=>{const button=event.target.closest('[data-category]');if(!button)return;active=button.dataset.category;renderFilters();render();});
  search.addEventListener('input',render);
  renderFilters();render();
})();
