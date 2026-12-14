const pdfFiles=["projects/Bharat-Electronics.pdf", "projects/Sip-Hydra.pdf", "projects/Life-Expectancy.pdf", "projects/Right-Angle-Industries.pdf", "projects/Iconic-Luxury-Gyms.pdf", "projects/Reliance-Industries.pdf", "projects/Career-Planning.pdf", "certificates/Statistics-Foundations-1-The-Basics.pdf", "certificates/Understanding-Capital-Markets.pdf", "certificates/CFI-Corporate-Finance-Foundations.pdf", "certificates/Supply-Chain-and-Operations-Management-Tips.pdf", "certificates/Accounting-Foundations.pdf", "certificates/Financial-Markets-Management-NSQF-Level-4.pdf", "certificates/Introduction-to-Marketing-Management-1.pdf", "certificates/Prompt-Engineering-for-Study-and-Work.pdf", "certificates/AI-Creativity.pdf", "certificates/AI-Powered-Cybersecurity.pdf", "certificates/Design-Thinking-UX-UI-Fundamentals.pdf", "certificates/AI-in-Spreadsheets.pdf", "certificates/Information-Media-Literacy.pdf", "certificates/Agentic-AI.pdf", "certificates/Entrepreneurship-Innovation.pdf", "certificates/Responsible-AI-and-Ethics.pdf", "certificates/AI-Literacy-Essentials.pdf", "certificates/AI-for-Productivity.pdf", "certificates/AI-for-Career-Readiness.pdf"]
function downloadLink(n,title){
 const path=pdfFiles[n]
 return `<a class="pdf" href="${path}" download="${path.split('/').pop()}" aria-label="Download PDF for ${title}"><svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>Download PDF</a>`
}
const certificateEntries=Object.entries(certificates).flatMap(([issuer,titles])=>titles.map(title=>({title,issuer})))
const specialties=[
 ['Finance & Accounting',[8,9,11,12]],
 ['Artificial Intelligence',[14,15,16,20,22,23,24,25]],
 ['Data & Digital Literacy',[7,18,19]],
 ['Marketing, Design & Entrepreneurship',[13,17,21]],
 ['Operations & Supply Chain',[10]]
]
function certificateSections(){
 return specialties.map(([name,ids],index)=>
 `<section class="specialty" aria-labelledby="specialty-${index}">
 <div class="specialty-heading"><h2 id="specialty-${index}">${name}</h2><span>${ids.length} ${ids.length===1?'certificate':'certificates'}</span></div>
 <div class="tiles certs">${ids.map(id=>{const cert=certificateEntries[id-7];return tile(id,cert.title,cert.issuer)}).join('')}</div></section>`
 ).join('')
}
const projects=[
['Corporate Finance','Leverage analysis of Bharat Electronics','Operating, financial and combined leverage from FY22 to FY26.','5 years','financial data','Our team compared Bharat Electronics with Hindustan Aeronautics and Data Patterns. We used changes in sales, operating earnings and net income to examine how costs and financing affected profitability. Bharat Electronics’ reported profit after tax rose from ₹2,349 crore to ₹6,048 crore over the study period.'],
['Marketing','Sip Hydra reusable bottle launch','From student surveys and pricing to packaging and sales.','₹18,801','team profit','We priced the bottles at ₹299 after surveying students and designed packaging around international flags and landmarks. The team recorded ₹29,601 in revenue and ₹10,800 in costs.'],
['Research Methods','Life expectancy and healthcare spending','A comparison of India, China and the United States from 2019 to 2023.','12','World Bank indicators','We compared health spending, income and mortality across 15 country-year observations. Higher infant mortality was strongly associated with lower life expectancy. The small sample limits the conclusions we can draw about cause and effect.'],
['Operations','Production capacity at Right Angle Industries','A study of machine capacity and production bottlenecks.','93.8%','milling efficiency','The milling and vertical machining centre had little spare capacity. The study examined how scheduling work around this constraint could improve production flow.'],
['Human Resources','HR app concept for Iconic Luxury Gyms','A staff survey informed a proposed employee management app.','4','respondents','Two administrators, an employee and an HR manager described their needs. The project compared existing HR tools and translated staff feedback into user profiles and screen designs.'],
['Organisational Behaviour','Contract worker engagement at Reliance Industries','Workplace communication and belonging among contract employees.','RIL','case study','Our team examined how contract workers receive information while working alongside permanent staff. We identified questions about motivation, training and access to workplace communication for further study.'],
['Career Planning','Exploring a career in digital marketing','A development plan for internship and growth marketing roles.','6','stages','I assessed my skills, compared roles and mapped out a path from a summer internship in e-commerce to a longer-term position in growth strategy.']
]
const names=['About','Projects','Certificates','Contact']
const icons=['M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2q0-5 8-5t8 5v2','M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z','M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 15l-1 7 5-3 5 3-1-7','M2 5h20v14H2ZM2 6l10 8L22 6','M3 19l7-8 4 4 7-10m-7 0h7v7']
function icon(i){return '<svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'}
function tile(i,title,subtitle,info=''){
 const src=pdfFiles[i].replace('.pdf','.thumb.webp')
 return `<section class="tile">
 <button class="cover" data-preview="${i}" aria-label="Preview ${title}"><img loading="lazy" src="${src}" alt=""></button>
 <div class="copy"><em>${subtitle}</em><h3>${title}</h3>${info}</div>
 <footer><button data-preview="${i}" aria-label="Preview ${title}"><svg viewBox="0 0 24 24"><path d="M2 12Q12 -4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>Preview</button>${downloadLink(i,title)}</footer></section>`
}
function cards(n){
 return '<div class="tiles">'+projects.slice(0,n).map(([tag,title,desc,value,label,body],i)=>
 tile(i,title,tag,`<p>${desc}</p><b>${value} ${label}</b><details><summary>Project details</summary><p>${body}</p></details>`)).join('')+'</div>'
}
const viewer=document.querySelector('dialog')
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-preview]')
 if(!trigger)return
 const i=Number(trigger.dataset.preview)
 const title=trigger.closest('.tile').querySelector('h3').textContent
 const path=pdfFiles[i]
 viewer.innerHTML=`<header><h3>${title}</h3><button aria-label="Close preview">×</button></header>
 <img src="${path.replace('.pdf','.webp')}" alt="First page of ${title}">
 <footer><a class="more" href="${path}" target="_blank" rel="noopener">Open full PDF ↗</a>${downloadLink(i,title)}</footer>`
 viewer.querySelector('button').onclick=()=>viewer.close()
 viewer.showModal()
})
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
const pages=[
`<b>Aspiring Financial Analyst</b><h1>Corporate finance and the decisions behind the numbers.</h1><p>I’m Manav Rana, an MBA student interested in financial analysis and banking. I’ve studied five years of financial statements at Bharat Electronics and helped launch a student venture selling reusable bottles.</p>
<div class="stats"><a href="#projects">${icon(1)}<strong>7</strong>Academic projects</a><a href="#certificates">${icon(2)}<strong>19</strong>Certificates</a><a href="#sip-hydra">${icon(4)}<strong>₹18,801</strong>Venture profit</a></div><div class="head"><h2>Selected projects</h2><a class="more" href="#projects">View all projects →</a></div>${cards(2)}`,
'<h1>Projects</h1>'+cards(7),
'<h1>Certificates</h1>'+certificateSections(),
`<h1>Contact</h1><section class="box"><h2>Manav Rana</h2><p>Jalandhar, Punjab, India</p><p>I’m looking for internship and entry-level opportunities in corporate finance, financial analysis and banking.</p><a class="contact" href="tel:+919045460866">+91 90454 60866</a><a class="contact" href="mailto:manavrajput1890@gmail.com">manavrajput1890@gmail.com</a><a class="contact" href="https://www.linkedin.com/in/manav-rana-3a2a923b4/">Connect on LinkedIn ↗</a></section>`]
const orders={}
function setupGallery(article,i){
 const grids=Array.from(article.querySelectorAll('.tiles'),grid=>({
   grid,items:Array.from(grid.children,tile=>({
     tile,title:tile.querySelector('h3').textContent,group:tile.querySelector('em').textContent
   }))
 }))
 article.querySelector('h1').outerHTML=`<div class="toolbar"><h1>${names[i]}</h1>
 <label>Sort by<select><option value="az">Title A–Z</option><option value="za">Title Z–A</option>
 <option value="group">${i===1?'Category':'Issuer'}</option></select></label></div>`
 const select=article.querySelector('select')
 select.value=orders[i]||'az'
 function reorder(){
   const mode=orders[i]=select.value
   grids.forEach(({grid,items})=>{
   items.sort((a,b)=>{
     const byTitle=a.title.localeCompare(b.title,'en')
     if(mode==='group')return a.group.localeCompare(b.group,'en')||byTitle
     return mode==='za'?-byTitle:byTitle
   })
   grid.append(...items.map(item=>item.tile))
   })
 }
 select.onchange=reorder
 reorder()
}
function show(){
viewer.close()
const sip=location.hash==='#sip-hydra',i=sip?1:Math.max(0,names.findIndex(n=>'#'+n.toLowerCase()===location.hash))
document.querySelector('nav').innerHTML=names.map((n,j)=>`<a href="#${n.toLowerCase()}" ${i===j?'class="on" aria-current="page"':''}>${icon(j)}${n}</a>`).join('')
const article=document.querySelector('article')
article.innerHTML=pages[i]
article.classList.toggle('gallery',i===1||i===2)
if(i===1||i===2) setupGallery(article,i)
scrollTo(0,0)
if(sip){const d=article.querySelector('.cover[data-preview="1"]').closest('.tile').querySelector('details');d.open=true;d.scrollIntoView({block:'center'})}
}
onhashchange=show;show()
