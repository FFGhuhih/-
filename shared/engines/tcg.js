(() => {
  const A=window.Arcade,{button,stat,setStatus,setArena,setControls}=A;
  const lineages=['熾焰','霜潮','蒼藤','星塵'];
  const roles=['守門者','巡遊者','引路人','咒術師','先鋒','觀星者','盾衛','行者','編年者','工匠','信使','裁決者','哨兵'];
  const symbols=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII'];
  const hues=['#f5a45e','#62c9d2','#83ce9a','#b39aff'];
  const sigils=[
    '<path d="M120 23c-17 24-28 40-28 58a28 28 0 0 0 56 0c0-18-11-34-28-58Z" fill="url(#flare)"/><path d="M120 56c-8 13-13 21-13 31a13 13 0 0 0 26 0c0-10-5-18-13-31Z" fill="#fff" fill-opacity=".82"/>',
    '<path d="M78 72c23-35 61-46 91-27-22 2-35 12-43 29 18-11 39-10 55 3-24 2-40 12-49 31-24 2-44-11-54-36Z" fill="url(#flare)"/><path d="M83 100c26 8 50 10 76 3" fill="none" stroke="#fff" stroke-opacity=".72" stroke-width="4" stroke-linecap="round"/>',
    '<path d="m120 32 52 78-52 28-52-28Z" fill="url(#flare)"/><path d="m120 49 30 58-30 16-30-16Z" fill="none" stroke="#fff" stroke-opacity=".78" stroke-width="4"/><circle cx="120" cy="101" r="9" fill="#fff"/>',
    '<circle cx="120" cy="89" r="43" fill="none" stroke="url(#flare)" stroke-width="10"/><circle cx="120" cy="89" r="23" fill="url(#flare)"/><path d="m120 24 8 28 28-8-17 24 24 17-30-1-13 28-8-29-30 1 24-17-17-24 28 8Z" fill="#fff" fill-opacity=".78"/>'
  ];
  let serial=0,s={};
  function unit(){
    const r=2+Math.floor(Math.random()*13),su=Math.floor(Math.random()*4),id=++serial;
    return {id,r,su,cost:1+r%5,atk:1+r%7,hp:2+(r+su)%7,name:lineages[su]+roles[(r*3+su+id)%roles.length]};
  }
  function art(c){
    const hue=hues[c.su], turn=(c.id*29)%360, off=(c.r*11)%58, badge=symbols[(c.r-2)%symbols.length], motif=sigils[c.su].replaceAll('url(#flare)',`url(#flare${c.id})`);
    const stars=Array.from({length:5},(_,i)=>{const x=22+((c.id*31+i*43)%196),y=18+((c.r*17+i*21)%92),r=1.5+((c.id+i)%3);return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".48"/>`;}).join('');
    return `<svg class="tcg-art" viewBox="0 0 240 142" role="img" aria-label="${c.name}的專屬插畫"><defs><linearGradient id="flare${c.id}" x1="0" y1="1" x2="1" y2="0"><stop stop-color="${hue}"/><stop offset="1" stop-color="${A.cfg.accent||'#82d6cb'}"/></linearGradient><radialGradient id="glow${c.id}"><stop stop-color="${hue}" stop-opacity=".5"/><stop offset="1" stop-color="${hue}" stop-opacity="0"/></radialGradient></defs><rect width="240" height="142" rx="12" fill="#0c1724"/><rect x="5" y="5" width="230" height="132" rx="9" fill="url(#glow${c.id})"/><path d="M${28+off} 123Q120 ${35+(c.id%32)} ${212-off} 122" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="2"/>${stars}<g transform="rotate(${turn} 120 82)">${motif}</g><circle cx="120" cy="82" r="${35+(c.r%3)*6}" fill="none" stroke="#fff" stroke-opacity=".17" stroke-width="1.5" stroke-dasharray="${3+c.su} ${5+c.id%4}"/><text x="14" y="25" fill="#fff" fill-opacity=".83" font-family="sans-serif" font-size="11" font-weight="700">${A.cfg.title.slice(0,9)}</text><text x="224" y="127" text-anchor="end" fill="#fff" fill-opacity=".72" font-family="serif" font-size="16">${badge}</text></svg>`;
  }
  function card(c,i){return `<button class="unit-card" data-unit-index="${i}" aria-label="打出${c.name}，費用${c.cost}，攻擊${c.atk}，生命${c.hp}"><span class="unit-cost">${c.cost}</span><span class="tcg-art-wrap">${art(c)}</span><strong class="tcg-card-name">${c.name}</strong><span class="tcg-stats"><span>攻擊 <b>${c.atk}</b></span><span>生命 <b>${c.hp}</b></span></span></button>`;}
  function start(){s={hp:20,enemyHp:20,energy:1,max:1,turn:1,hand:Array.from({length:4},unit),enemyHand:3,done:false,log:'選擇一張卡牌，支付費用並向對手施加傷害。'};render();}
  function render(){
    A.state=s;
    setArena(`<div class="opponent-row"><div class="opponent-card"><strong>對手生命</strong>${s.enemyHp} HP</div><div class="opponent-card"><strong>你的生命</strong>${s.hp} HP</div></div><div class="table-stat-row">${stat('能量',`${s.energy} / ${s.max}`)}${stat('回合',s.turn)}${stat('對手手牌',s.enemyHand)}</div><div class="game-status">${s.log}</div>${A.zone('你的手牌',`<div class="unit-row">${s.hand.map(card).join('')}</div>`)}${s.done?`<div class="game-status">${s.enemyHp<=0?'你贏得本局。':'本局結束。'}</div>`:''}`);
    setStatus(s.done?'對局結束。':'出牌後可結束回合。',`第 ${s.turn} 回合`);
    setControls(s.done?button('start','重新開始','primary'):`${button('end','結束回合','primary')}${button('reset','重置對局')}`);
  }
  function play(i){if(s.done)return;const c=s.hand[i];if(!c||c.cost>s.energy){setStatus('能量不足，請選擇費用較低的卡牌。',`第 ${s.turn} 回合`);return;}s.energy-=c.cost;s.enemyHp=Math.max(0,s.enemyHp-c.atk);s.hand.splice(i,1);s.log=`${c.name}造成 ${c.atk} 點傷害。`;if(!s.enemyHp)s.done=true;render();}
  function end(){if(s.done)return;s.turn++;s.max=Math.min(10,s.max+1);s.energy=s.max;s.enemyHand++;const dmg=1+Math.floor(Math.random()*5);s.hp=Math.max(0,s.hp-dmg);s.hand.push(unit());s.log=`對手造成 ${dmg} 點傷害；你抽到一張新牌。`;if(!s.hp)s.done=true;render();}
  A.register({rules:'選擇手牌支付能量，造成對手生命傷害；結束回合後能量上限增加並抽一張牌。卡牌的名稱、數值與向量插畫會在每局生成。',init(){A.setArena(`<div class="empty-table"><span class="empty-mark">TCG</span><strong>${A.cfg.title}</strong><small>開始牌局以查看專屬牌框與卡面插畫。</small></div>`);setStatus('準備開始牌局。','尚未開始');setControls(button('start','開始對戰','primary'));},action(a){if(a==='start'||a==='reset')start();else if(a==='end')end();},click(e){const b=e.target.closest('[data-unit-index]');if(b)play(Number(b.dataset.unitIndex));}});
})();
