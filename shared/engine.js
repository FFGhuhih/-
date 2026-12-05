(() => {
  const cfg=window.GAME_CONFIG;
  const $=id=>document.getElementById(id);
  const suits=[{name:'黑桃',mark:'♠',red:false},{name:'紅心',mark:'♥',red:true},{name:'梅花',mark:'♣',red:false},{name:'方塊',mark:'♦',red:true}];
  const rankLabel=r=>({14:'A',13:'K',12:'Q',11:'J'}[r]||String(r));
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const deck=()=>{const d=[];for(let s=0;s<4;s++)for(let r=2;r<=14;r++)d.push({r,s});return shuffle(d);};
  const draw=(d,n=1)=>Array.from({length:n},()=>d.pop()).filter(Boolean);
  const cardView=(c,o={})=>{if(o.back)return `<div class="playing-card back ${o.small?'compact':''}"><span class="rank">AT</span><span class="card-back-mark">A</span><span class="rank corner-bottom">AT</span></div>`;const suit=suits[c.s];return `<button class="playing-card ${suit.red?'red':''} ${o.small?'compact':''}" ${o.index===undefined?'':'data-card-index="'+o.index+'"'} aria-label="${suit.name}${rankLabel(c.r)}"><span class="rank">${rankLabel(c.r)}</span><span class="suit">${suit.mark}</span><span class="rank corner-bottom">${rankLabel(c.r)}</span></button>`;};
  const cardRow=(title,cards,o={})=>`<div class="zone"><div class="zone-title">${title}</div><div class="card-row">${(cards||[]).map((c,i)=>cardView(c,{...o,index:o.select?i:undefined})).join('')}</div></div>`;
  const zone=(title,body)=>`<div class="zone"><div class="zone-title">${title}</div>${body}</div>`;
  const button=(action,label,kind='')=>`<button class="action-button ${kind}" data-action="${action}">${label}</button>`;
  const stat=(label,value)=>`<div class="table-stat"><span>${label}</span><strong>${value}</strong></div>`;
  const A={cfg,$,suits,rankLabel,shuffle,deck,draw,cardView,cardRow,zone,button,stat,state:null,engine:null,
    setStatus(text,round='進行中'){ $('game-status').textContent=text;$('round-label').textContent=round;if(window.GameChrome)window.GameChrome.onGameStatus(cfg.title,text,round); },
    setArena(html){ $('game-arena').innerHTML=html; },
    setControls(html){ $('game-controls').innerHTML=html; },
    setTitle(text){ $('table-title').textContent=text; },
    register(engine){this.engine=engine;$('rule-copy').textContent=engine.rules||'依照畫面提示進行單機練習。';this.setTitle(cfg.title);engine.init();}
  };
  window.Arcade=A;
  $('game-controls').addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(b&&A.engine&&A.engine.action)A.engine.action(b.dataset.action,b);});
  $('game-arena').addEventListener('click',e=>{if(A.engine&&A.engine.click)A.engine.click(e);});
  const files={poker:'poker.js',blackjack:'blackjack.js',baccarat:'tables.js',niuniu:'tables.js',guess:'tables.js',war:'tables.js',slap:'tables.js',bluff:'tables.js',shedding:'shedding.js',trick:'trick.js',rummy:'rummy.js',solitaire:'solitaire.js',memory:'memory.js',mahjong:'mahjong.js',tcg:'tcg.js',rps:'other.js',stocks:'other.js',property:'other.js',dice:'other.js'};
  const script=document.createElement('script');script.src='shared/engines/'+(files[cfg.engine]||'tables.js')+'?v='+encodeURIComponent(cfg.version||'');script.onload=()=>{};script.onerror=()=>{A.setStatus('遊戲模組載入失敗，請確認 GitHub Pages 同時發布 shared 資料夾。','載入錯誤');};document.body.appendChild(script);
})();
