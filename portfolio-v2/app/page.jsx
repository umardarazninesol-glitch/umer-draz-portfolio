'use client';
import {useEffect,useLayoutEffect,useState,useRef} from 'react';
import {motion,AnimatePresence,useReducedMotion} from 'framer-motion';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
const BE='https://www.behance.net/umerdraz3';
const LI='https://www.linkedin.com/in/umerdraz786/';
const EMAIL='umerdraz786786786@gmail.com';
const PHONE='+923041716213';
const mailLink=body=>'mailto:'+EMAIL+'?subject='+encodeURIComponent('Portfolio project inquiry')+'&body='+encodeURIComponent(body);
function setupReveal(el,trigger=el){
 const distance=window.innerWidth<600?24:50;
 const show=direction=>gsap.fromTo(el,{opacity:0,y:direction*distance},{opacity:1,y:0,duration:.72,ease:'power3.out',overwrite:true});
 const hide=direction=>gsap.to(el,{opacity:0,y:direction*distance,duration:.48,ease:'power2.inOut',overwrite:true});
 const bounds=trigger.getBoundingClientRect();
 if(bounds.top>innerHeight*.94)gsap.set(el,{opacity:0,y:distance});
 else if(bounds.bottom<innerHeight*.13)gsap.set(el,{opacity:0,y:-distance});
 else gsap.set(el,{opacity:1,y:0});
 return ScrollTrigger.create({trigger,start:'top 94%',end:'bottom 13%',onEnter:()=>show(1),onLeave:()=>hide(-1),onEnterBack:()=>show(-1),onLeaveBack:()=>hide(1)});
}
const groups=[
{id:'job-search-ui',url:'https://www.behance.net/gallery/253410295/AI-Job-Search-App-Modern-UIUX-Case-Study',cover:'/projects/job-search-ui.webp',artwork:['/projects/job-detail-0.webp','/projects/job-detail-1.webp','/projects/job-detail-2.webp','/projects/job-detail-3.webp'],title:'AI Job Search App – Modern UI/UX Case Study',category:'App Design',kind:'mobile',desc:'A published mobile UI/UX case study for an AI job search app.'},
{id:'job-search-video',url:'https://www.behance.net/gallery/247039871/Job-Search-app-ad-video',cover:'/projects/job-search-video.webp',title:'Job Search app ad video',category:'Video Ads',kind:'video',desc:'A published promotional video project for a job search app.'},
{id:'postage',url:'https://www.behance.net/gallery/245648063/Postage-Pegion-Web-Design',cover:'/projects/postage.webp',artwork:['/projects/web-detail-0.webp'],title:'Postage Pegion Web Design',category:'Website Design',kind:'web',desc:'A published website design project.'},
{id:'transcribe',url:'https://www.behance.net/gallery/245662499/AI-Transcribe-app-UI-design',cover:'/projects/transcribe.webp',title:'AI Transcribe app UI design',category:'App Design',kind:'mobile',desc:'A published UI design project for an AI transcription app.'},
{id:'ai-art-app',url:'https://www.behance.net/gallery/245460337/AI-Art-Generator-app-Design',cover:'/projects/ai-art-app.webp',title:'AI Art Generator app Design',category:'App Design',kind:'mobile',desc:'A published app design project for an AI art generator.'},
{id:'battery',url:'https://www.behance.net/gallery/245290391/Battery-Animation-app-design',cover:'/projects/battery.webp',title:'Battery Animation app design',category:'App Design',kind:'motion',desc:'A published interface design project for a battery animation app.'},
{id:'salah',url:'https://www.behance.net/gallery/245290337/Step-by-Step-Salah-app-design',cover:'/projects/salah.webp',title:'Step by Step Salah app design',category:'App Design',kind:'mobile',desc:'A published mobile app design project for step-by-step Salah.'},
{id:'sketch',url:'https://www.behance.net/gallery/245202297/Sketch-Trace-App-Design',cover:'/projects/sketch.webp',title:'Sketch & Trace App Design',category:'App Design',kind:'mobile',desc:'A published mobile interface design for sketching and tracing.'},
{id:'quran-reading',url:'https://www.behance.net/gallery/245202149/Quran-Reading',cover:'/projects/quran-reading.webp',title:'Quran Reading',category:'App Design',kind:'mobile',desc:'A published Quran reading design project.'},
{id:'speak-translate',url:'https://www.behance.net/gallery/245101213/Speak-and-translate-app-ui-design',cover:'/projects/speak-translate.webp',title:'Speak and translate app ui design',category:'App Design',kind:'mobile',desc:'A published UI design project for a speaking and translation app.'},
{id:'ai-art',url:'https://www.behance.net/gallery/245101045/AI-Art-Generator',cover:'/projects/ai-art.webp',title:'AI Art Generator',category:'App Design',kind:'mobile',desc:'A published UI design project for an AI art generator app.'},
{id:'quran-learning',url:'https://www.behance.net/gallery/245100817/Quran-Learning-App',cover:'/projects/quran-learning.webp',title:'Quran Learning App',category:'App Design',kind:'mobile',desc:'A published Quran learning app project.'},
{"id":"behance-244717257","url":"https://www.behance.net/gallery/244717257/App-Locker-UI-Design","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/d5f1ec244717257.Y3JvcCwxMDI0LDgwMCwwLDI3Ng.png","title":"App Locker UI Design","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-244716833","url":"https://www.behance.net/gallery/244716833/Screen-Recorder-App-UI-Design","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/59bc6c244716833.Y3JvcCwxMDI0LDgwMCwwLDQw.png","title":"Screen Recorder App UI Design","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-242413513","url":"https://www.behance.net/gallery/242413513/Illustrations-(-for-SkinCare-app)","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/312d92242413513.Y3JvcCwxMzI3LDEwMzgsMzYsMA.png","title":"Illustrations ( for SkinCare app)","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-207941751","url":"https://www.behance.net/gallery/207941751/Innovatec-Web-design","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/1fdf02207941751.Y3JvcCwxNDQwLDExMjYsMCww.png","title":"Innovatec Web design","category":"Website Design","kind":"web","desc":"Published website design project."},
{"id":"behance-202675191","url":"https://www.behance.net/gallery/202675191/Whatsapp-status-saver","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/240f46202675191.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"Whatsapp status saver","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202647003","url":"https://www.behance.net/gallery/202647003/Screen-Mirroring","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/7824e5202647003.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"Screen Mirroring","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202489875","url":"https://www.behance.net/gallery/202489875/Sketch-Trace","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/3c7a26202489875.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"Sketch & Trace","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202489609","url":"https://www.behance.net/gallery/202489609/Time-Warp","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/cee6a5202489609.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"Time Warp","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202675069","url":"https://www.behance.net/gallery/202675069/Facebook-Video-Saver","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/40b9b6202675069.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"Facebook Video Saver","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202646869","url":"https://www.behance.net/gallery/202646869/Gallary-Vaulto","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/27bcf6202646869.Y3JvcCw5MjEsNzIxLDEzOSww.png","title":"Gallary Vaulto","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202649617","url":"https://www.behance.net/gallery/202649617/Wifi-Password-finder","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/ec8124202649617.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"Wifi Password finder","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202675147","url":"https://www.behance.net/gallery/202675147/AI-Chat-Keyboard","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/a80654202675147.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"AI Chat Keyboard","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202649663","url":"https://www.behance.net/gallery/202649663/Convertor","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/0e8c7c202649663.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"Convertor","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202649513","url":"https://www.behance.net/gallery/202649513/Spell-Checker","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/f4962f202649513.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"Spell Checker","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202649425","url":"https://www.behance.net/gallery/202649425/Speech-to-text-Keyboard","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/db160a202649425.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"Speech to text Keyboard","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-202649297","url":"https://www.behance.net/gallery/202649297/Gun-Simulator","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/9f5515202649297.Y3JvcCw5ODMsNzY5LDE0OCww.png","title":"Gun Simulator","category":"App Design","kind":"mobile","desc":"Published mobile app UI/UX project."},
{"id":"behance-196046439","url":"https://www.behance.net/gallery/196046439/Promo-Video-for-Qibla-Finder","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/4b06c9196046439.Y3JvcCw5ODAsNzY3LDE5MSww.png","title":"Promo Video for Qibla Finder","category":"Video Ads","kind":"video","desc":"Published promotional video project."},
{"id":"behance-202774333","url":"https://www.behance.net/gallery/202774333/AI-chat-Keyboard","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/ecccc9202774333.Y3JvcCw4ODcsNjk0LDE4Miww.png","title":"AI chat Keyboard","category":"Video Ads","kind":"video","desc":"Published promotional video project."},
{"id":"behance-180591975","url":"https://www.behance.net/gallery/180591975/Flyers","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/e35788180591975.Y3JvcCwyODc2LDIyNTAsNjQsMA.jpg","title":"Flyers","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-179882253","url":"https://www.behance.net/gallery/179882253/WYANG-Brand-Identity","cover":"https://mir-s3-cdn-cf.behance.net/projects/404/e4c7fe179882253.Y3JvcCw4MDgsNjMyLDAsMA.jpg","title":"WYANG Brand Identity","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-175479065","url":"https://www.behance.net/gallery/175479065/Dental-Social-Media-Post","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/4ae1b3175479065.Y3JvcCwxMDE3LDc5NiwxMzAsMA.jpg","title":"Dental Social Media Post","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-175484053","url":"https://www.behance.net/gallery/175484053/Travel-Social-Media-Post","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/b99fb3175484053.Y3JvcCwxMDE3LDc5NiwxMzAsMA.jpg","title":"Travel Social Media Post","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-175484545","url":"https://www.behance.net/gallery/175484545/Loan-Social-Media-Post","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/88e619175484545.Y3JvcCwxMDE3LDc5NiwxMzAsMA.jpg","title":"Loan Social Media Post","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-175478405","url":"https://www.behance.net/gallery/175478405/Beauty-Cream-Social-Media-Posts","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/ea58b6175478405.Y3JvcCwxMDE3LDc5NiwxMzAsMA.jpg","title":"Beauty Cream Social Media Posts","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-175483321","url":"https://www.behance.net/gallery/175483321/Food-Social-Media-Post","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/19010f175483321.Y3JvcCwxMDE3LDc5NiwxMzAsMA.jpg","title":"Food Social Media Post","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-175484923","url":"https://www.behance.net/gallery/175484923/Workout-Social-Media-Post","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/5b7593175484923.Y3JvcCwxMDE3LDc5NiwxMzAsMA.jpg","title":"Workout Social Media Post","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-180244887","url":"https://www.behance.net/gallery/180244887/Forest-Book-Cover","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/011fb5180244887.Y3JvcCwzODM1LDMwMDAsODUsMA.jpg","title":"Forest Book Cover","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-180244601","url":"https://www.behance.net/gallery/180244601/Lion-Book-Cover","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/b6f82f180244601.Y3JvcCwzODM1LDMwMDAsODUsMA.jpg","title":"Lion Book Cover","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-180244165","url":"https://www.behance.net/gallery/180244165/Hunted-House-Book-Cover","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/2471ff180244165.Y3JvcCwzODM1LDMwMDAsODUsMA.jpg","title":"Hunted House Book Cover","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."},
{"id":"behance-180591805","url":"https://www.behance.net/gallery/180591805/Posters","cover":"https://mir-s3-cdn-cf.behance.net/projects/808/8a0d7a180591805.Y3JvcCwyNTAwLDE5NTUsMCwyNA.jpg","title":"Posters","category":"Graphic Designing","kind":"graphic","desc":"Published graphic design project."}];
const workCategories=['UI UX Design','Graphic Designing','Video Editing','Animations'];
const uiCategories=['App Design','Website Design'];
const navSections=[['Work','#work'],['Services','#services'],['About','#about'],['Experience','#experience'],['Skills','#skills'],['Contact','#contact']];
const services=[['01','Product & UI/UX design','Mobile apps · Web design · Prototyping'],['02','Graphic & brand design','Visual identity · Campaign graphics · Art direction'],['03','Motion & Lottie','Micro-interactions · Animated assets · Motion graphics'],['04','Video advertising','Google video ads · Editing · Creative storytelling']];
function Arrow(){return <span aria-hidden="true">↗</span>}
function ProjectCover({project}){return <div className="project-media"><img src={project.cover} alt={project.title+' — original Behance project cover'} loading="lazy" width="808" height="632"/>{project.kind==='video'&&<span className="project-play" aria-hidden="true">▶</span>}</div>}
export default function Page(){
const [theme,setTheme]=useState('dark'),[menu,setMenu]=useState(false),[filter,setFilter]=useState('UI UX Design'),[uiFilter,setUiFilter]=useState('App Design'),[activeSection,setActiveSection]=useState(''),[detail,setDetail]=useState(null),[intro,setIntro]=useState(true),[brief,setBrief]=useState(''),[sent,setSent]=useState(false),[progress,setProgress]=useState(0); const reduce=useReducedMotion(); const cursor=useRef(null);
useEffect(()=>{const stored=localStorage.getItem('ud-theme');if(stored)setTheme(stored)},[]);
useLayoutEffect(()=>{
 const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(prefersReduced){setIntro(false);return;}
 const ctx=gsap.context(()=>{
  gsap.set('.intro-mark .intro-letter',{yPercent:115,rotate:8});
  gsap.set('.intro-track-fill',{scaleX:0,transformOrigin:'left'});
  gsap.set('.intro-wordmark',{opacity:0,y:8});
  gsap.set('.hero-visual',{opacity:0});
  gsap.set('.portrait-wrap',{clipPath:'inset(100% 0% 0% 0% round 22px)'});
  gsap.set('.portrait-image',{scale:1.11});
  gsap.set('.hero-name-letter',{yPercent:120,rotate:7});
  gsap.set('.hero-reveal',{opacity:0,y:22});
  gsap.set('.experience,.portrait-meta,.hero-orbit',{opacity:0,y:24});
  gsap.set('.hero-foot',{opacity:0,y:12});
  const tl=gsap.timeline({defaults:{ease:'power3.out'}});
  tl.to('.intro-mark .intro-letter',{yPercent:0,rotate:0,duration:.58,stagger:.08},0)
    .to('.intro-wordmark',{opacity:1,y:0,duration:.35},.24)
    .to('.intro-track-fill',{scaleX:1,duration:.73,ease:'power2.inOut'},.12)
    .to('.intro-inner',{opacity:0,y:-35,duration:.32,ease:'power2.in'},.83)
    .to('.intro',{clipPath:'inset(0% 0% 100% 0%)',duration:.57,ease:'power4.inOut'},.94)
    .call(()=>setIntro(false),null,1.52)
    .addLabel('portrait',1.53)
    .to('.hero-visual',{opacity:1,duration:.24},'portrait')
    .to('.portrait-wrap',{clipPath:'inset(0% 0% 0% 0% round 22px)',duration:.88,ease:'power4.inOut'},'portrait')
    .to('.portrait-image',{scale:1,duration:1.1,ease:'power3.out'},'portrait')
    .to('.hero-orbit',{opacity:1,y:0,duration:.7},'portrait+=.32')
    .to('.hero-name-letter',{yPercent:0,rotate:0,duration:.66,stagger:.055,ease:'power4.out'},'portrait+=.40')
    .to('.hero-reveal',{opacity:1,y:0,duration:.62,stagger:.12},'portrait+=.72')
    .to('.experience,.portrait-meta',{opacity:1,y:0,duration:.55,stagger:.12},'portrait+=.82')
    .to('.hero-foot',{opacity:1,y:0,duration:.52},'portrait+=1.18');
 });
 return()=>ctx.revert();
},[]);
useEffect(()=>{
 if(window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches)return;
 const area=document.querySelector('.hero');const aura=document.querySelector('.hero-ambient');
 if(!area||!aura)return;
 const xTo=gsap.quickTo(aura,'x',{duration:.8,ease:'power3.out'}),yTo=gsap.quickTo(aura,'y',{duration:.8,ease:'power3.out'});
 const move=e=>{const r=area.getBoundingClientRect();xTo(((e.clientX-r.left)/r.width-.5)*65);yTo(((e.clientY-r.top)/r.height-.5)*45)};
 const reset=()=>{xTo(0);yTo(0)};
 area.addEventListener('pointermove',move);area.addEventListener('pointerleave',reset);
 return()=>{area.removeEventListener('pointermove',move);area.removeEventListener('pointerleave',reset);gsap.killTweensOf(aura)};
},[]);
useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('ud-theme',theme)},[theme]);
useEffect(()=>{
 let frame=0;
 const tick=()=>{
  frame=0;
  const maxScroll=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  setProgress(window.scrollY/maxScroll);
  const marker=Math.min(240,innerHeight*.29);
  let current='';
  for(const [,href] of navSections){const el=document.getElementById(href.slice(1));if(el&&el.getBoundingClientRect().top<=marker)current=href;}
  if(window.scrollY>0&&maxScroll-window.scrollY<24)current='#contact';
  setActiveSection(current);
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(tick)};
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule);window.addEventListener('hashchange',schedule);
 const observer=new ResizeObserver(schedule);observer.observe(document.querySelector('main'));
 tick();
 return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('hashchange',schedule);observer.disconnect();if(frame)cancelAnimationFrame(frame)};
},[]);
useEffect(()=>{if(reduce||window.matchMedia('(prefers-reduced-motion: reduce)').matches){return}gsap.registerPlugin(ScrollTrigger);let ctx=gsap.context(()=>{gsap.utils.toArray('.reveal').forEach(el=>setupReveal(el));gsap.to('.hero',{opacity:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'bottom 42%',end:'bottom 9%',scrub:true}});gsap.to('.hero-photo',{yPercent:7,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})});const move=e=>{if(cursor.current){cursor.current.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';cursor.current.style.opacity='1'}};window.addEventListener('pointermove',move);return()=>{ctx.revert();window.removeEventListener('pointermove',move)}},[reduce]);
useEffect(()=>{if(reduce||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;gsap.registerPlugin(ScrollTrigger);const ctx=gsap.context(()=>{gsap.utils.toArray('.reveal-card').forEach(el=>setupReveal(el,el.parentElement));});const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());return()=>{cancelAnimationFrame(frame);ctx.revert()}},[filter,uiFilter,reduce]);
useEffect(()=>{if(!detail)return;const key=e=>{if(e.key==='Escape')setDetail(null)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[detail]);
const filtered=groups.filter(x=>filter==='UI UX Design'?x.category===uiFilter:filter==='Video Editing'?x.category==='Video Ads':x.category===filter);
async function copyBrief(){try{await navigator.clipboard.writeText(brief);setSent(true)}catch{setSent(false)}}
return <>
<div className="cursor" ref={cursor}/><div className="progress" style={{transform:'scaleX('+progress+')'}}/>
<>{intro&&<div className="intro" aria-hidden="true"><div className="intro-inner"><div className="intro-mark"><span className="intro-letter">U</span><span className="intro-letter">D</span><span className="intro-letter intro-dot">.</span></div><div className="intro-track"><div className="intro-track-fill"/></div><div className="intro-wordmark">UMER DRAZ</div></div></div>}<noscript><style>{".intro{display:none!important}"}</style></noscript></>
<header className="nav"><a href="#home" className="brand" aria-label="Umer Draz home"><span className="monogram">UD<span>.</span></span><span className="brandname">umer draz</span></a><nav className={menu?'navlinks open':'navlinks'} aria-label="Main navigation">{navSections.map(([x,y])=><a key={x} href={y} className={activeSection===y?'nav-active':''} aria-current={activeSection===y?'location':undefined} onClick={()=>{setActiveSection(y);setMenu(false)}}>{x}</a>)}</nav><div className="nav-actions"><button className="theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' theme'}>{theme==='dark'?'☼':'☾'}</button><button className="menu" aria-expanded={menu} aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?'✕':'☰'}</button><a href="#contact" className="nav-cta">Let's talk <Arrow/></a></div></header>
<main id="home">
<section className="hero shell" aria-label="Introduction">
<div className="hero-ambient" aria-hidden="true"/>
<div className="hero-copy">
 <div className="availability hero-reveal"><span/> Open to projects & opportunities</div>
 <h1 className="hero-name" aria-label="Umer Draz"><span className="hero-name-line" aria-hidden="true">{'Umer'.split('').map((letter,i)=><span className="hero-name-letter" key={i}>{letter}</span>)}</span><span className="hero-name-line hero-name-accent" aria-hidden="true">{'Draz.'.split('').map((letter,i)=><span className="hero-name-letter" key={i}>{letter}</span>)}</span></h1>
 <div className="hero-bottom">
  <p className="hero-role hero-reveal">UI/UX &amp; Visual Designer</p>
  <p className="hero-intro hero-reveal">I design intuitive digital experiences, expressive visuals and motion that make an impact.</p>
  <div className="actions hero-reveal"><a className="primary hero-button" href="#work">Explore my work <Arrow/></a><a className="subtle" href="#contact">Get in touch <Arrow/></a></div>
 </div>
</div>
<div className="hero-visual">
 <div className="hero-orbit" aria-hidden="true"><i/><i/><i/></div>
 <div className="portrait-wrap"><div className="portrait-image"><img className="hero-photo" src="/hero.png" alt="Professional portrait of Umer Draz" fetchPriority="high" loading="eager"/></div><div className="portrait-shade"/><div className="portrait-caption portrait-meta"><small>UI/UX · VISUAL · MOTION</small></div></div>
 <div className="experience"><strong>3</strong><span>years of<br/>creative experience</span></div>
</div>
<div className="hero-foot"><span>BASED IN PAKISTAN · WORKING WORLDWIDE</span><a href="#work">SCROLL TO EXPLORE <span>↓</span></a></div>
</section>
<div className="marquee" aria-label="Design disciplines"><div>{['UI/UX DESIGN','✳','GRAPHIC DESIGN','✳','MOTION DESIGN','✳','VIDEO CREATIVE','✳','UI/UX DESIGN','✳','GRAPHIC DESIGN','✳','MOTION DESIGN','✳','VIDEO CREATIVE','✳'].map((s,i)=><span key={i}>{s}</span>)}</div></div>
<section id="work" className="section shell">
<div className="section-top reveal"><div><p className="eyebrow">WORK & EXPLORATION</p><h2>Ideas made <em>visible.</em></h2></div><a className="outline" href={BE} target="_blank" rel="noreferrer">View Behance portfolio <Arrow/></a></div>
<p className="section-desc reveal">Explore my published work by discipline.</p>
<div className="filters work-filters reveal" role="group" aria-label="Work category">{workCategories.map(x=><button key={x} aria-pressed={filter===x} className={filter===x?'active':''} onClick={()=>setFilter(x)}>{x}</button>)}</div>
{filter==='UI UX Design'&&<div className="work-subfilters" role="group" aria-label="UI UX Design category">{uiCategories.map(x=><button key={x} aria-pressed={uiFilter===x} className={uiFilter===x?'active':''} onClick={()=>setUiFilter(x)}>{x}</button>)}</div>}
<div className="work-gallery-heading"><h3>{filter==='UI UX Design'?uiFilter:filter}</h3>{filtered.length>0&&<span>{filtered.length} {filtered.length===1?'project':'projects'}</span>}</div>
{filtered.length>0?<motion.div layout className="gallery"><AnimatePresence mode="popLayout">{filtered.map(g=><motion.div layout key={g.id} initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.96}} transition={{duration:reduce?0:.3}} className="project-shell"><button className={'project reveal-card '+g.kind} onClick={()=>setDetail(g)}><ProjectCover project={g}/><div className="project-info"><div><small>{g.category==='Video Ads'?'Video Editing · Ad creative':g.category}</small><h3>{g.title}</h3></div><span className="project-arrow"><Arrow/></span></div></button></motion.div>)}</AnimatePresence></motion.div>:<motion.div className="work-empty" key={filter} initial={reduce?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:.3}}><p>More {filter==='Animations'?'animation':'graphic design'} projects will be added here. Explore my full portfolio on Behance.</p><a className="outline" href={BE} target="_blank" rel="noreferrer">View Behance portfolio</a></motion.div>}
</section>
<section id="services" className="section services shell"><div className="reveal"><p className="eyebrow">WHAT I DO</p><h2>From concept<br/>to <em>experience.</em></h2></div><div className="service-list">{services.map(([n,t,d])=><div className="service reveal" key={n}><span className="service-num">{n}</span><div><h3>{t}</h3><p>{d}</p></div><span className="service-arrow">✳</span></div>)}</div></section>
<section id="about" className="section about shell"><div className="about-photo reveal"><img src="/about.png" alt="Umer Draz in a professional suit"/><span>Behind the design.</span></div><div className="about-copy reveal"><p className="eyebrow">ABOUT ME</p><h2>Curiosity.<br/>Craft. <em>Care.</em></h2><p>I'm Umer, a multidisciplinary UI/UX and graphic designer with three years of experience. I bring together thoughtful interfaces, visual design and motion to create memorable digital experiences.</p><p>My goal is simple: make design intuitive, engaging and meaningful — whether it's a mobile app, a website, an animation or an advertising creative.</p><div className="about-stat"><strong>3 years</strong><span>Design experience</span></div></div></section>
<section id="experience" className="section career shell" aria-labelledby="career-title">
<div className="career-heading reveal"><p className="eyebrow">PROFESSIONAL EXPERIENCE</p><h2 id="career-title">Experience built<br/>through <em>design.</em></h2><p>Crafting user-friendly digital experiences, visual content and motion in a collaborative professional environment.</p></div>
<div className="career-grid">
<div className="career-timeline reveal"><article className="career-role">
<div className="career-role-top"><div><h3>NineSol Technologies</h3><p className="career-position">UI/UX Designer</p></div><div className="career-dates"><time dateTime="2023-10-19">Oct 19, 2023</time> — <time dateTime="2026-11-06">Nov 6, 2026</time><span>Islamabad, Pakistan</span></div></div>
<ul><li>Designed intuitive, user-friendly UI/UX solutions for digital projects.</li><li>Created engaging visual content with a strong attention to detail.</li><li>Edited high-quality animations for a range of projects.</li><li>Collaborated with team members to deliver work efficiently and meet deadlines.</li></ul>
<div className="career-skills"><span>UI/UX Design</span><span>Visual Design</span><span>Motion &amp; Animation</span></div>
</article></div>
<figure className="career-document reveal"><a className="career-letter" href="/documents/ninesol-experience-letter-redacted.webp" target="_blank" rel="noreferrer" aria-label="Open NineSol experience letter in full size (new tab)"><img src="/documents/ninesol-experience-letter-redacted.webp" alt="NineSol Technologies experience letter for Umer Draz, with personal identification number redacted" width="844" height="1184" loading="lazy"/><span className="career-open">View full letter <Arrow/></span></a><figcaption><div><strong>Experience letter</strong><span>Issued by NineSol Technologies · Personal ID redacted</span></div><a className="outline" href="/documents/ninesol-experience-letter-redacted.webp" target="_blank" rel="noreferrer">Open <Arrow/></a></figcaption></figure>
</div></section>
<section id="skills" className="section expertise shell" aria-labelledby="expertise-title">
<div className="section-top reveal"><div><p className="eyebrow">DESIGN EXPERTISE</p><h2 id="expertise-title">A versatile<br/><em>creative skillset.</em></h2></div><p className="expertise-intro">From the first interface concept to graphics, animation and final video deliverables.</p></div>
<div className="expertise-grid">
{[
['⌘','Product & UX','Understanding and designing the experience.',['UI/UX Design','User Flows','Wireframing','Prototyping']],
['◫','UI & Visual Design','Making experiences clear and compelling.',['Mobile App Design','Website Design','Responsive UI','Visual Hierarchy','Graphic Design','Visual Identity']],
['◈','Motion & Video','Making digital experiences move.',['Lottie Animation','Micro-interactions','Motion Graphics','Video Editing','Google Video Ads']],
['✳','Creative Collaboration','Delivering thoughtful work with a team.',['Team Collaboration','Problem Solving','Attention to Detail','Project Delivery']]
].map(([icon,title,desc,skills])=><article className="expertise-card reveal" key={title}><span className="expertise-symbol" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{desc}</p><div className="expertise-tags">{skills.map(skill=><span key={skill}>{skill}</span>)}</div></article>)}
</div>
<div className="toolkit-heading reveal"><p className="eyebrow">CREATIVE TOOLKIT</p><h3>My everyday design tools.</h3></div>
<div className="toolkit-grid">
{[
['figma','Figma','Interface & prototyping'],
['photoshop','Adobe Photoshop','Image & visual design','Ps'],
['illustrator','Adobe Illustrator','Vector & brand design','Ai'],
['aftereffects','Adobe After Effects','Motion & Lottie','Ae'],
['premiere','Adobe Premiere Pro','Video editing','Pr']
].map(([id,name,desc,letters],i)=><article className={'toolkit-card reveal toolkit-'+id} key={id} style={{'--tool-delay':i*.2+'s'}}><div className="toolkit-icon-wrap"><div className={'toolkit-icon '+id} aria-hidden="true">{id==='figma'?<span className="figma-mark"><i/><i/><i/><i/><i/></span>:letters}</div></div><h4>{name}</h4><p>{desc}</p></article>)}
</div></section>
<section id="contact" className="section contact shell"><div className="contact-copy reveal"><p className="eyebrow">LET'S MAKE SOMETHING</p><h2>Have an idea?<br/><em>Let's talk.</em></h2><p>Available for international freelance collaborations and full-time design opportunities.</p><div className="contact-methods"><a href={'mailto:'+EMAIL} className="contact-link"><span className="contact-symbol" aria-hidden="true">✉</span><span><small>EMAIL</small><strong>{EMAIL}</strong></span><Arrow/></a><a href={'tel:'+PHONE} className="contact-link"><span className="contact-symbol" aria-hidden="true">☎</span><span><small>PHONE</small><strong>+92 304 1716213</strong></span><Arrow/></a></div><div className="social-connect"><a className="outline" href={BE} target="_blank" rel="noreferrer"><span className="social-mark behance-mark" aria-hidden="true">Bē</span> Connect on Behance</a><a className="outline" href={LI} target="_blank" rel="noreferrer"><span className="social-mark linkedin-mark" aria-hidden="true">in</span> Connect on LinkedIn</a></div></div><form className="contact-form reveal" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);setBrief('Hi Umer,\n\nMy name is '+f.get('name')+'.\nEmail: '+f.get('email')+'\nInterested in: '+f.get('service')+'\n\n'+f.get('message'));setSent(false)}}><h3>Tell me about your project</h3><label>Your name<input name="name" required placeholder="Name"/></label><label>Email<input type="email" name="email" required placeholder="you@company.com"/></label><label>Interested in<select name="service"><option>UI/UX design</option><option>Website design</option><option>Graphic design</option><option>Lottie animation</option><option>Google video ads</option><option>Full-time opportunity</option><option>Other</option></select></label><label>Project details<textarea name="message" required rows="4" placeholder="Tell me what you have in mind…"/></label><button className="primary" type="submit">Prepare inquiry <Arrow/></button><p className="form-note">Prepare your inquiry, then open your email app to send it directly to Umer.</p>{brief&&<div className="inquiry"><textarea aria-label="Your prepared inquiry" value={brief} onChange={e=>setBrief(e.target.value)} rows="6"/><div className="actions"><button type="button" className="outline" onClick={copyBrief}>{sent?'Copied!':'Copy inquiry'}</button><a href={mailLink(brief)} className="primary">Open email draft <Arrow/></a></div></div>}</form></section>
</main><footer className="footer shell"><a className="monogram" href="#home">UD<span>.</span></a><span>© {new Date().getFullYear()} Umer Draz</span><a href={BE} target="_blank" rel="noreferrer">Behance <Arrow/></a><a href={LI} target="_blank" rel="noreferrer">LinkedIn <Arrow/></a><a href="#home">Back to top ↑</a></footer>
<AnimatePresence>{detail&&<motion.div className="modal-bg" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setDetail(null)}><motion.section role="dialog" aria-modal="true" aria-label={detail.title} className="modal" initial={{y:24,opacity:0}} animate={{y:0,opacity:1}} exit={{y:24,opacity:0}} onClick={e=>e.stopPropagation()}><button className="close" autoFocus aria-label="Close details" onClick={()=>setDetail(null)}>✕</button><ProjectCover project={detail}/><div className="modal-copy"><p className="eyebrow">{detail.category} · Published work</p><h2>{detail.title}</h2><p>{detail.desc}</p><a className="primary" href={detail.url} target="_blank" rel="noreferrer">{detail.kind==='video'?'Watch video on Behance':'View full project on Behance'} <Arrow/></a>{detail.artwork&&<div className="case-artwork">{detail.artwork.map((img,i)=><img src={img} alt={detail.title+' — project artwork '+(i+1)} key={img} loading="lazy"/>)}</div>}</div></motion.section></motion.div>}</AnimatePresence>
</>
}
