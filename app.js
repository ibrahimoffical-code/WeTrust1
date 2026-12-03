function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active-page'));document.getElementById(id).classList.add('active-page');document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id));window.scrollTo({top:0,behavior:'smooth'});document.getElementById('nav').classList.remove('open')}
function toggleMenu(){document.getElementById('nav').classList.toggle('open')}
function openAuth(){document.getElementById('authModal').classList.add('show')}
function openDonate(){document.getElementById('donateModal').classList.add('show')}
function openReader(){document.getElementById('readerModal').classList.add('show')}
function closeModal(id){document.getElementById(id).classList.remove('show')}
function setKnowledge(type,el){document.querySelectorAll('.tab-buttons button').forEach(b=>b.classList.remove('selected'));el.classList.add('selected');document.querySelectorAll('.library-grid article').forEach(a=>a.style.display=(type==='all'||a.dataset.type===type)?'block':'none')}
document.querySelectorAll('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('show')}));
