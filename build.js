const fs=require('node:fs')
const {createElement:h}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {email,github,linkedin,resume,projects,leadership,schools}=require('./content')
const link=(href,label,cls='')=>h('a',{href,className:cls,download:href===resume||undefined},label)
const {Project,Campus,Skills,Experience}=require('./sections')
const nav=['Home','About','Education','Experience','Skills','Projects','Leadership','Contact']
const socials=()=>h('div',{className:'links'},link(linkedin,'LinkedIn ↗'),link(github,'GitHub ↗'))
// Apply the saved palette before the stylesheet loads to avoid a flash on return visits.
function themeSetup(){
 const root=document.documentElement
 const key='portfolio-theme'
 try{if(localStorage.getItem(key)==='dark') root.dataset.theme='dark'}catch{}
 document.addEventListener('DOMContentLoaded',()=>{
  const button=document.querySelector('.theme')
  function apply(dark){
   root.dataset.theme=dark?'dark':'light'
   button.setAttribute('aria-checked',String(dark))
  }
  apply(root.dataset.theme==='dark')
  button.hidden=false
  button.addEventListener('click',()=>{
   apply(root.dataset.theme!=='dark')
   try{localStorage.setItem(key,root.dataset.theme)}catch{}
  })
  window.addEventListener('storage',e=>{if(e.key===key) apply(e.newValue==='dark')})
 })
}
function ThemeSwitch(){
 const icon=d=>h('svg',{width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d}))
 return h('button',{type:'button',className:'theme',role:'switch','aria-label':'Dark mode','aria-checked':false,hidden:true,title:'Switch between light and dark mode'},
 icon('M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5'),
 icon('M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z'))
}
function Header(){
 return h('header',null,h(ThemeSwitch),
 h('nav',{'aria-label':'Main'},...nav.map(n=>link('#'+n.toLowerCase(),n))),
 link(resume,'Resume ↓','download'))
}
function Intro(){
 return h('section',{className:'intro','aria-label':'Introduction'},
 h('div',null,h('div',{className:'status'},'Open to summer 2027 internships'),
 h('div',{className:'hello'},'Hello ',h('span',{'aria-hidden':true},'👋')),h('h1',null,'Bandavya',h('br'), 'Devireddy'),
 h('h2',null,'Data science & software engineering'),
 h('p',null,'I’m a master’s student in Data Science at Columbia University. Before Columbia, I spent two years at Citi building banking applications and data pipelines.'),
 h('div',{className:'actions'},link('#projects','View projects ↓','button'),socials())),
 h(Campus))
}
function Rows({items}){
 return h('div',null,...items.map(([date,org,role,body])=>h('article',{className:'row'},h('small',null,date),h('div',null,h('h3',null,org),h('strong',null,role),h('p',null,body)))))
}
function Section({name,children}){
 return h('section',{id:name.toLowerCase()},h('h2',null,name==='Projects'?'Selected projects':name),children)
}
function App(){
 return h('html',{lang:'en'},h('head',null,h('meta',{charSet:'utf-8'}),h('meta',{name:'viewport',content:'width=device-width, initial-scale=1'}),
 h('title',null,'Bandavya Devireddy | Data Science & Software Engineering'),
 h('meta',{name:'description',content:'Columbia MS Data Science student and former Citi Technology Officer. Explore Bandavya Devireddy’s data engineering, machine learning and software projects.'}),
 h('script',{dangerouslySetInnerHTML:{__html:'('+themeSetup.toString()+')()'}}),h('link',{rel:'stylesheet',href:'style.css'})),
 h('body',{id:'home'},link('#main','Skip to content','skip'),h(Header),
 h('main',{id:'main'},h(Intro),
 h(Section,{name:'About'},h('div',null,
 h('p',null,'I studied Computer Science at NIT Trichy. At Citi, I worked first on the applications banking teams used and later on the pipelines that supplied data to global systems.'),
 h('p',null,'That experience drew me to the analytical side of data engineering. I became interested in how the quality of the underlying data affects the patterns we identify and the conclusions we draw. At Columbia, I’m exploring those questions through coursework in probability, statistics, and natural language processing.'),
 h('p',null,'My current interests are data science, data engineering, and applied AI. I’m also open to software engineering roles.'),
 h('details',{className:'aside'},h('summary',null,'Outside of work'),h('p',null,'I hold a second-degree black belt in taekwondo. In my free time, I enjoy mystery and crime novels, puzzles, and strategy games, especially chess and Catan.')))),
 h(Section,{name:'Education'},h(Rows,{items:schools})),
 h(Section,{name:'Experience'},h(Experience)),
 h(Section,{name:'Skills'},h(Skills)),
 h(Section,{name:'Projects'},h('div',{className:'grid'},...projects.map((item,index)=>h(Project,{item,index})))),
 h(Section,{name:'Leadership'},h('div',null,h('h3',null,'NIT Trichy'),...leadership.map(([,role,group,body])=>h('article',{className:'company'},h('h4',null,role,' | ',group),h('p',null,body))))),
 h(Section,{name:'Contact'},h('div',null,h('p',null,'I’m available for summer 2027 internships. For opportunities or questions about my work, please reach me by email or LinkedIn.'),link('mailto:'+email,email,'email'),socials(),link(resume,'Download resume ↓','repo')))),
 h('footer',null,'© 2026 Bandavya Devireddy',link('#home','Back to top ↑'))))
}
fs.cpSync('public','dist',{recursive:true})
fs.writeFileSync('dist/library.svg',require('./drawing'))
fs.writeFileSync('dist/index.html','<!doctype html>'+renderToStaticMarkup(h(App)))

const evening=require('./drawing').replaceAll('#214eac','#adcaff').replaceAll('#faf9f6','#193460')
 .replace('<defs>', '<rect width="620" height="440" rx="22" fill="#122448" stroke="none"/><defs>')
 .replace('</svg>', '<g fill="#ffe4a4" stroke="none"><path d="M505 36a22 22 0 1 0 22 29A24 24 0 0 1 505 36Z"/>'+
 Array.from({length:32},(_,i)=>'<circle cx="'+(34+i*127%550)+'" cy="'+(15+i*47%112)+'" r="'+(i%3?1:1.7)+'"/>').join('')+
 [69,111,489,531].map(x=>'<rect x="'+x+'" y="265" width="16" height="52"/>').join('')+'</g></svg>')
fs.writeFileSync('dist/evening.svg',evening)
