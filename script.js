const months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const values=[48,37,52,43,46,65,57,68,55,58,54,82];
const chart=document.getElementById('bars');
values.forEach((v,i)=>{const el=document.createElement('div');el.className='bar';el.innerHTML=`<i style="--h:${v}%"></i><span>${months[i]}</span>`;chart.appendChild(el);});
function tick(){const d=new Date();document.getElementById('clock').textContent=d.toLocaleTimeString('id-ID',{hour12:false});document.getElementById('date').textContent=d.toLocaleDateString('id-ID',{weekday:'long',day:'2-digit',month:'long',year:'numeric'});}
tick();setInterval(tick,1000);
const toast=document.getElementById('toast');let timer;
function message(s){toast.textContent=s;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2600);}
document.getElementById('menu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.querySelectorAll('.sidebar nav a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.querySelectorAll('.sidebar nav a').forEach(x=>x.classList.remove('active'));a.classList.add('active');message(a.textContent.trim()+' dipilih. Modul akan dibuat berikutnya.');if(innerWidth<760)document.getElementById('sidebar').classList.remove('open');}));
document.getElementById('fullscreen').addEventListener('click',async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}catch{message('Mode layar penuh tidak tersedia.');}});
document.getElementById('notify').addEventListener('click',()=>message('Belum ada notifikasi pada mode demo.'));
document.getElementById('activity').addEventListener('click',()=>message('Riwayat aktivitas lengkap akan dibuat pada tahap berikutnya.'));
