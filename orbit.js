(() => {
  'use strict';
  const stage=document.querySelector('.orbit-stage');
  if(!stage)return;
  const cards=[...stage.querySelectorAll('.orbit-card')];
  if(cards.length<2)return;
  const wrapper=document.querySelector('.orbit-wrapper');
  const list=document.querySelector('#list-view');
  const viewSwitch=document.querySelector('.view-switch');
  const viewButtons=[...document.querySelectorAll('.view-button')];
  const selected=document.querySelector('.orbit-selected');
  const title=selected.querySelector('.project-name');
  const category=selected.querySelector('.orbit-category');
  const number=selected.querySelector('.project-number');
  const prev=document.querySelector('.orbit-prev');
  const next=document.querySelector('.orbit-next');
  const play=document.querySelector('.orbit-play');
  const announcement=document.querySelector('.orbit-announcement');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const en=document.documentElement.lang==='en';
  const phrase=(es,eng)=>en?eng:es;
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  const n=cards.length,TAU=Math.PI*2,step=TAU/n;
  const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  const mod=(v,m)=>((v%m)+m)%m;
  const frontIndex=(angle)=>mod(Math.round(-angle/step),n);
  const approxAngleFor=(i,near)=>-i*step+Math.round((near+i*step)/TAU)*TAU;
  let current=0,target=0,active=-1,tile=200,radiusX=200,radiusY=100;
  let frame=0,lastTime=0,lastRenderedAngle=NaN,visible=false,gallery=true;
  let paused=reduce.matches,focusInside=false,holdUntil=0;
  let dragging=false,down=false,pointerId=null,startX=0,startY=0,startAngle=0;
  let blockClickUntil=0,wheelTimer=0;
  stage.classList.add('orbit-ready');
  function layout(){
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return false;
    // Scale the gallery to available space, allowing the back row to peek out.
    tile=Math.min(w*.33+65,478,h*.68,w*.515);
    radiusX=Math.min(w*.325,tile*1.04,w/2-tile*.46-5);
    radiusY=Math.min(h*.195,tile*.275);
    stage.style.setProperty('--tile-size',tile+'px');
    stage.style.setProperty('--orbit-width',(radiusX*2)+'px');
    stage.style.setProperty('--orbit-height',(radiusY*2)+'px');
    lastRenderedAngle=NaN;
    return true;
  }
  function showActive(idx){
    if(active===idx)return;
    active=idx;
    const c=cards[idx];
    number.textContent=c.dataset.number;
    title.textContent=c.dataset.name;
    category.textContent=c.dataset.category;
    selected.href=c.href;
    selected.setAttribute('aria-label',phrase('Ver proyecto ','View project ')+c.dataset.number+' '+c.dataset.name);
    cards.forEach((card,i)=>card.setAttribute('aria-current',i===idx?'true':'false'));
  }
  function render(){
    if(!Number.isFinite(current))current=target=0;
    if(Math.abs(current-lastRenderedAngle)<.00015)return;
    cards.forEach((c,i)=>{
      const theta=current+i*step;
      const sine=Math.sin(theta),cosine=Math.cos(theta);
      const depth=(cosine+1)/2;
      const x=sine*radiusX;
      const y=cosine*radiusY-tile*.085;
      const scale=.61+.39*depth;
      const roll=-sine*1.6;
      const yaw=-sine*3;
      c.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) translate(-50%,-50%) scale('+scale.toFixed(4)+') rotate('+roll.toFixed(2)+'deg) rotateY('+yaw.toFixed(2)+'deg)';
      c.style.zIndex=String(2+Math.round(depth*100));
      c.style.opacity=String(.95+.05*depth);
    });
    lastRenderedAngle=current;
    showActive(frontIndex(current));
  }
  function canAuto(now){
    return gallery&&visible&&!paused&&!reduce.matches&&!focusInside&&!down&&!document.hidden&&now>=holdUntil;
  }
  function autoPending(){
    return gallery&&visible&&!paused&&!reduce.matches&&!focusInside&&!down&&!document.hidden;
  }
  function animate(now){
    frame=0;
    if(!gallery||!visible){lastTime=0;return;}
    const dt=lastTime?clamp(now-lastTime,0,50):16;
    lastTime=now;
    if(canAuto(now)){
      // Ease into a continuous orbit rather than jumping from cover to cover.
      const speed=clamp((now-holdUntil)/650,0,1);
      target-=dt*.000275*speed;
    }
    if(Math.abs(target)>TAU*20){const k=Math.round(target/TAU)*TAU;target-=k;current-=k;}
    const diff=target-current;
    if(reduce.matches||Math.abs(diff)<.0008)current=target;
    else current+=diff*(1-Math.exp(-dt/115));
    render();
    if(autoPending()||Math.abs(target-current)>.0008){frame=requestAnimationFrame(animate);}
    else lastTime=0;
  }
  function schedule(){
    if(!gallery)return;
    if(!visible){current=target;render();return;}
    if(!frame)frame=requestAnimationFrame(animate);
  }
  function snap(){
    target=Math.round(target/step)*step;
    holdUntil=performance.now()+1350;
    if(reduce.matches){current=target;render();}
    schedule();
  }
  function announce(idx){announcement.textContent=cards[idx].dataset.name+phrase(', proyecto ',', project ')+(idx+1)+phrase(' de ',' of ')+n;}
  function navigate(delta){
    clearTimeout(wheelTimer);wheelTimer=0;
    const from=Math.round(target/step)*step;
    target=from-delta*step;
    holdUntil=performance.now()+2300;
    if(reduce.matches){current=target;render();}
    announce(frontIndex(target));
    schedule();
  }
  function updatePlay(){
    play.hidden=reduce.matches;
    play.classList.toggle('is-paused',paused);
    play.setAttribute('aria-label',paused?phrase('Reanudar giro automático','Resume rotation'):phrase('Pausar giro automático','Pause rotation'));
  }
  play.addEventListener('click',()=>{
    paused=!paused;
    if(paused)snap();else{holdUntil=performance.now()+500;focusInside=false;}
    updatePlay();schedule();
  });
  prev.addEventListener('click',()=>navigate(-1));
  next.addEventListener('click',()=>navigate(1));
  stage.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();navigate(e.key==='ArrowRight'?1:-1);
    }
    if(e.key==='Home'||e.key==='End'){
      e.preventDefault();target=approxAngleFor(e.key==='Home'?0:n-1,target);holdUntil=performance.now()+2300;
      if(reduce.matches){current=target;render();}announce(frontIndex(target));schedule();
    }
  });
  // Pause briefly for an intentional pointer movement, not when an
  // automatically moving cover passes underneath a stationary cursor.
  function allowSelection(e){
    if(e.pointerType!=='mouse'||!fine.matches||(!e.movementX&&!e.movementY))return;
    holdUntil=Math.max(holdUntil,performance.now()+1200);
  }
  selected.addEventListener('pointermove',allowSelection);
  wrapper.addEventListener('focusin',e=>{
    // Keyboard focus pauses autoplay; pointer navigation remains available.
    focusInside=e.target.matches(':focus-visible');
    const card=e.target.closest('.orbit-card');
    if(card&&card.matches(':focus-visible')){
      target=approxAngleFor(cards.indexOf(card),target);
      if(reduce.matches){current=target;render();}
    }
    schedule();
  });
  wrapper.addEventListener('focusout',()=>{
    requestAnimationFrame(()=>{
      focusInside=wrapper.contains(document.activeElement)&&document.activeElement.matches(':focus-visible');
      if(!focusInside){holdUntil=performance.now()+1000;schedule();}
    });
  });
  stage.addEventListener('dragstart',e=>e.preventDefault());
  for (const card of cards) {
    const resetTilt=()=>{
      card.style.removeProperty('--tilt-x');card.style.removeProperty('--tilt-y');
    };
    card.addEventListener('pointermove',e=>{
      if(down||e.pointerType!=='mouse'||!fine.matches||reduce.matches)return;
      allowSelection(e);
      const r=card.getBoundingClientRect();
      card.style.setProperty('--tilt-x',((.5-(e.clientY-r.top)/r.height)*4)+'deg');
      card.style.setProperty('--tilt-y',(((e.clientX-r.left)/r.width-.5)*4)+'deg');
    });
    card.addEventListener('pointerdown',resetTilt);
    card.addEventListener('pointerleave',resetTilt);
  }
  // Classify a wheel gesture once, even if it starts above the project area.
  // Never cancel a vertical gesture or browser zoom. Trackpads can produce
  // incidental horizontal deltas (including inertia) while scrolling down.
  let wheelAxis='',lastWheel=-Infinity;
  window.addEventListener('wheel',e=>{
    if(e.ctrlKey||!gallery)return;
    const now=performance.now(),x=Math.abs(e.deltaX),y=Math.abs(e.deltaY);
    if(now-lastWheel>185)wheelAxis='';
    lastWheel=now;
    if(e.shiftKey&&wrapper.contains(e.target))wheelAxis='x';
    else if(!wheelAxis&&Math.max(x,y)>.4)wheelAxis=x>y*1.35?'x':'y';
    else if(y>x*3&&y>5)wheelAxis='y';
    else if(x>y*4&&x>8)wheelAxis='x';
  },{capture:true,passive:true});
  wrapper.addEventListener('wheel',e=>{
    if(e.ctrlKey||!gallery||wheelAxis!=='x')return;
    const unit=e.deltaMode===1?16:e.deltaMode===2?stage.clientWidth:1;
    const delta=(e.shiftKey&&Math.abs(e.deltaX)<.01?e.deltaY:e.deltaX)*unit;
    if(e.cancelable)e.preventDefault();
    if(!Number.isFinite(delta)||Math.abs(delta)<.01)return;
    target-=clamp(delta,-200,200)*.0063;
    holdUntil=performance.now()+4000;
    if(reduce.matches){current=target;render();}
    schedule();
    clearTimeout(wheelTimer);
    wheelTimer=setTimeout(()=>{wheelTimer=0;snap();},200);
  },{passive:false});
  stage.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    if(down)return;
    down=true;dragging=false;pointerId=e.pointerId;
    startX=e.clientX;startY=e.clientY;startAngle=target;
    holdUntil=performance.now()+3500;
    schedule();
  });
  window.addEventListener('pointermove',e=>{
    if(!down||e.pointerId!==pointerId)return;
    const dx=e.clientX-startX,dy=e.clientY-startY;
    if(!dragging&&Math.abs(dy)>7&&Math.abs(dx)<Math.abs(dy)*1.25){
      down=false;pointerId=null;schedule();return;
    }
    if(!dragging&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)*1.25){
      dragging=true;stage.classList.add('dragging');
      try{stage.setPointerCapture(pointerId)}catch{}
    }
    if(dragging){
      if(e.cancelable)e.preventDefault();
      target=startAngle+dx*.009;
      if(reduce.matches){current=target;render();}
      schedule();
    }
  },{passive:false});
  function finishPointer(e){
    if(!down||e.pointerId!==pointerId)return;
    down=false;
    if(dragging){
      blockClickUntil=Date.now()+450;
      dragging=false;stage.classList.remove('dragging');
      try{stage.releasePointerCapture(pointerId)}catch{}
      snap();announce(frontIndex(target));
    }
    pointerId=null;schedule();
  }
  window.addEventListener('pointerup',finishPointer,{passive:true});
  window.addEventListener('pointercancel',finishPointer,{passive:true});
  stage.addEventListener('click',e=>{
    if(Date.now()<blockClickUntil){e.preventDefault();e.stopImmediatePropagation();}
  },true);
  function startAtOne(){
    clearTimeout(wheelTimer);
    wheelTimer=0;
    current=target=lastTime=0;
    lastRenderedAngle=NaN;
    holdUntil=performance.now();
    render();
  }
  function changeView(view){
    const isGallery=view==='gallery';
    if(isGallery===gallery)return;
    gallery=isGallery;
    viewSwitch.dataset.choice=view;
    wrapper.hidden=!gallery;list.hidden=gallery;
    viewButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
    focusInside=false;
    if(gallery){layout();startAtOne();schedule();}
    else if(frame){cancelAnimationFrame(frame);frame=0;lastTime=0;}
  }
  viewButtons.forEach(b=>b.addEventListener('click',()=>changeView(b.dataset.view)));
  document.querySelectorAll('a[href$="#proyectos"]').forEach(link=>{
    link.addEventListener('click',()=>{
      if(gallery){startAtOne();schedule();}
    });
  });
  window.addEventListener('pageshow',e=>{
    if(e.persisted&&gallery){startAtOne();schedule();}
  });
  reduce.addEventListener?.('change',()=>{
    if(reduce.matches){paused=true;snap();}
    updatePlay();schedule();
  });
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting&&entries[0].intersectionRatio>=.38;
      if(visible){holdUntil=Math.max(holdUntil,performance.now());layout();render();schedule();}
      else if(frame){cancelAnimationFrame(frame);frame=0;lastTime=0;}
      if(!visible&&gallery&&entries[0].boundingClientRect.top>0&&!down)startAtOne();
    },{threshold:[0,.38]});
    observer.observe(stage);
  }else visible=true;
  if('ResizeObserver' in window)new ResizeObserver(()=>{if(gallery&&layout()){render();schedule();}}).observe(stage);
  window.addEventListener('resize',()=>{if(gallery&&layout()){render();schedule();}},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){lastTime=0;schedule();}});
  updatePlay();
  if(viewSwitch.dataset.choice==='list')changeView('list');
  else{layout();render();schedule();}
})();
