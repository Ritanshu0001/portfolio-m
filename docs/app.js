const pdfFiles=["projects/Bharat-Electronics.pdf", "projects/Sip-Hydra.pdf", "projects/Life-Expectancy.pdf", "projects/Right-Angle-Industries.pdf", "projects/Iconic-Luxury-Gyms.pdf", "projects/Reliance-Industries.pdf", "projects/Career-Planning.pdf", "certificates/Statistics-Foundations-1-The-Basics.pdf", "certificates/Understanding-Capital-Markets.pdf", "certificates/CFI-Corporate-Finance-Foundations.pdf", "certificates/Supply-Chain-and-Operations-Management-Tips.pdf", "certificates/Accounting-Foundations.pdf", "certificates/Financial-Markets-Management-NSQF-Level-4.pdf", "certificates/Introduction-to-Marketing-Management-1.pdf", "certificates/Prompt-Engineering-for-Study-and-Work.pdf", "certificates/AI-Creativity.pdf", "certificates/AI-Powered-Cybersecurity.pdf", "certificates/Design-Thinking-UX-UI-Fundamentals.pdf", "certificates/AI-in-Spreadsheets.pdf", "certificates/Information-Media-Literacy.pdf", "certificates/Agentic-AI.pdf", "certificates/Entrepreneurship-Innovation.pdf", "certificates/Responsible-AI-and-Ethics.pdf", "certificates/AI-Literacy-Essentials.pdf", "certificates/AI-for-Productivity.pdf", "certificates/AI-for-Career-Readiness.pdf"]
const certificateEntries=Object.entries(certificates).flatMap(([issuer,titles])=>titles.map(title=>({title,issuer})))
const specialties=[
 ['Finance & Accounting',[8,9,11,12]],
 ['Artificial Intelligence',[14,15,16,20,22,23,24,25]],
 ['Data & Digital Literacy',[7,18,19]],
 ['Marketing, Design & Entrepreneurship',[13,17,21]],
 ['Operations & Supply Chain',[10]]
]
const projects=[
['Corporate Finance','Leverage analysis of Bharat Electronics','Operating, financial and combined leverage from FY22 to FY26.','5 years','financial data','Our team compared Bharat Electronics with Hindustan Aeronautics and Data Patterns. We used changes in sales, operating earnings and net income to examine how costs and financing affected profitability. Bharat Electronics’ reported profit after tax rose from ₹2,349 crore to ₹6,048 crore over the study period.'],
['Marketing','Sip Hydra reusable bottle launch','From student surveys and pricing to packaging and sales.','₹18,801','team profit','We priced the bottles at ₹299 after surveying students and designed packaging around international flags and landmarks. The team recorded ₹29,601 in revenue and ₹10,800 in costs.'],
['Research Methods','Life expectancy and healthcare spending','A comparison of India, China and the United States from 2019 to 2023.','12','World Bank indicators','We compared health spending, income and mortality across 15 country-year observations. Higher infant mortality was strongly associated with lower life expectancy. The small sample limits the conclusions we can draw about cause and effect.'],
['Operations','Production capacity at Right Angle Industries','A study of machine capacity and production bottlenecks.','93.8%','milling efficiency','The milling and vertical machining centre had little spare capacity. The study examined how scheduling work around this constraint could improve production flow.'],
['Human Resources','HR app concept for Iconic Luxury Gyms','A staff survey informed a proposed employee management app.','4','respondents','Two administrators, an employee and an HR manager described their needs. The project compared existing HR tools and translated staff feedback into user profiles and screen designs.'],
['Organisational Behaviour','Contract worker engagement at Reliance Industries','Workplace communication and belonging among contract employees.','RIL','case study','Our team examined how contract workers receive information while working alongside permanent staff. We identified questions about motivation, training and access to workplace communication for further study.'],
['Career Planning','Exploring a career in digital marketing','A development plan for internship and growth marketing roles.','6','stages','I assessed my skills, compared roles and mapped out a path from a summer internship in e-commerce to a longer-term position in growth strategy.']
]
function esc(text){return String(text).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function download(id,title){
 return '<a href="'+pdfFiles[id]+'" download="'+pdfFiles[id].split('/').pop()+'" aria-label="Download '+esc(title)+' as PDF">Download PDF <span><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18m-7-7 7 7 7-7"/></svg></span></a>'
}
function cover(id,title,project){
 const image=project&&(id===1||id===2)?'project-visuals/'+id+'.webp':pdfFiles[id].replace('.pdf','.thumb.webp')
 return '<button class="document-cover" data-preview="'+id+'" aria-label="Preview '+esc(title)+'">'+(project?'<span class="cover-label">FROM THE PROJECT REPORT</span>':'')+'<img loading="lazy" src="'+image+'" alt="Document preview from '+esc(title)+'"><span class="cover-arrow" aria-hidden="true"><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></span></button>'
}
function actions(id,title){
 return '<div class="card-actions"><button data-preview="'+id+'">Preview <span aria-hidden="true"><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></span></button>'+download(id,title)+'</div>'
}
function projectCard(entry){
 const id=entry.id, p=entry.data
 return '<article class="project-card" id="project-'+id+'">'+cover(id,p[1],true)+'<div class="project-copy"><span class="eyebrow">'+esc(p[0])+' / 0'+(id+1)+'</span><h3>'+esc(p[1])+'</h3><p>'+esc(p[2])+'</p><div class="project-metric"><strong>'+esc(p[3])+'</strong><small>'+esc(p[4])+'</small></div><details><summary>Inside the project</summary><p>'+esc(p[5])+'</p></details></div>'+actions(id,p[1])+'</article>'
}
const projectEntries=projects.map(function(data,id){return {data,id}})
function renderProjects(){
 const mode=document.querySelector('#project-sort').value
 const entries=projectEntries.slice().sort(function(a,b){
 if(mode==='featured')return a.id-b.id
 if(mode==='group')return a.data[0].localeCompare(b.data[0],'en')||a.data[1].localeCompare(b.data[1],'en')
 return a.data[1].localeCompare(b.data[1],'en')*(mode==='za'?-1:1)
 })
 document.querySelector('#project-grid').innerHTML=entries.map(projectCard).join('')
}
function certificateCard(id){
 const cert=certificateEntries[id-7]
 return '<article class="certificate-card">'+cover(id,cert.title,false)+'<div class="certificate-copy"><span class="eyebrow">'+esc(cert.issuer)+'</span><h4>'+esc(cert.title)+'</h4></div>'+actions(id,cert.title)+'</article>'
}
const filterNames=['Finance & Accounting','Artificial Intelligence','Data & Digital Literacy','Marketing, Design & Entrepreneurship','Operations & Supply Chain']
let activeFilter=-1
const filters=document.querySelector('#certificate-filters')
filters.innerHTML='<button data-filter="-1" aria-pressed="true">All specialties · 19</button>'+filterNames.map(function(name,index){return '<button data-filter="'+index+'" aria-pressed="false">'+name+'</button>'}).join('')
function renderCertificates(){
 const mode=document.querySelector('#certificate-sort').value
 let count=0
 document.querySelector('#certificate-groups').innerHTML=specialties.map(function(group,index){
 const name=group[0],ids=group[1].slice()
 if(activeFilter!==-1&&activeFilter!==index)return ''
 count+=ids.length
 ids.sort(function(a,b){
 const first=certificateEntries[a-7],second=certificateEntries[b-7]
 if(mode==='group')return first.issuer.localeCompare(second.issuer,'en')||first.title.localeCompare(second.title,'en')
 return first.title.localeCompare(second.title,'en')*(mode==='za'?-1:1)
 })
 return '<section class="specialty" aria-labelledby="specialty-'+index+'"><div class="specialty-heading"><h3 id="specialty-'+index+'">'+esc(name)+'</h3><span>'+ids.length+' '+(ids.length===1?'certificate':'certificates')+'</span></div><div class="certificate-grid">'+ids.map(certificateCard).join('')+'</div></section>'
 }).join('')
 document.querySelector('#certificate-count').textContent='Showing '+count+' of 19 certificates'+(activeFilter===-1?' across all specialties.':'.')
}
filters.addEventListener('click',function(event){
 const button=event.target.closest('[data-filter]')
 if(!button)return
 activeFilter=Number(button.dataset.filter)
 filters.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b===button))})
 renderCertificates()
})
document.querySelector('#project-sort').addEventListener('change',renderProjects)
document.querySelector('#certificate-sort').addEventListener('change',renderCertificates)
renderProjects();renderCertificates()
const viewer=document.querySelector('#pdf-viewer')
document.addEventListener('click',function(event){
 const trigger=event.target.closest('[data-preview]')
 if(!trigger)return
 const id=Number(trigger.dataset.preview),path=pdfFiles[id]
 const title=id<7?projects[id][1]:certificateEntries[id-7].title
 document.querySelector('#preview-title').textContent=title
 viewer.querySelector('.preview-image').innerHTML='<img src="'+path.replace('.pdf','.webp')+'" alt="First page of '+esc(title)+'">'
 viewer.querySelector('.preview-footer').innerHTML='<div><a class="text-link" href="'+path+'" target="_blank" rel="noopener">Open full PDF <span><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></span></a><p class="preview-note">Preview shows the first page.</p></div><a class="button" href="'+path+'" download="'+path.split('/').pop()+'">Download PDF <span><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18m-7-7 7 7 7-7"/></svg></span></a>'
 viewer.showModal()
})
viewer.querySelector('.close-preview').onclick=function(){viewer.close()}
viewer.addEventListener('click',function(event){
 const r=viewer.getBoundingClientRect()
 if(event.target===viewer&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))viewer.close()
})
viewer.addEventListener('close',function(){viewer.querySelector('.preview-image').innerHTML=''})
const menu=document.querySelector('.menu-toggle'),navigation=document.querySelector('#navigation')
function closeMenu(){navigation.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',function(){const open=navigation.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))})
navigation.addEventListener('click',function(e){if(e.target.closest('a'))closeMenu()})
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()})
const navLinks=Array.from(navigation.querySelectorAll('a'))
const sections=navLinks.map(function(a){return document.querySelector(a.getAttribute('href'))})
let scrollQueued=false
function updateNav(){
 let active=null
 sections.forEach(function(section){if(section.getBoundingClientRect().top<=170)active=section.id})
 navLinks.forEach(function(a){
 const current=a.getAttribute('href')==='#'+active
 a.classList.toggle('active',current)
 if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 })
 scrollQueued=false
}
window.addEventListener('scroll',function(){if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateNav)}},{passive:true})
function honorHash(){
 let hash=location.hash
 if(hash==='#sip-hydra')hash='#project-1'
 if(hash==='#main')return
 const target=hash?document.getElementById(hash.slice(1)):null
 if(target)requestAnimationFrame(function(){target.scrollIntoView({behavior:'instant',block:'start'})})
}
window.addEventListener('hashchange',function(){if(location.hash==='#sip-hydra')honorHash()})
honorHash();updateNav()
