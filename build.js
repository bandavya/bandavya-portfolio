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
 return h('header',null,h('a',{className:'brand',href:'#home','aria-label':'Bandavya Devireddy home'},h('img',{src:'favicon.svg',alt:'BD',width:44,height:44})),
 h('nav',{'aria-label':'Main'},...nav.map(n=>link('#'+n.toLowerCase(),n))),
 h('div',{className:'controls'},h(ThemeSwitch),link(resume,'Resume ↓','download')))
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
const site='https://bandavya-portfolio.vercel.app/'
const description='Bandavya Devireddy is a Data Science master’s student at Columbia University and a former Technology Analyst at Citi with experience in software development and data engineering.'
function App(){
 return h('html',{lang:'en'},h('head',null,h('meta',{charSet:'utf-8'}),h('meta',{name:'viewport',content:'width=device-width, initial-scale=1'}),
 h('title',null,'Bandavya Devireddy | Data Science & Software Engineering'),
 h('meta',{name:'description',content:description}),
 h('link',{rel:'icon',type:'image/svg+xml',href:'favicon.svg'}),
 ...Object.entries({'og:type':'website','og:title':'Bandavya Devireddy | Data Science & Software Engineering','og:description':description,'og:url':site,'og:image':site+'portfolio.jpg','og:image:alt':'Bandavya Devireddy, Data Science and Software Engineering, with an illustration of Low Library'}).map(([property,content])=>h('meta',{property,content})),
 h('meta',{name:'twitter:card',content:'summary_large_image'}),
 h('script',{dangerouslySetInnerHTML:{__html:'('+themeSetup.toString()+')()'}}),h('link',{rel:'stylesheet',href:'style.css'})),
 h('body',{id:'home'},link('#main','Skip to content','skip'),h(Header),
 h('main',{id:'main'},h(Intro),
 h(Section,{name:'About'},h('div',null,
 h('p',null,'At Citi, much of my work involved preparing data before it could be used for analysis. I checked that transfers from regional to global tables were complete and that confidential fields were excluded. Over time, I became increasingly interested in what happened after the data arrived and how it was used to make decisions.'),
 h('p',null,'I studied Computer Science at NIT Trichy and spent two years at Citi working on banking applications and data pipelines. I’m now pursuing my master’s in Data Science at Columbia University, where my coursework includes probability, statistics, and natural language processing.'),
 h('p',null,'I’m particularly interested in data science, data engineering, and applied AI. I’m also open to software engineering opportunities.'),
 h('details',{className:'aside'},h('summary',null,'Outside of work'),h('p',null,'I hold a second-degree black belt in taekwondo. In my free time, I enjoy mystery and crime novels, puzzles, and strategy games, especially chess and Catan.')))),
 h(Section,{name:'Education'},h(Rows,{items:schools})),
 h(Section,{name:'Experience'},h(Experience)),
 h(Section,{name:'Skills'},h(Skills)),
 h(Section,{name:'Projects'},h('div',{className:'grid'},...projects.slice(0,4).map((item,index)=>h(Project,{item,index}))),
 h('details',{className:'more'},h('summary',null,'More projects (3)'),h('div',{className:'grid'},...projects.slice(4).map((item,index)=>h(Project,{item,index:index+4}))))),
 h(Section,{name:'Leadership'},h('div',null,h('h3',null,'Columbia University'),h('p',null,'Volunteer | DSI Student Council'),h('h3',null,'NIT Trichy'),...leadership.map(([,role,group,body])=>h('article',{className:'company'},h('h4',null,role,' | ',group),h('p',null,body))))),
 h(Section,{name:'Contact'},h('div',null,h('p',null,'I’m available for summer 2027 internships. For opportunities or questions about my work, send a message below or reach me by email or LinkedIn.'),link('mailto:'+email,email,'email'),socials(),link(resume,'Download resume ↓','repo'),
 h('form',{action:'/api/contact',method:'post',id:'message-form'},
 h('label',null,'Name',h('input',{name:'name',required:true,maxLength:100,autoComplete:'name'})),
 h('label',null,'Email',h('input',{type:'email',name:'email',required:true,maxLength:254,autoComplete:'email'})),
 h('input',{name:'website',hidden:true,autoComplete:'off',tabIndex:-1}),
 h('label',null,'Message',h('textarea',{name:'message',rows:5,required:true,maxLength:3000})),
 h('button',{className:'button',type:'submit'},'Send message'),
 h('output',{role:'status','aria-live':'polite'})),h('script',{src:'contact.js',defer:true})))),
 h('footer',null,'© 2026 Bandavya Devireddy',link('#home','Back to top ↑'))))
}
fs.cpSync('public','dist',{recursive:true})
fs.writeFileSync('dist/library.svg',require('./drawing'))
fs.writeFileSync('dist/index.html','<!doctype html>'+renderToStaticMarkup(h(App)))

const evening=require('./drawing').replaceAll('#214eac','#adcaff').replaceAll('#faf9f6','#193460')
 .replace('<defs>', '<rect width="620" height="440" rx="22" fill="#122448" stroke="none"/><defs>')
 .replace('<path d="M0 3L3 0"', '<rect width="3" height="3" fill="#193460" stroke="none"/><path d="M0 3L3 0"')
 // Light the existing facade windows before painting the foreground trees.
 .replace(/<rect x="(67|109|487|529)" y="263" width="20" height="57" fill="url[(]#hatch[)]"\/>/g,
  (_,x)=>'<rect x="'+x+'" y="263" width="20" height="57" fill="#193460"/>'+
   '<g transform="translate('+x+' 263)"><rect x="2" y="2" width="16" height="53" fill="#ffe4a4" stroke="none"/><path d="M10 2V55M2 19H18M2 37H18" stroke="#193460" stroke-width="1.3"/></g>')
 .replace('</svg>', '<g fill="#ffe4a4" stroke="none"><path d="M505 36a22 22 0 1 0 22 29A24 24 0 0 1 505 36Z"/>'+
 Array.from({length:32},(_,i)=>'<circle cx="'+(34+i*127%550)+'" cy="'+(15+i*47%112)+'" r="'+(i%3?1:1.7)+'"/>').join('')+
 '</g></svg>')
fs.writeFileSync('dist/evening.svg',evening)
