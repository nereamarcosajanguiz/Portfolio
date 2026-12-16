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
  const langs=all('.locale a');
  function updateLang(){
    const section=visibleSection();
    for(const a of langs){
      a.hash=(section==='inicio'||section==='top')?'':section;
    }
  }
  langs.forEach(a=>{a.addEventListener('pointerenter',updateLang);a.addEventListener('focus',updateLang);a.addEventListener('click',updateLang)});
  // Keep the selected language even when the visitor opens a project from a bookmark.
  try{
    if(sessionStorage.getItem('nma-lang-switch')===location.pathname){
      const offset=JSON.parse(sessionStorage.getItem('nma-offset'));
      if(offset&&document.getElementById(offset.id)){
        const restore=()=>{
          const node=document.getElementById(offset.id);
          const pos=node.getBoundingClientRect().top+scrollY+node.offsetHeight*offset.ratio;
          scrollTo({top:pos,behavior:'instant'});
        };
        requestAnimationFrame(restore);
      }
    }
    sessionStorage.removeItem('nma-lang-switch');
    langs.forEach(a=>a.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
      if(a.lang===document.documentElement.lang){e.preventDefault();return;}
      const id=visibleSection(),node=document.getElementById(id);
      if(node)try{
        sessionStorage.setItem('nma-offset',JSON.stringify({id,ratio:-node.getBoundingClientRect().top/Math.max(1,node.offsetHeight)}));
        sessionStorage.setItem('nma-lang-switch',a.pathname);
      }catch{}
    }));
  }catch{}
  let scrollFrame=0;
  const floatImages=all('.cover:not(.cover-1)');
  const word=$('.intro h1'),contact=$('.contact'),head=$('header'),photo=$('.portrait');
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
  function fit(){
    if(!word)return;
    word.style.fontSize='';
    document.documentElement.style.removeProperty('--name-size');
    if(innerWidth>700){
      const range=document.createRange();range.selectNodeContents(word);
      const width=range.getBoundingClientRect().width;
      if(width)word.style.fontSize=(parseFloat(getComputedStyle(word).fontSize)*word.clientWidth/width*.99)+'px';
      document.documentElement.style.setProperty('--name-size',getComputedStyle(word).fontSize);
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
    sizeMark();fit();document.fonts.ready.then(()=>{fit();sizeMark();queueScroll()});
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
  function renderScroll(){
    scrollFrame=0;
    updateIndex();
    if(home){
      const box=photo.getBoundingClientRect();
      if(box.top<innerHeight&&box.bottom>0){
        const pan=reduce.matches?0:clamp((innerHeight/2-box.top-box.height/2)/innerHeight,-.9,.9);
        photo.parentElement.style.setProperty('--pan',(pan*9).toFixed(3)+'vw');
      }
      const edge=contact.getBoundingClientRect().top;
      head.style.setProperty('--cut',clamp(edge,0,head.offsetHeight)+'px');
      head.classList.toggle('warm',edge<head.offsetHeight*.52);
      const progress=Math.max(0,-intro.getBoundingClientRect().top/screenHeight);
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
  window.addEventListener('resize',()=>{fit();if(home)sizeMark();if(signature?.classList.contains('drawing'))trace();queueScroll()},{passive:true});
  window.addEventListener('pageshow',queueScroll);
  renderScroll();
  if(!reduce.matches&&'IntersectionObserver' in window){
    document.body.classList.add('motion');
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting){
        e.target.classList.add('shown');observer.unobserve(e.target);
      }
    },{rootMargin:'0px 0px -2% 0px'});
    all('.intro-body,.section-top,.bio,.portrait,.diamonds,.about h2,.contact h2,.story-row,.media,.up-next').forEach(el=>{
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
    let current=0,start=null;
    const show=i=>{
      current=(i+images.length)%images.length;
      const photo=$('img',images[current]),large=$('.viewer-in>img',viewer);
      large.src=photo.src;large.alt=photo.alt;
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
  all('.reel').forEach(reel=>{
    const rail=$('.rail',reel),items=all('.zoom',rail),play=$('.pause',reel),label=$('.rail-status',reel);
    let hinted=false,autoscroll=false,inside=false,focused=false,seen=false,timer=0,raf=0,drag=null,suppress=0;
    const end=()=>Math.max(0,rail.scrollWidth-rail.clientWidth);
    const positions=()=>items.map(el=>Math.min(end(),el.getBoundingClientRect().left-items[0].getBoundingClientRect().left));
    function status(){
      raf=0;
      const bounds=rail.getBoundingClientRect();
      let first=-1,last=-1,nearest=0,best=0;
      items.forEach((card,j)=>{
        const box=card.getBoundingClientRect();
        const fraction=(Math.min(box.right,bounds.right)-Math.max(box.left,bounds.left))/Math.max(1,box.width);
        if(fraction>best){best=fraction;nearest=j}
        if(fraction>.85){if(first<0)first=j;last=j}
      });
      if(first<0)first=last=nearest;
      const pad=n=>String(n).padStart(2,'0');
      const range=pad(first+1)+(last>first?'–'+pad(last+1):'')+' / '+pad(items.length);
      if(label.textContent!==range)label.textContent=range;
      const max=end(),progress=max>1?clamp(rail.scrollLeft/max):0;
      const visible=rail.clientWidth/Math.max(1,rail.scrollWidth);
      const bar=$('.rail-progress i',reel);
      bar.style.width=100*visible+'%';
      bar.style.left=(100*progress*(1-visible))+'%';
      $('.rail-controls',reel).hidden=end()<2;
    }
    function advance(dir){
      const pos=positions(),current=rail.scrollLeft;
      const x=dir>0?(pos.find(x=>x>current+3)??0):([ ...pos ].reverse().find(x=>x<current-3)??end());
      rail.scrollTo({left:x,behavior:motion()});
    }
    function reset(){
      clearTimeout(timer);
      play.textContent=autoscroll?tr('Pausar','Pause'):tr('Reproducir','Play');
      if(autoscroll&&seen&&!inside&&!focused&&!document.hidden&&!drag)
        timer=setTimeout(()=>{if(!$('dialog[open]'))advance(1);reset()},4100);
    }
    const cues=[];
    function stopHint(){hinted=true;while(cues.length)cues.pop().cancel()}
    new IntersectionObserver(([entry])=>{
      seen=entry.isIntersecting&&entry.intersectionRatio>=.42;
      if(seen&&!hinted&&!reduce.matches&&end()>2&&rail.scrollLeft<2){
        hinted=true;
        const delta=Math.min(112,rail.clientWidth*.155,items[0].clientWidth*.38,end()*.85);
        items.forEach(el=>cues.push(el.animate([
          {transform:'translateX(0)',offset:0,easing:'cubic-bezier(.25,.65,.25,1)'},
          {transform:'translateX(-'+delta+'px)',offset:.32},
          {transform:'translateX(-'+delta+'px)',offset:.46,easing:'cubic-bezier(.24,.02,.22,1)'},
          {transform:'translateX(-'+delta*.1+'px)',offset:.73,easing:'ease-in-out'},
          {transform:'translateX(-'+delta*.24+'px)',offset:.84,easing:'ease-out'},
          {transform:'translateX(0)',offset:1}
        ],{duration:1940,delay:390})));
      }
      reset();
    },{threshold:[0,.42]}).observe(rail);
    for(const ev of ['pointerdown','focusin'])reel.addEventListener(ev,stopHint,{passive:true});
    reel.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey)stopHint()},{passive:true});
    $('.previous',reel).onclick=()=>{advance(-1);reset()};
    $('.next',reel).onclick=()=>{advance(1);reset()};
    play.onclick=()=>{autoscroll=!autoscroll;reset()};
    rail.addEventListener('scroll',()=>{if(rail.scrollLeft>1)stopHint();if(!raf)raf=requestAnimationFrame(status);reset()},{passive:true});
    rail.addEventListener('pointerenter',e=>{inside=e.pointerType==='mouse';reset()});
    rail.addEventListener('pointerleave',()=>{inside=false;reset()});
    rail.addEventListener('focusin',()=>{focused=true;reset()});
    rail.addEventListener('focusout',()=>{focused=false;reset()});
    rail.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();advance(e.key==='ArrowRight'?1:-1);reset()}});
    document.addEventListener('visibilitychange',reset);
    window.addEventListener('resize',status);
    rail.addEventListener('dragstart',e=>e.preventDefault());
    rail.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='mouse'||e.button)return;
      drag={x:e.clientX,scroll:rail.scrollLeft,id:e.pointerId};
      reset();
    });
    window.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const delta=e.clientX-drag.x;
      if(!drag.moved&&Math.abs(delta)>6){drag.moved=true;rail.setPointerCapture(e.pointerId);rail.classList.add('dragging')}
      if(drag.moved)rail.scrollLeft=drag.scroll-delta;
    });
    const up=e=>{if(!drag||drag.id!==e.pointerId)return;if(drag.moved){suppress=performance.now()+350;rail.classList.remove('dragging')}drag=null;reset()};
    window.addEventListener('pointerup',up);
    window.addEventListener('pointercancel',up);
    rail.addEventListener('click',e=>{if(performance.now()<suppress){e.preventDefault();e.stopPropagation()}},true);
    reduce.addEventListener('change',()=>{if(reduce.matches){stopHint();autoscroll=false}reset()});
    reset();status();
  });
})();
