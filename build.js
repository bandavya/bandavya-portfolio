const fs=require('node:fs')
const {createElement:h}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {email,github,linkedin,resume,projects,jobs,leadership,schools}=require('./content')
const link=(href,label,cls='')=>h('a',{href,className:cls,download:href===resume||undefined},label)
const nav=['Projects','Experience','Leadership','About','Education','Contact']
const socials=()=>h('div',{className:'links'},link(linkedin,'LinkedIn ↗'),link(github,'GitHub ↗'))
function Header(){
 return h('header',null,link('#home','BD.','logo'),
 h('nav',{'aria-label':'Main'},...nav.map(n=>link('#'+n.toLowerCase(),n))),
 link(resume,'Resume ↓','download'))
}
function Intro(){
 return h('section',{className:'intro','aria-label':'Introduction'},
 h('div',null,h('div',{className:'status'},'Open to summer 2027 internships'),
 h('h1',null,'Bandavya',h('br'), 'Devireddy'),
 h('h2',null,'Data scientist & software engineer'),
 h('p',null,'I’m studying data science at Columbia University. Previously, as a Technology Officer at Citi, I built data pipelines and automated reporting.'),
 h('div',{className:'actions'},link('#projects','View projects ↓','button'),socials())),
 h('figure',null,h('img',{src:'library.svg',width:620,height:440,alt:'Line drawing inspired by Low Memorial Library at Columbia University'}),h('figcaption',null,'Low Memorial Library   /   New York, NY')))
}
function Project({item,index}){
 const [name,field,title,body,stack,repo]=item
 return h('article',{className:'project'},h('div',{className:'label'},'0'+(index+1)+'   /   '+field),
 h('h3',null,name),h('strong',null,title),body&&h('p',null,body),stack&&h('small',null,stack),
 repo&&link(github+'/'+repo,'View on GitHub ↗','repo'))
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
 h('link',{rel:'stylesheet',href:'style.css'})),
 h('body',{id:'home'},link('#main','Skip to content','skip'),h(Header),
 h('main',{id:'main'},h(Intro),h(Section,{name:'Projects'},h('div',{className:'grid'},...projects.map((item,index)=>h(Project,{item,index})))),
 h(Section,{name:'Experience'},h(Rows,{items:jobs})),
 h(Section,{name:'Leadership'},h(Rows,{items:leadership})),
 h(Section,{name:'About'},h('div',null,h('p',null,'At Citi, I moved from building interfaces for banking teams to managing the data behind them. I’m interested in both ends of that process, from checking what enters a pipeline to deciding how a person should see a model’s predictions.'),
 h('p',null,'At Columbia, I’m studying natural language processing, probability and statistics. I’m looking for internships in data science, data engineering, applied AI and machine learning, or software engineering.'),
 h('strong',null,'Tools I use'),h('p',null,'Python, SQL, PySpark, Hive, scikit-learn, React, Node.js and AWS.'))),
 h(Section,{name:'Education'},h(Rows,{items:schools})),
 h(Section,{name:'Contact'},h('div',null,link('mailto:'+email,email,'email'),socials(),link(resume,'Download resume ↓','repo')))),
 h('footer',null,'© 2026 Bandavya Devireddy',link('#home','Back to top ↑'))))
}
fs.cpSync('public','dist',{recursive:true})
fs.writeFileSync('dist/library.svg',require('./drawing'))
fs.writeFileSync('dist/index.html','<!doctype html>'+renderToStaticMarkup(h(App)))
