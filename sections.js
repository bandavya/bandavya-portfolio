const {createElement:h}=require('react')
const {github}=require('./content')
const employers=[
 ['Citi','Pune, India',null,[
 ["Technology Analyst 2 · Wealth Management", "July 2025 – July 2026", "Managed data transfers from regional Hive tables to global tables. Prepared Parquet files, filtered confidential fields using metadata classifications, and verified data completeness before ingestion. Monitored and maintained over 150 AutoSys workflows."],
 ["Technology Analyst 1 · Commercial Banking", "July 2024 – July 2025", "Automated reporting and internal workflows in Python, reducing manual effort by approximately 85–90%. Contributed to the migration of three Java APIs to Python and added inline validation to React data tables."],
 ["Summer Technology Analyst", "May 2023 – July 2023", "Upgraded applications from Node.js 14 to 18, verified compatibility with React 18, and documented the migration process for future upgrades."]]],
 ['Ideal Solutions','Bangalore, India','May 2022 – July 2022',[
 ["Data Management Intern", null, "Completed practical exercises in data quality, governance, and lineage using Informatica, Collibra, Ab Initio, and Tableau. "]]]
]
function Experience(){
 return h('div',null,...employers.map(([company,city,period,roles])=>
  h('article',{className:'company'},h('h3',null,company),h('small',null,city,period && '  ·  '+period),
   h('ol',null,...roles.map(([role,dates,body])=>h('li',null,h('h4',null,role),dates&&h('small',null,dates),h('p',null,body)))))))
}
const skills=[
 ["Programming languages", ["Python", "SQL", "Java", "JavaScript", "C++"], "At Citi, I automated recurring reports in Python and contributed to the migration of three Java APIs to Python."],
 ["Data science and machine learning", ["Pandas", "NumPy", "scikit-learn", "TensorFlow", "Plotly"], "For FinPulse, I used Pandas to clean transaction records and scikit-learn to compare anomaly detection models on synthetic data."],
 ["Data engineering and databases", ["PySpark", "Apache Hive", "MySQL", "Oracle", "Snowflake", "Databricks"], "At Citi, I used metadata classifications to exclude confidential fields from regional Hive data before loading it into global tables."],
 ["Backend and development", ["FastAPI", "Flask", "React", "Node.js", "Streamlit"], "I integrated backend APIs into the React search interface for Synapse and built the FinPulse dashboard in Streamlit."],
 ["Cloud and tools", ["AWS (S3, Polly, Transcribe, CDK)", "Docker", "Git", "AutoSys", "Tableau"], "I used AWS CDK to package the Sound Along narration pipeline. The workflow processes new and revised passages while skipping unchanged files."]
]
function Skills(){
 return h('div',{className:'categories'},h('p',null,'Expand a category for examples from my work and projects.'),
 ...skills.map(([name,list,example])=>h('details',null,h('summary',null,h('span',{className:'category'},name),h('span',{className:'chips'},...list.map(item=>h('span',null,item)))),h('p',null,example))))
}
function Project({item,index}){
 const [name,field,description,stack,summary,detail,repo]=item
 return h('article',{className:'project'},
 h('div',{className:'label'},'0'+(index+1)+'   /   '+field),
 h('h3',null,name),h('p',null,description),h('small',null,stack),
 h('details',null,h('summary',null,summary),h('p',null,detail)),
 repo&&h('a',{href:github+'/'+repo,className:'repo','aria-label':name+' on GitHub'},'View on GitHub ↗'))
}
function Campus(){
 return h('figure',null,h('label',{className:'campus'},
 h('input',{type:'checkbox','aria-label':'Show Low Library at night'}),
 h('span',{className:'scene'},h('img',{src:'library.svg',width:620,height:440,alt:'Line drawing of Low Memorial Library'}),h('img',{src:'evening.svg',alt:'',className:'night',width:620,height:440})),
 h('span',{className:'switch','aria-hidden':true},h('span',null,'☼ Day'),h('span',null,'☾ Night'))),
 h('figcaption',null,'Low Memorial Library   /   New York, NY'))
}
module.exports={Experience,Skills,Project,Campus}

