(()=>{
  'use strict';
  const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)];
  const en=document.documentElement.lang==='en',tr=(es,eng)=>en?eng:es;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer:fine)');
  const clamp=(n,lo=0,hi=1)=>Math.min(hi,Math.max(lo,n));
  const motion=()=>reduce.matches?'auto':'smooth';
  const menu=$('#menu'),trigger=$('.menu-open'),home=document.body.classList.contains('home');
  const sections=home?all('main>section'):all('article,.chapter');
  const intro=$('.opening'),stage=$('.splash'),dock=$('.mini'),signature=$('.signature'),solid=$('.solid'),foot=$('.splash-foot'),wires=all('.wire');
  const navItems=all('.menu-items a');
  function visibleSection(){
    let result=sections[0]?.id||'top';
    for (const x of sections)if(x.getBoundingClientRect().top<=innerHeight*.44)result=x.id;
    if(home&&window.scrollY+innerHeight>=document.documentElement.scrollHeight-4)result='contacto';
    return result;
  }
  trigger.addEventListener('click',()=>{
    trigger.setAttribute('aria-expanded','true');
    menu.showModal();
  });
  for (const a of navItems){
    a.addEventListener('click',()=>menu.close());
  }
  all('dialog').forEach(d=>{
    $('.close',d).addEventListener('click',()=>d.close());
    d.addEventListener('click',e=>{if(e.target===d)d.close()});
  });
  menu.addEventListener('close',()=>trigger.setAttribute('aria-expanded','false'));
  // The address opens a ready-to-write draft even without a mailto handler.
  const mailOptions=all('.mail-options');
  function closeMailOptions(e){
    for(const panel of mailOptions){
      if(panel.open&&(!panel.contains(e.target)||(e.type==='click'&&e.target.closest('a'))))panel.open=false;
    }
  }
  document.addEventListener('click',closeMailOptions);
  document.addEventListener('focusin',closeMailOptions);
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    const panel=mailOptions.find(p=>p.open);
    if(!panel)return;
    e.preventDefault();
    panel.open=false;
    $('summary',panel).focus();
  });
  // The language links still work without JS and when opened in another tab.
  const locale=$('.locale'),langs=all('a',locale),viewSwitch=$('.view-switch');
  const currentLang=document.documentElement.lang;
  let languageTimer=0;
  function updateLang(){
    const section=visibleSection();
    for(const a of langs)a.hash=(section==='inicio'||section==='top')?'':section;
  }
  function resetLocale(){
    clearTimeout(languageTimer);
    locale.dataset.choice=currentLang;
  }
  window.addEventListener('pagehide',resetLocale);
  window.addEventListener('pageshow',resetLocale);
  try{
    if(sessionStorage.getItem('nma-lang-switch')===location.pathname){
      const offset=JSON.parse(sessionStorage.getItem('nma-offset'));
      if(offset?.view==='list'&&viewSwitch)viewSwitch.dataset.choice='list';
      if(offset&&document.getElementById(offset.id)){
        requestAnimationFrame(()=>{
          const node=document.getElementById(offset.id);
          const pos=node.getBoundingClientRect().top+scrollY+node.offsetHeight*offset.ratio;
          scrollTo({top:pos,behavior:'instant'});
        });
      }
    }
    sessionStorage.removeItem('nma-lang-switch');
    sessionStorage.removeItem('nma-offset');
  }catch{}
  for(const a of langs){
    a.addEventListener('pointerenter',updateLang);
    a.addEventListener('focus',updateLang);
    a.addEventListener('click',e=>{
      updateLang();
      if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
      e.preventDefault();
      clearTimeout(languageTimer);
      locale.dataset.choice=a.lang;
      if(a.lang===currentLang)return;
      const navigate=()=>{
        updateLang();
        const id=visibleSection(),node=document.getElementById(id);
        if(node)try{
          const ratio=-node.getBoundingClientRect().top/Math.max(1,node.offsetHeight);
          sessionStorage.setItem('nma-offset',JSON.stringify({id,ratio,view:viewSwitch?.dataset.choice}));
          sessionStorage.setItem('nma-lang-switch',a.pathname);
        }catch{}
        window.location.assign(a.href);
      };
      // Let the same sliding thumb as Gallery/List finish before navigation.
      if(reduce.matches)navigate();
      else languageTimer=setTimeout(navigate,320);
    });
  }
  let scrollFrame=0;
  const floatImages=all('.cover:not(.cover-1)');
  const contact=$('.contact'),head=$('header'),photo=$('.portrait');
  const counter=$('.index b');
  let activeSection='';
  function updateIndex(){
    const id=home?visibleSection():'proyectos';
    if(activeSection===id)return;
    activeSection=id;
    for(const a of navItems){
      if(a.dataset.section===id){
        counter.textContent=$('small',a).textContent;
        a.setAttribute('aria-current','location');
      }else a.removeAttribute('aria-current');
    }
  }
  // One mark lives in the header throughout. Its centre interpolates from
  // the middle of the opening screen to the centre of its final hit area.
  let markWidth=0,restScale=1,travel=0,screenHeight=1;
  function sizeMark(){
    screenHeight=Math.max(1,stage.getBoundingClientRect().height);
    markWidth=Math.max(1,parseFloat(getComputedStyle(signature).width));
    restScale=dock.getBoundingClientRect().width/markWidth;
    travel=(screenHeight-head.getBoundingClientRect().height)/2;
  }
  function placeMark(progress){
    const t=clamp((progress-.93)/.45);
    const eased=reduce.matches?Number(progress>=.48):t*t*(3-2*t);
    const offset=reduce.matches?Math.max(0,travel-progress*screenHeight):travel*(1-eased);
    const scale=1+(restScale-1)*eased;
    const atTop=eased===1;
    document.body.classList.toggle('past',atTop);
    if(dock.inert===atTop)dock.inert=!atTop;
    signature.style.transform='translate3d(-50%,calc(-50% + '+offset.toFixed(3)+'px),0) scale('+scale.toFixed(6)+')';
  }
  // One centreline and one stroke width, from the left edge to the right.
  function trace(){
    const ink=$('.ink path',solid);
    const extension=(intro.clientWidth/markWidth-1)*540+46;
    const d=ink.getAttribute('d').replace(/^M36 263/,'M'+(-extension)+' 263 H36')+' H'+(1080+extension);
    for(const path of all('.joined path',signature)){
      path.setAttribute('d',d);
      path.setAttribute('stroke-width',ink.getAttribute('stroke-width'));
    }
  }
  function draw(){
    if(!signature||reduce.matches)return;
    signature.classList.remove('drawing');
    trace();
    void signature.offsetWidth;
    signature.classList.add('drawing');
  }
  // The turning monogram is an opaque extrusion of the exact same 71-unit stroke.
  // Sweep its outline between the two faces so the sides stay solid even edge-on.
  function monogramVolume(){
    const ink=$('.ink path',solid),canvas=$('.volume',solid),ctx=canvas.getContext('2d');
    if(!ctx||typeof Path2D==='undefined')return ()=>{};
    const face=new Path2D(ink.getAttribute('d'));
    const width=+ink.getAttribute('stroke-width'),half=width/2;
    const length=ink.getTotalLength(),samples=Math.ceil(length/5);
    const rim=[],reverse=[];
    function point(p,angle){
      return [p.x-540+half*Math.cos(angle),p.y-150+half*Math.sin(angle)];
    }
    function cap(p,angle){
      for(let k=1;k<24;k++)rim.push(point(p,angle-Math.PI*k/24));
    }
    let startAngle,endAngle;
    for(let i=0;i<=samples;i++){
      const d=length*i/samples,pt=ink.getPointAtLength(d);
      const a=ink.getPointAtLength(Math.max(0,d-.5)),b=ink.getPointAtLength(Math.min(length,d+.5));
      const angle=Math.atan2(b.y-a.y,b.x-a.x)+Math.PI/2;
      if(!i)startAngle=angle;
      if(i===samples)endAngle=angle;
      rim.push(point(pt,angle));
      reverse.push(point(pt,angle-Math.PI));
    }
    cap(ink.getPointAtLength(length),endAngle);
    rim.push(...reverse.reverse());
    cap(ink.getPointAtLength(0),startAngle-Math.PI);
    rim.push(rim[0]);
    let last=-1,previousWidth=0;
    return function drawVolume(turn){
      const on=turn>0&&turn<1;
      solid.classList.toggle('has-depth',on);
      if(!on){last=-1;return}
      const w=Math.ceil(markWidth*1.2*Math.min(devicePixelRatio||1,3));
      if(!w||(last===turn&&w===previousWidth))return;
      last=turn;previousWidth=w;
      if(canvas.width!==w){canvas.width=w;canvas.height=Math.round(w*750/1296)}
      const angle=turn*2*Math.PI,tilt=Math.sin(turn*Math.PI)*.29;
      const c=Math.cos(angle),s=Math.sin(angle),u=Math.sin(tilt),v=Math.cos(tilt);
      const size=w/1296,depth=c>=0?31:-31;
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,w,canvas.height);
      ctx.setTransform(size,0,0,size,w/2,canvas.height/2);
      const dx=depth*s,dy=-depth*c*u;
      function paintFace(sign,tone){
        if(Math.abs(c)<.00001)return;
        ctx.save();
        ctx.transform(c,s*u,0,v,sign*dx,sign*dy);
        ctx.translate(-540,-150);
        ctx.lineWidth=width;ctx.lineJoin='round';ctx.lineCap='round';
        ctx.strokeStyle=tone;ctx.stroke(face);
        ctx.restore();
      }
      paintFace(-1,'#272728');
      ctx.beginPath();
      let ax,ay;
      for(const [x,y] of rim){
        const bx=c*x,by=u*s*x+v*y;
        if(ax!==undefined){
          const sign=(bx-ax)*dy>(by-ay)*dx?1:-1;
          ctx.moveTo(ax-dx*sign,ay-dy*sign);
          ctx.lineTo(bx-dx*sign,by-dy*sign);
          ctx.lineTo(bx+dx*sign,by+dy*sign);
          ctx.lineTo(ax+dx*sign,ay+dy*sign);
          ctx.closePath();
        }
        ax=bx;ay=by;
      }
      const walls=ctx.createLinearGradient(0,-190,0,190);
      walls.addColorStop(0,'#444446');walls.addColorStop(1,'#212122');
      ctx.fillStyle=walls;ctx.fill();
      paintFace(1,'#101010');
    };
  }
  let rotateLogo;
  if(home){
    sizeMark();document.fonts.ready.then(()=>{sizeMark();queueScroll()});
    rotateLogo=monogramVolume();
    $('.joined .trail').addEventListener('animationend',()=>signature.classList.remove('drawing'));
    if(!location.hash||location.hash==='#inicio')draw();
    $('.replay').addEventListener('click',()=>{
      if(scrollY>1)scrollTo({top:0,behavior:'instant'});
      draw();
    });
    if(reduce.matches)$('.replay').hidden=true;
    reduce.addEventListener('change',()=>{$('.replay').hidden=reduce.matches;sizeMark();queueScroll()});
    all('a[href$="#inicio"]').forEach(a=>a.addEventListener('click',()=>{
      if(scrollY<=1)draw();
    }));
  }
  // Scroll controls the arc only. Without JS or with reduced motion, show the final percentages.
  const rings=all('.survey-value').map(el=>({
    el,percent:parseFloat(el.style.getPropertyValue('--share')),fraction:0
  }));
  if(rings.length)reduce.addEventListener('change',queueScroll);
  let lastSweepTime=0;
  function renderScroll(now=performance.now()){
    scrollFrame=0;
    // Keep the response consistent on both high-refresh and slower screens.
    const elapsed=lastSweepTime?clamp(now-lastSweepTime,1,100):16;
    lastSweepTime=now;
    for(const ring of rings){
      const rect=ring.el.getBoundingClientRect();
      const distance=Math.min(innerHeight*.34,rect.height*1.7);
      const target=reduce.matches?1:clamp((innerHeight-rect.top-rect.height*.06)/Math.max(1,distance));
      const delta=target-ring.fraction;
      if(!reduce.matches&&Math.abs(delta)>.001){
        ring.fraction+=delta*(1-Math.exp(-elapsed/105));
        queueScroll();
      }else ring.fraction=target;
      const sweep=(ring.percent*ring.fraction).toFixed(3)+'%';
      if(ring.el.style.getPropertyValue('--sweep')!==sweep)ring.el.style.setProperty('--sweep',sweep);
    }
    updateIndex();
    if(home){
      const box=photo.getBoundingClientRect();
      if(box.top<innerHeight&&box.bottom>0){
        const pan=reduce.matches?0:clamp((innerHeight/2-box.top-box.height/2)/innerHeight,-.9,.9);
        photo.parentElement.style.setProperty('--pan',(pan*6).toFixed(3)+'vw');
      }
      const edge=contact.getBoundingClientRect().top;
      head.style.setProperty('--cut',clamp(edge,0,head.offsetHeight)+'px');
      head.classList.toggle('warm',edge<head.offsetHeight*.52);
      // The mark now docks after about 1.10 screens of scroll instead of 1.38.
      const progress=Math.max(0,-intro.getBoundingClientRect().top/screenHeight)*(reduce.matches?1:1.25);
      placeMark(progress);
      if(progress>0.005||reduce.matches)signature.classList.remove('drawing');
      const p=reduce.matches?0:progress;
      const turn=clamp((p-.12)/.98);
      const wire=clamp(1-p/.12);
      rotateLogo(turn);
      for(const line of wires)line.style.transform='scaleX('+wire+')';
      foot.style.opacity=String(clamp(1-progress*5));
      foot.inert=progress>.26;
    }
    if(!reduce.matches)for(const item of floatImages){
      const rect=item.getBoundingClientRect();
      if(rect.top<innerHeight&&rect.bottom>0){
        const y=clamp((innerHeight/2-rect.top-rect.height/2)*.046,-rect.height*.02,rect.height*.02);
        item.style.setProperty('--drift',y+'px');
      }
    }
  }
  function queueScroll(){if(!scrollFrame)scrollFrame=requestAnimationFrame(renderScroll)}
  window.addEventListener('scroll',queueScroll,{passive:true});
  window.addEventListener('resize',()=>{if(home)sizeMark();if(signature?.classList.contains('drawing'))trace();queueScroll()},{passive:true});
  window.addEventListener('pageshow',queueScroll);
  renderScroll();
  if(!reduce.matches&&'IntersectionObserver' in window){
    document.body.classList.add('motion');
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting){
        e.target.classList.add('shown');observer.unobserve(e.target);
      }
    },{rootMargin:'0px 0px -2% 0px'});
    all('.intro-body,.section-top,.bio,.portrait,.diamonds,.about h2,.contact h2,.story-row,.media:not(.survey),.up-next').forEach(el=>{
      el.classList.add('lift');observer.observe(el)
    });
  }
  // A hover previews the process until the first explicit selection.
  const phases=all('.phase');
  let pinned=false;
  function choose(i){
    phases.forEach((b,j)=>{
      b.setAttribute('aria-pressed',String(i===j));
      $('#detail'+j).hidden=i!==j;
    });
  }
  phases.forEach((b,i)=>{
    b.addEventListener('pointerenter',e=>{if(!pinned&&e.pointerType==='mouse'&&fine.matches)choose(i)});
    b.addEventListener('focus',()=>{if(!pinned)choose(i)});
    b.addEventListener('click',()=>{pinned=true;choose(i)});
    b.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      phases[(i+(e.key==='ArrowRight'?1:-1)+phases.length)%phases.length].focus();
    });
  });
  // Readers can open any image in the project, even away from the carousels.
  const viewer=$('#viewer'),images=all('.zoom');
  if(viewer){
    const viewerTitle=$('.viewer-head>span',viewer),projectTitle=viewerTitle.textContent;
    const large=$('.viewer-in>img',viewer);
    let current=0,start=null;
    const show=i=>{
      current=(i+images.length)%images.length;
      const photo=$('img',images[current]);
      const device=photo.closest('.book-device,.rentify-device,.rentify-cover,.sonora-render,.airport-layout');
      const previousDevice=$('.device-viewport',viewer);
      if(previousDevice)previousDevice.remove();
      large.hidden=Boolean(device);
      if(device){
        const viewport=document.createElement('div');
        viewport.className='device-viewport';
        viewport.append(device.cloneNode(true));
        $('img',viewport).loading='eager';
        large.after(viewport);
      }else{
        large.src=photo.src;large.alt=photo.alt;
      }
      viewerTitle.textContent=$('.media-caption',images[current])?.textContent||projectTitle;
      $('.viewer-controls span',viewer).textContent=(current+1)+' / '+images.length;
      if(!viewer.open)viewer.showModal();
    };
    images.forEach((el,i)=>el.addEventListener('click',()=>show(i)));
    $('.previous',viewer).addEventListener('click',()=>show(current-1));
    $('.next',viewer).addEventListener('click',()=>show(current+1));
    viewer.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1));}
    });
    viewer.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
    viewer.addEventListener('touchend',e=>{if(start===null)return;const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)show(current+(dx<0?1:-1));start=null},{passive:true});
  }
  // A reel glides between its ends. The native scroller stays available for
  // trackpads and touch; only an explicit pause changes the playback preference.
  all('.reel').forEach(reel=>{
    const rail=$('.rail',reel),items=all('.zoom',rail);
    const controls=$('.rail-controls',reel),play=$('.pause',reel);
    let playing=!reduce.matches,visible=false,dir=1,drag=null,touching=false;
    let left=rail.scrollLeft,lastLeft=left,limit=0,frame=0,lastTime=0;
    let waitUntil=0,blockClickUntil=0,speed=0,slots=[];
    function sync(){
      left=lastLeft=rail.scrollLeft;
      lastTime=0;
    }
    function canPlay(){
      return playing&&visible&&limit>2&&!drag&&!touching&&!document.hidden&&!menu.open&&!viewer.open;
    }
    function schedule(){
      if(canPlay()){
        if(!frame)frame=requestAnimationFrame(glide);
      }else{
        cancelAnimationFrame(frame);frame=0;lastTime=0;
      }
    }
    function glide(now){
      frame=0;
      if(!canPlay())return;
      // Keep fractional movement even when the browser rounds scrollLeft.
      if(Math.abs(rail.scrollLeft-lastLeft)>.5)sync();
      if(now>=waitUntil){
        const dt=lastTime?Math.min(50,now-lastTime):0;
        lastTime=now;
        if(left>=limit)dir=-1;
        if(left<=0)dir=1;
        left=clamp(left+dir*speed*dt/1000,0,limit);
        rail.scrollLeft=left;
        lastLeft=rail.scrollLeft;
      }else lastTime=0;
      schedule();
    }
    function measure(){
      // Only the photos and the gaps count, not the end padding for swiping.
      // Compare against the full available width, including after a resize.
      const first=items[0].getBoundingClientRect();
      const last=items[items.length-1].getBoundingClientRect();
      const overflow=last.right-first.left>rail.clientWidth+1;
      rail.classList.toggle('fits',!overflow);
      controls.hidden=!overflow;
      if(!overflow){
        rail.removeAttribute('tabindex');
        rail.classList.remove('dragging');
        drag=null;touching=false;waitUntil=0;limit=0;dir=1;
        rail.scrollLeft=0;
        sync();schedule();
        return;
      }
      rail.tabIndex=0;
      const bounds=rail.getBoundingClientRect();
      slots=items.map(item=>{
        const box=item.getBoundingClientRect();
        return {start:box.left-bounds.left+rail.scrollLeft,size:box.width};
      });
      limit=Math.max(0,rail.scrollWidth-rail.clientWidth);
      speed=clamp(rail.clientWidth*.036,26,54);
      sync();schedule();
    }
    function manual(ms=1100){
      sync();waitUntil=performance.now()+ms;schedule();
    }
    function setPlaying(value){
      playing=value;
      play.classList.toggle('is-paused',!value);
      play.setAttribute('aria-label',value?tr('Pausar','Pause'):tr('Reproducir','Play'));
      if(!value)rail.scrollTo({left:rail.scrollLeft,behavior:'instant'});
      waitUntil=0;sync();schedule();
    }
    function advance(direction){
      if(!limit)return;
      manual(1550);
      const points=slots.map(({start})=>Math.min(limit,start-slots[0].start));
      const x=rail.scrollLeft;
      const target=direction>0?(points.find(p=>p>x+6)??0):(points.reverse().find(p=>p<x-6)??limit);
      dir=direction;
      rail.scrollTo({left:target,behavior:motion()});
    }
    $('.previous',reel).onclick=()=>advance(-1);
    $('.next',reel).onclick=()=>advance(1);
    play.onclick=()=>setPlaying(!playing);
    rail.addEventListener('keydown',e=>{
      if(!limit)return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();advance(e.key==='ArrowRight'?1:-1);
      }
    });
    rail.addEventListener('scroll',()=>{
      if(!limit)return;
      if(Math.abs(rail.scrollLeft-lastLeft)>.5)manual();
    },{passive:true});
    rail.addEventListener('wheel',e=>{
      if(limit&&!e.ctrlKey&&(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)))manual();
    },{passive:true});
    rail.addEventListener('touchstart',()=>{if(!limit)return;touching=true;schedule()},{passive:true});
    const releaseTouch=e=>{if(!limit)return;touching=e.touches.length>0;manual()};
    rail.addEventListener('touchend',releaseTouch,{passive:true});
    rail.addEventListener('touchcancel',releaseTouch,{passive:true});
    rail.addEventListener('dragstart',e=>e.preventDefault());
    rail.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch'||e.button!==0||limit<2)return;
      drag={x:e.clientX,scroll:rail.scrollLeft,id:e.pointerId};
      schedule();
    });
    window.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const delta=e.clientX-drag.x;
      if(!drag.moved&&Math.abs(delta)>5){
        drag.moved=true;
        rail.setPointerCapture(e.pointerId);
        rail.classList.add('dragging');
      }
      if(drag.moved)rail.scrollLeft=drag.scroll-delta;
    });
    function release(e){
      if(!drag||drag.id!==e.pointerId)return;
      if(drag.moved){
        blockClickUntil=performance.now()+300;
        rail.classList.remove('dragging');
      }
      drag=null;manual();
    }
    window.addEventListener('pointerup',release);
    window.addEventListener('pointercancel',release);
    rail.addEventListener('lostpointercapture',release);
    rail.addEventListener('click',e=>{
      if(performance.now()<blockClickUntil&&e.detail){e.preventDefault();e.stopPropagation()}
    },true);
    if('IntersectionObserver' in window){
      new IntersectionObserver(([entry])=>{
        visible=entry.isIntersecting;sync();schedule();
      }).observe(rail);
    }else visible=true;
    if('ResizeObserver' in window){
      const sizeObserver=new ResizeObserver(measure);
      [rail,...items].forEach(el=>sizeObserver.observe(el,{box:'border-box'}));
    }
    window.addEventListener('resize',measure);
    reduce.addEventListener('change',()=>{if(reduce.matches)setPlaying(false)});
    document.addEventListener('visibilitychange',schedule);
    for(const dialog of [viewer,menu])dialog.addEventListener('close',schedule);
    setPlaying(playing);measure();
  });
})();
