(() => {
  const cfg=window.GAME_CONFIG||{};
  const $=id=>document.getElementById(id);
  const KEYS={theme:'arcade-theme',profile:'arcade-player-name',favorites:'arcade-favorites',notes:'arcade-notifications',welcomed:'arcade-welcomed'};
  const read=(key,fallback)=>{try{const v=localStorage.getItem(key);return v===null?fallback:JSON.parse(v);}catch{return fallback;}};
  const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));}catch{}}
  let tutorialIndex=0,lastTerminal='';
  const tutorial=[
    ['側欄與功能解鎖','側欄包含排位、地產、星門召喚、卡庫、收藏、外觀、王者之路、任務、成就與商城。部分功能會隨玩家等級開放。'],
    ['牌桌與收藏','牌桌上的按鈕、手牌和回合狀態依遊戲更新。召喚取得收藏卡，重複卡可在 Lv.2 後融合。'],
    ['進度、獎勵與通知','完成遊戲可獲得經驗與晶石；排位、每日任務、成就和地產投資也會累積獎勵。通知會留在通知中心直到標記已讀。'],
    ['白天與黑夜','從側欄切換日間或夜間外觀。偏好、玩家資料、收藏和進度都會跨遊戲頁保存。']
  ];
  function profileName(){return localStorage.getItem(KEYS.profile)||'星際指揮官';}
  function notes(){const n=read(KEYS.notes,[]);return Array.isArray(n)?n:[];}
  function renderNotifications(){
    const list=$('notification-list'),badge=$('notification-count');if(!list||!badge)return;
    const all=notes(),unread=all.filter(x=>!x.read).length;
    badge.textContent=unread>99?'99+':String(unread);badge.classList.toggle('hidden',unread===0);
    list.replaceChildren();
    if(!all.length){const empty=document.createElement('div');empty.className='notification-empty';empty.textContent='目前沒有通知';list.append(empty);return;}
    all.slice(0,30).forEach(item=>{const entry=document.createElement('article');entry.className='notification-entry'+(item.read?' read':'');const heading=document.createElement('div');heading.className='notification-entry-title';heading.textContent=item.title;const msg=document.createElement('p');msg.className='notification-entry-message';msg.textContent=item.message;const time=document.createElement('time');time.className='notification-entry-time';time.textContent=new Date(item.at).toLocaleString('zh-TW',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});entry.append(heading,msg,time);list.append(entry);});
  }
  function toast(title,message){
    const stack=$('game-toast-stack');if(!stack)return;
    const el=document.createElement('div');el.className='game-toast';
    const h=document.createElement('div');h.className='game-toast-title';h.textContent=title;
    const p=document.createElement('div');p.className='game-toast-message';p.textContent=message;
    el.append(h,p);stack.append(el);requestAnimationFrame(()=>el.classList.add('show'));
    setTimeout(()=>{el.classList.add('leaving');setTimeout(()=>el.remove(),300);},4600);
  }
  function notify(title,message,type='info',showToast=true){
    const all=notes();all.unshift({title:String(title),message:String(message),type,at:Date.now(),read:false});write(KEYS.notes,all.slice(0,30));renderNotifications();if(showToast)toast(title,message);
  }
  function syncTheme(){
    const dark=document.documentElement.classList.contains('dark');
    const label=$('theme-action-label'),button=$('theme-toggle');
    if(label)label.textContent=dark?'白天模式':'黑夜模式';
    if(button){button.setAttribute('aria-label',dark?'切換白天模式':'切換黑夜模式');button.title=dark?'切換至白天模式':'切換至黑夜模式';}
  }
  function toggleTheme(){
    const dark=!document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark',dark);
    try{localStorage.setItem(KEYS.theme,dark?'dark':'light');}catch{}
    syncTheme();
  }
  function syncProfile(){const name=profileName(),el=$('hdr-user-name');if(el)el.textContent=name;}
  function favorites(){const list=read(KEYS.favorites,[]);return Array.isArray(list)?list:[];}
  function syncFavorite(){const active=favorites().includes(cfg.title),button=$('favorite-toggle'),label=$('favorite-label');if(button){button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));}if(label)label.textContent=active?'已加入收藏':'收藏此遊戲';}
  function toggleFavorite(){const set=new Set(favorites());if(set.has(cfg.title)){set.delete(cfg.title);notify('已從收藏移除',cfg.title+' 已從本機收藏清單移除。','info',false);}else{set.add(cfg.title);notify('已加入收藏',cfg.title+' 已加入本機收藏清單。','success');}write(KEYS.favorites,[...set]);syncFavorite();}
  function openProfile(){const input=$('profile-name');if(input)input.value=profileName();$('profile-modal')?.classList.remove('hidden');}
  function saveProfile(){const value=($('profile-name')?.value||'').trim().slice(0,18)||'星際指揮官';try{localStorage.setItem(KEYS.profile,value);}catch{}syncProfile();closeModal('profile-modal');notify('玩家資料已儲存','顯示名稱已更新為「'+value+'」。','success');}
  function openTutorial(){tutorialIndex=0;renderTutorial();$('tutorial-modal')?.classList.remove('hidden');}
  function renderTutorial(){const [title,copy]=tutorial[tutorialIndex];const step=$('tutorial-step'),heading=$('tutorial-title'),body=$('tutorial-copy'),prev=$('tutorial-prev'),next=$('tutorial-next');if(step)step.textContent=`桌面導覽 · ${tutorialIndex+1} / ${tutorial.length}`;if(heading)heading.textContent=title;if(body)body.textContent=copy;if(prev)prev.disabled=tutorialIndex===0;if(next)next.textContent=tutorialIndex===tutorial.length-1?'完成':'下一步';}
  function tutorialStep(delta){tutorialIndex=Math.max(0,Math.min(tutorial.length-1,tutorialIndex+delta));if(tutorialIndex===tutorial.length-1&&delta>0){closeModal('tutorial-modal');return;}renderTutorial();}
  function closeModal(id){$(id)?.classList.add('hidden');}
  function toggleNotifications(){const panel=$('notification-panel'),trigger=$('notification-trigger');if(!panel||!trigger)return;const opening=panel.classList.contains('hidden');panel.classList.toggle('hidden',!opening);trigger.setAttribute('aria-expanded',String(opening));}
  function markNotificationsRead(){const all=notes().map(x=>({...x,read:true}));write(KEYS.notes,all);renderNotifications();}
  function onGameStatus(game,text,round){
    const combined=String(text)+' '+String(round);
    if(!/獲勝|勝利|贏得|已結束|對局結束|本局結束|完成|失敗|錯誤|平手|結算/.test(combined)){lastTerminal='';return;}
    const key=game+'|'+combined;if(key===lastTerminal)return;lastTerminal=key;
    notify('牌局通知 · '+game,combined.trim(),'result');
  }
  window.GameChrome={toggleTheme,toggleFavorite,openProfile,saveProfile,openTutorial,tutorialStep,closeModal,toggleNotifications,markNotificationsRead,notify,onGameStatus};
  try{const saved=localStorage.getItem(KEYS.theme);if(saved==='light')document.documentElement.classList.remove('dark');else document.documentElement.classList.add('dark');}catch{}
  syncTheme();syncProfile();syncFavorite();renderNotifications();
  if(cfg.title){const seen=read(KEYS.welcomed,[]);if(!seen.includes(cfg.title)){notify('牌桌已就緒',cfg.title+' 已載入。操作提示和玩法說明都在牌桌旁。','info',false);write(KEYS.welcomed,[...seen,cfg.title]);}}
  document.addEventListener('click',event=>{
    if(!event.target.closest('.notification-center')){const panel=$('notification-panel'),trigger=$('notification-trigger');panel?.classList.add('hidden');trigger?.setAttribute('aria-expanded','false');}
    const backdrop=event.target.closest('.modal-backdrop');if(backdrop&&event.target===backdrop)backdrop.classList.add('hidden');
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeModal('tutorial-modal');closeModal('profile-modal');$('notification-panel')?.classList.add('hidden');$('notification-trigger')?.setAttribute('aria-expanded','false');}});
})();
