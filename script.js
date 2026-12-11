function tick(){const d=new Date();document.getElementById('clock').textContent=d.toLocaleTimeString('id-ID',{hour12:false});document.getElementById('date').textContent=d.toLocaleDateString('id-ID',{weekday:'long',day:'2-digit',month:'long',year:'numeric'});}
tick();setInterval(tick,1000);
const toast=document.getElementById('toast');let timer;
function message(s){toast.textContent=s;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2600);}
document.getElementById('menu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('fullscreen').addEventListener('click',async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}catch{message('Mode layar penuh tidak tersedia.');}});

document.getElementById('activity').addEventListener('click',()=>message('Riwayat aktivitas lengkap akan dibuat pada tahap berikutnya.'));

/* ===== Navigasi & modul ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cnt=(a,f)=>a.reduce((o,x)=>(o[x[f]]=(o[x[f]]||0)+1,o),{});
const M={
 data:{t:'Data Jenazah',f:[
  ['rm','Nomor RM','text',{p:'Nomor rekam medis'}],
  ['nik','NIK (16 digit)','text',{p:'Masukkan 16 digit NIK',h:'Isi tanda - jika NIK tidak diketahui',hide:1,a:'pattern="\\d{16}|-" maxlength="16" title="16 digit angka, atau tanda -"'}],
  ['nama','Nama Pasien','text',{p:'Nama lengkap pasien'}],
  ['ttl','Tempat, Tanggal Lahir','text',{p:'Contoh: Tangerang, 12-05-1970',hide:1}],
  ['jk','Jenis kelamin',['Laki-laki','Perempuan']],
  ['usia','Usia / perkiraan usia','text',{p:'Contoh: ± 45 tahun (isi - jika tidak diketahui)',h:'Terisi otomatis setelah Tempat, Tanggal Lahir diisi (tahun sekarang dikurangi tahun lahir). Tetap bisa diubah manual.'}],
  ['agama','Agama',['Islam','Kristen','Katolik','Hindu','Buddha','Konghucu','Lainnya'],{hide:1}],
  ['kerja','Pekerjaan','text',{p:'Contoh: Petani',h:'Jika tidak bekerja atau tidak diketahui, isi dengan tanda -',hide:1}],
  ['kampung','Kampung / Dusun','text',{p:'Awali Nama Kampung Dengan Kp.',hide:1}],
  ['rt','RT','text',{p:'Nomor RT (opsional)',o:1,hide:1}],
  ['rw','RW','text',{p:'Nomor RW (opsional)',o:1,hide:1}],
  ['kel','Kelurahan / Desa','text',{p:'Nama kelurahan atau desa (isi - jika tidak diketahui)',hide:1}],
  ['kec','Kecamatan','text',{p:'Nama kecamatan (isi - jika tidak diketahui)',hide:1}],
  ['kab','Kabupaten / Kota','text',{p:'Nama kabupaten atau kota (isi - jika tidak diketahui)',hide:1}],
  ['dokter','Dokter yang menyatakan meninggal','text',{p:'Ketik nama dokter untuk mencari...',h:'Ketik beberapa huruf nama dokter, misalnya P atau Pij, lalu pilih nama yang sesuai',a:'list="dl-dok" autocomplete="off"',hide:1}],
  ['petugas','Petugas yang menerima pasien','text',{h:'Terisi otomatis dari akun yang sedang login.',a:'readonly',hide:1}],
  ['bayar','Cara pembayaran',['BPJS','Umum'],{def:'BPJS'}],
  ['asal','Asal ruangan',['IGD','ICU','Rawat Inap','Poliklinik','Kamar Operasi','Perinatologi','Lainnya']],
  ['masuk','Tanggal Masuk RS','date',{hide:1}],
  ['tgl','Tanggal Meninggal','date',{def:'today'}],
  ['jam','Meninggal Pukul / Jam','time',{cb:1,h:'Format 24 jam (WIB)',hide:1}],
  ['pulang','Pulang menggunakan',['Mobil jenazah RS','Ambulans','Kendaraan keluarga','Lainnya'],{s:'Pilih kendaraan pulang',hide:1}],
  ['sebab','Dikarenakan','textarea',{p:'Tuliskan alasan atau keterangan terkait penerimaan pasien (isi - jika tidak diketahui)',hide:1}]],
  d:[{rm:'RM-0001',nama:'Contoh A',jk:'Laki-laki',usia:'± 62 tahun',bayar:'BPJS',asal:'IGD',tgl:'2026-12-01'},{rm:'RM-0002',nama:'Contoh B',jk:'Perempuan',usia:'± 45 tahun',bayar:'Umum',asal:'ICU',tgl:'2026-12-05'}]},
 pemulasaran:{t:'Pemulasaran',f:[['jenazah','Jenazah','text'],['tgl','Tanggal','date'],['petugas','Petugas','text'],['jenis','Jenis',['Standar','Khusus','Infeksius']],['status','Status',['Proses','Selesai']]],
  d:[{jenazah:'Contoh A',tgl:'2026-12-01',petugas:'Petugas 1',jenis:'Standar',status:'Selesai'},{jenazah:'Contoh B',tgl:'2026-12-05',petugas:'Petugas 2',jenis:'Khusus',status:'Proses'}]},
 ambulance:{t:'Ambulance',f:[['tgl','Tanggal perjalanan'],['tipe','Tipe kendaraan'],['plat','Nomor polisi'],['ket','Keterangan perjalanan'],['rm','Nomor RM'],['nama','Nama pasien'],['asal','Asal ruangan'],['bayar','Jaminan / cara bayar'],['tujuan','Tujuan perjalanan'],['sopir','Nama pengemudi'],['jarak','Jarak tempuh (km)'],['dokter','Dokter yang mendampingi'],['lembur','Lembur'],['jamlembur','Jam pulang lembur'],['ketlembur','Keterangan lembur'],['petugas','Petugas yang ikut'],['catatan','Catatan tambahan'],['nfoto','Jumlah foto']],
  d:[{id:'s1',tgl:'2026-12-01',tipe:'Ambulance Jenazah',plat:'A 0001 XX',ket:'Antar Jenazah',rm:'RM-0001',nama:'Contoh A',asal:'IGD',bayar:'BPJS',tujuan:'Pemakaman Contoh',sopir:'Pengemudi Contoh 1',jarak:'8',dokter:'',lembur:'Tidak',jamlembur:'',ketlembur:'',petugas:'Petugas 1, Petugas 2',catatan:'',nfoto:0},{id:'s2',tgl:'2026-12-05',tipe:'Ambulance Gawat Darurat',plat:'A 0003 XX',ket:'Rujukan',rm:'',nama:'Contoh B',asal:'ICU',bayar:'Umum',tujuan:'RSUD Contoh (Rujukan)',sopir:'Pengemudi Contoh 2',jarak:'25',dokter:'',lembur:'Ya',jamlembur:'22:30',ketlembur:'Rujukan malam hari',petugas:'Petugas 3',catatan:'',nfoto:0}]},
 inventaris:{t:'Inventaris',f:[['barang','Barang','text'],['stok','Stok','number'],['satuan','Satuan','text'],['min','Stok minimum','number']],
  d:[{barang:'Kantong jenazah',stok:12,satuan:'pcs',min:10},{barang:'Sarung tangan',stok:4,satuan:'box',min:5},{barang:'Kain kafan',stok:20,satuan:'set',min:8}]}
};
const load=k=>{try{const v=localStorage.getItem('fc_'+k);if(v)return JSON.parse(v);}catch{}return structuredClone(M[k].d);};
const save=(k,v)=>{try{localStorage.setItem('fc_'+k,JSON.stringify(v));}catch{message('Penyimpanan browser tidak tersedia.');}};

const topEl=$('.topbar'),foot=$('.main-footer'),dash=document.createElement('div');
while(topEl.nextSibling!==foot)dash.appendChild(topEl.nextSibling);
topEl.after(dash);const view=document.createElement('div');view.className='view';view.hidden=true;dash.after(view);
const dlg=document.createElement('dialog');dlg.id='dlg';document.body.appendChild(dlg);

function head(t,extra=''){return `<div class="ph"><div><small>MODUL</small><h2>${t}</h2></div><div>${extra}</div></div>`;}

const today=()=>new Date().toLocaleDateString('sv-SE');
const userName=()=>{const u=cur();if(u)return u.name;try{return localStorage.getItem('fc_user')||'Petugas';}catch{return 'Petugas';}};
const dokter=()=>{try{const v=JSON.parse(localStorage.getItem('fc_dokter'));if(v)return v;}catch{}return ['dr. Contoh Satu, Sp.PD','dr. Contoh Dua','dr. Pijar Contoh'];};
function fld([n,l,t,o={}],x){
 let v=x[n]??(o.def==='today'?today():o.def)??'';if(n==='petugas')v=x[n]||userName();if(n==='jam'&&v==='-')v='';
 const r=o.o?'':'required';let c;if(Array.isArray(t)&&OPTN[n])t=LST(n);if(Array.isArray(t)&&v&&!t.includes(v))t=[...t,v];
 if(Array.isArray(t))c=`<select name="${n}" ${r}><option value="">${o.s||'Pilih '+l.toLowerCase()}</option>${t.map(a=>`<option ${v===a?'selected':''}>${a}</option>`).join('')}</select>`;
 else if(t==='textarea')c=`<textarea name="${n}" rows="3" placeholder="${esc(o.p)}" ${r}>${esc(v)}</textarea>`;
 else c=`<input name="${n}" type="${t}" value="${esc(v)}" placeholder="${esc(o.p)}" ${r} ${o.a||''}>`;
 return `<div class="f"><label>${l}${c}</label>${o.cb?'<label class="cb"><input type="checkbox" id="nojam"> Jam tidak diketahui (disimpan sebagai -)</label>':''}${o.h?`<small>${o.h}</small>`:''}</div>`;}
function form(k,rows,i,done){
 if(perm(k)<2){message('Anda tidak memiliki hak untuk mengubah data ini.');return;}
 const m=M[k],x=i==null?{}:rows[i],D=k==='data';
 dlg.className=D?'wide':'';
 dlg.innerHTML=`<form id="fm" class="fm ${D?'two':''}"><h3>${D?'Data Pasien':(i==null?'Tambah ':'Ubah ')+m.t}</h3>${m.f.map(f=>fld(f,x)).join('')}<div class="row"><button type="button" class="alt" id="cx">Batal</button><button>${D?'Simpan Registrasi':'Simpan'}</button></div><datalist id="dl-dok">${dokter().map(d=>`<option value="${esc(d)}">`).join('')}</datalist></form>`;
 const q=n=>$('#fm').elements[n],nj=$('#nojam');
 if(nj){nj.checked=x.jam==='-';q('jam').disabled=nj.checked;nj.onchange=()=>{q('jam').disabled=nj.checked;};}
 if(D){const us=q('usia');us.oninput=()=>{us.dataset.m=1;};q('ttl').oninput=()=>{const y=(q('ttl').value.match(/(?:19|20)\d\d/g)||[]).pop();if(y&&!us.dataset.m)us.value='± '+(new Date().getFullYear()-y)+' tahun';};q('rm').oninput=()=>q('rm').setCustomValidity('');}
 $('#cx').onclick=()=>dlg.close();
 $('#fm').onsubmit=e=>{e.preventDefault();const o=Object.fromEntries(new FormData(e.target));
  if(nj&&nj.checked)o.jam='-';
  if(D&&rows.some((r,j)=>j!==i&&r.rm===o.rm)){q('rm').setCustomValidity('Nomor RM sudah terdaftar.');q('rm').reportValidity();return;}
  if(D)o.reg=i==null?regNext(rows,o.tgl):(rows[i].reg||regNext(rows,o.tgl));if(i==null)rows.push(o);else rows[i]=o;save(k,rows);dlg.close();done();message('Data disimpan.');};
 dlg.showModal();}

function mod(k){
 const m=M[k],rows=load(k),cols=m.f.filter(f=>!(f[3]&&f[3].hide));
 view.innerHTML=head(m.t,`<input id="q" placeholder="Cari..."><button class="btn" id="add">+ Tambah</button>`)+`<div class="panel tw"><table><thead><tr>${cols.map(f=>`<th>${f[1].toUpperCase()}</th>`).join('')}<th></th></tr></thead><tbody id="tb"></tbody></table></div><p class="note">Data tersimpan hanya di browser ini (demo). Jangan isi data nyata.</p>`;
 const draw=()=>{const q=$('#q').value.toLowerCase();
  const r=rows.map((x,i)=>[x,i]).filter(([x])=>JSON.stringify(x).toLowerCase().includes(q));
  $('#tb').innerHTML=r.length?r.map(([x,i])=>`<tr>${cols.map(f=>`<td>${esc(x[f[0]])}</td>`).join('')}<td class="act"><button data-e="${i}">Ubah</button><button data-d="${i}">Hapus</button></td></tr>`).join(''):`<tr><td colspan="${cols.length+1}" class="empty">Tidak ada data</td></tr>`;};
 draw();
 $('#q').oninput=draw;$('#add').onclick=()=>form(k,rows,null,draw);
 $('#tb').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.e!=null)form(k,rows,+b.dataset.e,draw);
  else if(b.dataset.d!=null&&confirm('Hapus data ini?')){rows.splice(+b.dataset.d,1);save(k,rows);draw();message('Data dihapus.');}};
}

function hbars(t,o){const s=Object.values(o).reduce((a,b)=>a+b,0)||1;
 return `<article class="panel chart"><div class="heading"><h2>${t}</h2></div>${Object.entries(o).map(([k,n])=>`<div class="hb"><span>${esc(k)}</span><i><b style="width:${n/s*100}%"></b></i><em>${n}</em></div>`).join('')||'<p class="note">Belum ada data.</p>'}</article>`;}

function analisis(){
 const d=load('data'),inv=load('inventaris'),low=inv.filter(x=>+x.stok<=+x.min);
 view.innerHTML=head('Analisis')+`<div class="grid">${hbars('Jenis kelamin',cnt(d,'jk'))}${hbars('Pembiayaan',cnt(d,'bayar'))}${hbars('Asal ruangan',cnt(d,'asal'))}${hbars('Perjalanan ambulance',cnt(load('ambulance'),'ket'))}<article class="panel chart"><div class="heading"><h2>Stok perlu diisi ulang</h2></div>${low.map(x=>`<p class="low">⚠ ${esc(x.barang)}: ${esc(x.stok)} ${esc(x.satuan)} (min ${esc(x.min)})</p>`).join('')||'<p class="note">Semua stok aman.</p>'}</article></div><p class="note">Dihitung otomatis dari data pada modul lain.</p>`;
}

function csv(k){const m=M[k],fs=k==='data'?[['reg','No. Registrasi'],...M[k].f]:M[k].f,q=v=>`"${String(v??'').replace(/"/g,'""')}"`;
 const t='\ufeff'+[fs.map(f=>q(f[1])).join(','),...load(k).map(x=>fs.map(f=>q(x[f[0]])).join(','))].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download=k+'.csv';a.click();URL.revokeObjectURL(a.href);}

function laporan(){
 view.innerHTML=head('Laporan',`<select id="sel">${Object.keys(M).map(k=>`<option value="${k}">${M[k].t}</option>`).join('')}</select><button class="btn" id="dl">Unduh CSV</button><button class="btn alt" id="pr">Cetak</button>`)+`<div class="panel tw"><table><thead><tr><th>MODUL</th><th>JUMLAH DATA</th></tr></thead><tbody>${Object.keys(M).map(k=>`<tr><td>${M[k].t}</td><td>${load(k).length}</td></tr>`).join('')}</tbody></table></div><p class="note">Dibuat ${new Date().toLocaleString('id-ID')}. Data contoh/demo.</p>`;
 $('#dl').onclick=()=>csv($('#sel').value);$('#pr').onclick=()=>print();
}

/* ===== Akun, hak akses & pengaturan ===== */
const ROLES=['Admin','Petugas','Driver','Petugas Khusus'];
const MENU=['dashboard','data','pemulasaran','ambulance','inventaris','analisis','laporan','pengaturan'];
const MLAB={dashboard:'Dashboard',data:'Data Jenazah',pemulasaran:'Pemulasaran',ambulance:'Ambulance',inventaris:'Inventaris',analisis:'Analisis',laporan:'Laporan',pengaturan:'Pengaturan'};
const VIEWONLY=['dashboard','analisis','laporan'];
const DEFROLE={Petugas:{dashboard:1,data:2,pemulasaran:2,ambulance:2,inventaris:2,analisis:1,laporan:1,pengaturan:0},Driver:{dashboard:0,data:0,pemulasaran:0,ambulance:2,inventaris:0,analisis:0,laporan:0,pengaturan:0},'Petugas Khusus':{dashboard:1,data:1,pemulasaran:1,ambulance:1,inventaris:1,analisis:1,laporan:1,pengaturan:0}};
const DEFL={asal:['IGD','ICU','Rawat Inap','Poliklinik','Kamar Operasi','Perinatologi','Lainnya'],pulang:['Mobil jenazah RS','Ambulans','Kendaraan keluarga','Lainnya'],bayar:['BPJS','Umum'],agama:['Islam','Kristen','Katolik','Hindu','Buddha','Konghucu','Lainnya'],ket:['Antar Jenazah','Rujukan','Amprah darah/antar sampel','Lainnya'],ambbayar:['BPJS','Umum','MOU','Lainnya']};
const REQL={bayar:['BPJS','Umum'],ket:['Antar Jenazah','Rujukan','Amprah darah/antar sampel'],ambbayar:['BPJS','Umum']};
const OPTN={agama:1,asal:1,pulang:1,bayar:1};
const LST=n=>{const v=lsj('fc_lst',{})[n],a=Array.isArray(v)&&v.length?v:DEFL[n];return [...(REQL[n]||[]).filter(r=>!a.includes(r)),...a];};
const brand=()=>lsj('fc_brand',{t:'FORENSIK',s:'RS'});
function applyBrand(){const el=$('.brand');if(el){el.querySelector('b').textContent='FORENSIK';el.querySelector('span').textContent='RS';}document.title='FORENSIK RS';}

/* --- akun & sandi --- */
const users=()=>lsj('fc_users',[]);
const saveUsers=u=>{try{localStorage.setItem('fc_users',JSON.stringify(u));return true;}catch{message('Gagal menyimpan akun.');return false;}};
const sid=()=>{try{return sessionStorage.getItem('fc_session')||localStorage.getItem('fc_remember');}catch{return null;}};
const cur=()=>{const id=sid();return users().find(u=>u.id===id&&u.active!==false&&!u.pending)||null;};
const perm=m=>{const u=cur();if(!u)return 0;if(u.role==='Admin')return 2;const d=DEFROLE[u.role]||{};const v=(lsj('fc_roles',{})[u.role]||{})[m];return +(v??d[m]??0);};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const unhex=h=>new Uint8Array(h.match(/../g).map(x=>parseInt(x,16)));
const newSalt=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
async function hashPw(pw,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:unhex(salt),iterations:100000},k,256));}
async function mkUser(name,username,pw,role){const salt=newSalt();return{id:newId(),name,username,role,salt,hash:await hashPw(pw,salt),active:true};}
const auth=document.createElement('div');auth.id='auth';auth.hidden=true;document.body.appendChild(auth);
let fails=0,lockUntil=0,stopGalaxy=null;
const pendingCount=()=>users().filter(u=>u.pending).length;
const shortAddr=t=>{const p=String(t).split(',').map(z=>z.trim()).filter(Boolean).filter(z=>!/^(kp|kampung|dusun|rt|rw|blok|jl|jalan)\b/i.test(z));return (p.length?p.slice(-2):[String(t).trim()]).join(', ');};
function destAgg(rows,mode){if(mode==='sembunyi')return[];const m={};rows.forEach(r=>{const t=String(r.tujuan||'').trim();if(!t)return;const k=mode==='lengkap'?t:shortAddr(t),key=k.toLowerCase();(m[key]=m[key]||{name:k,n:0}).n++;});return Object.values(m).sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name));}

/* Tata surya riwayat perjalanan: matahari = aplikasi, planet = tujuan, ukuran planet = jumlah perjalanan */
function galaxy(wrap,items,brandTxt){
 const cv=wrap.querySelector('canvas'),ctx=cv.getContext&&cv.getContext('2d');if(!ctx)return()=>{};
 const tip=wrap.querySelector('.gt'),ctl=wrap.parentElement,mx=Math.max(1,...items.map(i=>i.n)),tot=items.reduce((a,i)=>a+i.n,0),TAU=Math.PI*2;
 const caps=[];for(let c=0,i=0;c<items.length;i++){caps.push(3+2*i);c+=3+2*i;}
 const nr=caps.length,step=nr>1?.54/(nr-1):0,rings=[];let k=0;
 caps.forEach((cap,i)=>{const r=nr>1?.26+i*step:.5;rings.push(r);for(let j=0;j<cap&&k<items.length;j++,k++){const it=items[k];it.r=r;it.a=(j/cap)*TAU+i*.9;it.w=.32/Math.pow(r,1.5);let h=0;for(const c of it.name)h=(h*31+c.charCodeAt(0))%360;it.hue=h%7===0?38:140+h%70;}});
 const rMax=rings.length?rings[rings.length-1]:.6,belt=[];
 for(let i=0;i<130;i++)belt.push({r:rMax+.06+Math.random()*.08,a:Math.random()*TAU,w:.1,y:(Math.random()-.5)*.03,o:.2+Math.random()*.4});
 const stars=[];for(let i=0;i<90;i++)stars.push({x:Math.random(),y:Math.random(),s:Math.random()*1.4+.3,p:Math.random()*6});
 const pills=[],mk=(cls,html)=>{const el=document.createElement('div');el.className='gp '+cls;el.innerHTML=html;wrap.appendChild(el);return el;};
 const sunEl=mk('gb',`<b>${esc(brandTxt)}</b>`);
 items.slice(0,6).forEach(it=>pills.push({it,el:mk('',`<span>${esc(it.name)}</span><em>${it.n}×</em>`)}));
 let W=0,H=0,R=0,ry=.35,rx=.55,vy=.0008,zoom=1,paused=false,drag=false,raf=0,last=performance.now(),pls=[];
 const clamp=(v,a=.5,b=2.6)=>Math.max(a,Math.min(b,v));
 const resize=()=>{const r=wrap.getBoundingClientRect(),d=window.devicePixelRatio||1;W=r.width;H=r.height;cv.width=Math.max(1,W*d);cv.height=Math.max(1,H*d);ctx.setTransform(d,0,0,d,0,0);R=Math.min(W,H)*.46;};
 resize();let ro=null;if(window.ResizeObserver){ro=new ResizeObserver(resize);ro.observe(wrap);}else addEventListener('resize',resize);
 const frame=now=>{
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!paused){items.forEach(b=>{b.a+=b.w*dt;});belt.forEach(b=>{b.a+=b.w*dt;});}
  if(!drag){ry+=vy;vy+=(.0008-vy)*.03;}
  const cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx);
  const proj=(x,y,z)=>{const x1=x*cy+z*sy,z1=-x*sy+z*cy,y1=y*cx-z1*sx,z2=y*sx+z1*cx,s=zoom/(1-z2*.35);return{x:W/2+x1*R*s,y:H/2+y1*R*s,z:z2,s};};
  ctx.clearRect(0,0,W,H);
  stars.forEach(s=>{ctx.globalAlpha=.25+.45*Math.abs(Math.sin(now/1400+s.p));ctx.fillStyle='#d8fff0';ctx.fillRect(s.x*W,s.y*H,s.s,s.s);});
  ctx.globalAlpha=1;ctx.lineWidth=1;
  rings.forEach(r=>{ctx.strokeStyle='rgba(140,255,200,.17)';ctx.beginPath();for(let i=0;i<=72;i++){const t=i/72*TAU,p=proj(r*Math.cos(t),0,r*Math.sin(t));i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}ctx.stroke();});
  const sc=Math.min(W,H)/540,list=[];
  belt.forEach(b=>{const p=proj(b.r*Math.cos(b.a),b.y,b.r*Math.sin(b.a));list.push({t:'b',p,o:b.o});});
  pls=items.map(it=>{const p=proj(it.r*Math.cos(it.a),0,it.r*Math.sin(it.a)),rad=(5+11*Math.sqrt(it.n/mx))*sc*p.s;const o={it,p,rad,sx:p.x,sy:p.y,name:it.name,n:it.n};list.push({t:'p',p,o});return o;});
  const sp=proj(0,0,0);list.push({t:'s',p:sp});
  list.sort((a,b)=>a.p.z-b.p.z);
  list.forEach(e=>{const p=e.p,d=Math.max(0,Math.min(1,(p.z+1)/2));
   if(e.t==='b'){ctx.globalAlpha=e.o*(.4+.6*d);ctx.fillStyle='#bfe9d6';ctx.fillRect(p.x,p.y,1.6,1.6);}
   else if(e.t==='p'){const o=e.o,g=ctx.createRadialGradient(p.x-o.rad*.35,p.y-o.rad*.35,o.rad*.1,p.x,p.y,o.rad);g.addColorStop(0,`hsl(${o.it.hue} 85% 82%)`);g.addColorStop(1,`hsl(${o.it.hue} 70% 36%)`);ctx.globalAlpha=.4+.6*d;ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,o.rad,0,TAU);ctx.fill();}
   else{const rs=60*sc*p.s,g=ctx.createRadialGradient(p.x,p.y,2,p.x,p.y,rs);g.addColorStop(0,'rgba(255,244,180,1)');g.addColorStop(.3,'rgba(255,200,90,.85)');g.addColorStop(1,'rgba(255,160,40,0)');ctx.globalAlpha=1;ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,rs,0,TAU);ctx.fill();}
  });
  ctx.globalAlpha=1;
  sunEl.style.transform=`translate(${sp.x}px,${sp.y}px) translate(-50%,-50%)`;
  pills.forEach(({it,el})=>{const o=pls[items.indexOf(it)],d=Math.max(0,Math.min(1,(o.p.z+1)/2));el.style.transform=`translate(${o.sx}px,${o.sy-o.rad-16}px) translate(-50%,-50%) scale(${.85+.2*d})`;el.style.opacity=.25+.75*d;el.style.zIndex=Math.round(d*10);});
  raf=requestAnimationFrame(frame);};
 raf=requestAnimationFrame(frame);
 const hit=(e,tap)=>{const r=wrap.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;let best=null,bd=1e9;
  pls.forEach(b=>{const d=Math.hypot(b.sx-px,b.sy-py);if(d<b.rad+10&&d<bd){bd=d;best=b;}});
  if(best){tip.hidden=false;tip.innerHTML=`<b>${esc(best.name)}</b><span>${best.n} riwayat perjalanan · ${pct(best.n,tot)} dari seluruh perjalanan</span>`;const w=tip.offsetWidth||180;tip.style.transform=`translate(${Math.max(4,Math.min(W-w-4,best.sx-w/2))}px,${Math.max(4,best.sy-best.rad-62)}px)`;}else if(tap||!drag)tip.hidden=true;};
 const ptrs=new Map();let moved=0,pinch0=0;
 wrap.onpointerdown=e=>{try{wrap.setPointerCapture(e.pointerId);}catch{}ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y);}drag=true;};
 wrap.onpointermove=e=>{
  if(ptrs.has(e.pointerId)){const p=ptrs.get(e.pointerId),dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
   if(ptrs.size===2){const[a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0)zoom=clamp(zoom*d/pinch0);pinch0=d;}
   else{ry+=dx*.007;vy=dx*.007;rx=clamp(rx+dy*.006,.05,1.45);}
  }else hit(e,false);};
 wrap.onpointerup=wrap.onpointercancel=e=>{if(ptrs.size===1&&moved<6)hit(e,true);ptrs.delete(e.pointerId);if(!ptrs.size)drag=false;};
 wrap.onpointerleave=()=>{if(!drag)tip.hidden=true;};
 const wheel=e=>{e.preventDefault();zoom=clamp(zoom*(e.deltaY<0?1.1:.91));};wrap.addEventListener('wheel',wheel,{passive:false});
 const q=s=>ctl.querySelector(s);
 q('#gpz').onclick=()=>{paused=!paused;q('#gpz').textContent=paused?'▶ Lanjut':'⏸ Jeda';};
 q('#gzi').onclick=()=>{zoom=clamp(zoom*1.2);};q('#gzo').onclick=()=>{zoom=clamp(zoom/1.2);};
 q('#grs').onclick=()=>{ry=.35;rx=.55;zoom=1;vy=.0008;tip.hidden=true;};
 return()=>{cancelAnimationFrame(raf);if(ro)ro.disconnect();else removeEventListener('resize',resize);wrap.removeEventListener('wheel',wheel);};
}

function authShow(card){
 if(!$('#lcd')){
  if(stopGalaxy){stopGalaxy();stopGalaxy=null;}
  auth.hidden=false;
  auth.innerHTML=`<div class="lw">
   <section class="ll">
    <div class="med-bg" aria-hidden="true">
     <div class="med-cross cross-a">+</div><div class="med-cross cross-b">+</div>
     <svg class="dna-art" viewBox="0 0 180 520" aria-hidden="true"><path d="M28 0 C155 90 25 170 150 260 S25 430 150 520" /><path d="M150 0 C25 90 155 170 28 260 S155 430 28 520"/><g>
     <path d="M45 18L132 18 M33 58L143 58 M28 98L150 98 M34 138L145 138 M49 178L130 178 M66 218L113 218 M66 258L113 258 M49 298L130 298 M34 338L145 338 M28 378L150 378 M33 418L143 418 M45 458L132 458 M62 498L115 498"/>
     </g></svg>
     <div class="scan-lines"></div>
    </div>
    <div class="hero-emblem">
     <span class="emblem-star">★</span>
     <div class="shield"><span>✚</span><small>MEDICAL</small></div>
     <div class="laurel">❧　❧</div>
    </div>
    <div class="brand-hero"><span>FORENSIK</span> <em>RS</em></div>
    <div class="ecg-line"><svg viewBox="0 0 620 80" preserveAspectRatio="none"><path d="M0 42 H180 L205 42 L220 18 L235 63 L252 5 L270 70 L288 42 H620"/></svg></div>
    <div class="hospital-art" aria-hidden="true">
     <div class="hospital-top"><b>✚</b><span>RUMAH SAKIT</span></div>
     <div class="hospital-wing wing-left"></div><div class="hospital-wing wing-right"></div>
     <div class="hospital-entrance"></div><div class="hospital-ground"></div>
    </div>
    <div class="fingerprint-art" aria-hidden="true"><span>◉</span><small>IDENTIFIKASI DIGITAL</small></div>
    <div class="hero-caption"><i></i> SISTEM INFORMASI FORENSIK MEDIS <i></i></div>
    <p class="hero-sub">Profesional · Akurat · Terpercaya</p>
   </section>
   <section class="lcard" id="lcd"></section>
  </div>`;
 }
 $('#lcd').innerHTML=card;
}
const er=(t,c)=>{const el=$('#ae');if(el){el.textContent=t;el.className='er'+(c?' '+c:'');}};
function showLogin(msg,cls){
 authShow(`<div class="login-heading"><div class="user-orb"><span>♟</span><i></i></div><small class="lk">AKSES SISTEM</small><h2>Selamat Datang</h2><p class="ls">Masuk untuk melanjutkan ke sistem FORENSIK RS.</p></div><form id="lf"><label>Username<div class="fi"><span class="field-icon">♟</span><input id="lu" autocomplete="username" placeholder="Masukkan username" required></div></label><label>Password<div class="fi"><span class="field-icon">▣</span><input id="lp" type="password" autocomplete="current-password" placeholder="Masukkan password" required><button type="button" class="eye" id="lv" aria-label="Tampilkan password">◉</button></div></label><div class="lrow"><label class="ck"><input type="checkbox" id="lr"> Ingat perangkat ini</label><a href="#" id="lq">Lupa password?</a></div><p class="er" id="ae"></p><button class="lbtn"><span>⇥</span> Masuk <b>→</b></button></form><div class="login-divider"><span>atau</span></div><div class="lfoot"><span>PROFESIONAL • AKURAT • TERPERCAYA</span></div><p class="lsw">Belum punya akun? <a href="#" id="go-reg">Daftar akun baru</a></p>`);
 if(msg)er(msg,cls);
 $('#lv').onclick=()=>{const p=$('#lp'),s=p.type==='password';p.type=s?'text':'password';$('#lv').textContent=s?'⊘':'◉';$('#lv').setAttribute('aria-label',s?'Sembunyikan password':'Tampilkan password');};
 $('#lq').onclick=e=>{e.preventDefault();er('Hubungi Admin untuk mereset password Anda (Pengaturan → Pengguna → Reset password).','info');};
 $('#go-reg').onclick=e=>{e.preventDefault();showRegister();};
 $('#lf').onsubmit=async e=>{e.preventDefault();
  if(Date.now()<lockUntil){er('Terlalu banyak percobaan. Tunggu 30 detik lalu coba lagi.');return;}
  const un=$('#lu').value.trim().toLowerCase(),u=users().find(x=>x.username.toLowerCase()===un);let ok=false;
  try{ok=!!u&&await hashPw($('#lp').value,u.salt)===u.hash;}catch{er('Browser tidak mendukung enkripsi sandi (buka lewat alamat https).');return;}
  if(!ok){if(++fails>=5){lockUntil=Date.now()+30000;fails=0;}er('Username atau password salah.');return;}
  if(u.pending){er('Akun Anda masih menunggu persetujuan Admin, jadi belum bisa dipakai.','info');return;}
  if(u.active===false){er('Akun Anda dinonaktifkan. Hubungi Admin.');return;}
  fails=0;try{sessionStorage.setItem('fc_session',u.id);if($('#lr').checked)localStorage.setItem('fc_remember',u.id);else localStorage.removeItem('fc_remember');}catch{}start();};
 if(innerWidth>900)$('#lu').focus();}
function showRegister(){
 authShow(`<small class="lk">AKUN BARU</small><h2>Daftar akun</h2><p class="ls">Akun baru baru bisa dipakai setelah disetujui Admin.</p><form id="rg"><label>Nama lengkap<div class="fi"><input id="rn" required></div></label><label>Username<div class="fi"><span>@</span><input id="ru" required pattern="[A-Za-z0-9._]{3,}" title="Minimal 3 karakter: huruf, angka, titik, garis bawah" autocomplete="username"></div></label><label>Peran yang diajukan<div class="fi"><select id="rr">${ROLES.slice(1).map(r=>`<option>${r}</option>`).join('')}</select></div></label><label>Kata sandi (minimal 6 karakter)<div class="fi"><input id="r1" type="password" minlength="6" required autocomplete="new-password"></div></label><label>Ulangi kata sandi<div class="fi"><input id="r2" type="password" required autocomplete="new-password"></div></label><p class="er" id="ae"></p><button class="lbtn">Kirim permintaan akun <span>→</span></button></form><p class="lsw">Sudah punya akun? <a href="#" id="go-login">Masuk</a></p>`);
 $('#go-login').onclick=e=>{e.preventDefault();showLogin();};
 $('#rg').onsubmit=async e=>{e.preventDefault();const un=$('#ru').value.trim();
  if($('#r1').value!==$('#r2').value){er('Password tidak sama.');return;}
  const U=users();if(U.some(z=>z.username.toLowerCase()===un.toLowerCase())){er('Username sudah dipakai.');return;}
  try{const u=await mkUser($('#rn').value.trim(),un,$('#r1').value,$('#rr').value);u.active=false;u.pending=true;u.requested=new Date().toISOString();U.push(u);if(!saveUsers(U))return;}catch{er('Browser tidak mendukung enkripsi sandi (buka lewat alamat https).');return;}
  showLogin('Permintaan akun terkirim. Akun baru bisa dipakai setelah disetujui Admin.','ok');};
 if(innerWidth>900)$('#rn').focus();}
function showSetup(){
 authShow(`<small class="lk">PERTAMA KALI DIPAKAI</small><h2>Buat akun Admin</h2><p class="ls">Akun ini mengelola pengguna dan menyetujui pendaftaran. Akun hanya tersimpan di browser ini.</p><form id="sf"><label>Nama lengkap<div class="fi"><input id="sn" required></div></label><label>Username<div class="fi"><span>@</span><input id="su" required pattern="[A-Za-z0-9._]{3,}" title="Minimal 3 karakter: huruf, angka, titik, garis bawah"></div></label><label>Kata sandi (minimal 6 karakter)<div class="fi"><input id="s1" type="password" minlength="6" required></div></label><label>Ulangi kata sandi<div class="fi"><input id="s2" type="password" required></div></label><p class="er" id="ae"></p><button class="lbtn">Buat akun Admin <span>→</span></button></form>`);
 $('#sf').onsubmit=async e=>{e.preventDefault();if($('#s1').value!==$('#s2').value){er('Password tidak sama.');return;}
  try{const u=await mkUser($('#sn').value.trim(),$('#su').value.trim(),$('#s1').value,'Admin');if(!saveUsers([u]))return;sessionStorage.setItem('fc_session',u.id);start();}catch{er('Browser tidak mendukung enkripsi sandi (buka lewat alamat https).');}};
 if(innerWidth>900)$('#sn').focus();}
function logout(){try{sessionStorage.removeItem('fc_session');localStorage.removeItem('fc_remember');}catch{}location.reload();}
function akun(){const u=cur();dlg.className='';
 dlg.innerHTML=`<form class="fm" id="ak"><h3>Akun saya</h3><p>${esc(u.name)} · ${esc(u.role)} (@${esc(u.username)})</p><label>Password lama<input type="password" id="po" required></label><label>Password baru (minimal 6)<input type="password" id="pn" minlength="6" required></label><label>Ulangi password baru<input type="password" id="pk" required></label><div class="row"><button type="button" class="alt" id="cx">Tutup</button><button type="button" class="alt" id="lo2">Keluar</button><button>Ganti password</button></div></form>`;
 $('#cx').onclick=()=>dlg.close();$('#lo2').onclick=logout;
 $('#ak').onsubmit=async e=>{e.preventDefault();if($('#pn').value!==$('#pk').value){message('Ulangi password baru dengan benar.');return;}
  const U=users(),x=U.find(z=>z.id===u.id);if(await hashPw($('#po').value,x.salt)!==x.hash){message('Password lama salah.');return;}
  x.salt=newSalt();x.hash=await hashPw($('#pn').value,x.salt);if(saveUsers(U)){dlg.close();message('Password diganti.');}};
 dlg.showModal();}
const askPw=t=>new Promise(res=>{dlg.className='';dlg.innerHTML=`<form class="fm" id="pw"><h3>${esc(t)}</h3><label>Password baru (minimal 6)<input type="password" id="pw1" minlength="6" required></label><div class="row"><button type="button" class="alt" id="cx">Batal</button><button>Simpan</button></div></form>`;
 let done=false;$('#cx').onclick=()=>dlg.close();dlg.onclose=()=>{if(!done)res(null);};$('#pw').onsubmit=e=>{e.preventDefault();done=true;res($('#pw1').value);dlg.close();};dlg.showModal();});

function setUser(){const u=cur(),el=$('.user');el.textContent='◉　'+(u?u.name+' ('+u.role+')':'Petugas')+'　⌄';el.onclick=()=>{if(cur())akun();};
 const pc=u&&u.role==='Admin'?pendingCount():0,sp=$('#notify sup');sp.textContent=pc;sp.hidden=!pc;
 $('#notify').onclick=()=>{if(pc){stab='pengguna';if(location.hash==='#pengaturan')route();else location.hash='#pengaturan';}else message('Tidak ada notifikasi baru.');};}
function navExtra(){const n=$('.sidebar nav');if($('#lo'))return;n.insertAdjacentHTML('beforeend','<a href="#akun" id="ak2">◉　Akun Saya</a><a href="#keluar" id="lo">⏻　Keluar</a>');$('#ak2').onclick=e=>{e.preventDefault();akun();};$('#lo').onclick=e=>{e.preventDefault();logout();};}
function start(){if(stopGalaxy){stopGalaxy();stopGalaxy=null;}auth.hidden=true;auth.innerHTML='';setUser();navExtra();route();const pc=pendingCount();if(pc&&cur().role==='Admin')message(pc+' permintaan akun menunggu persetujuan Anda.');}
function boot(){applyBrand();if(!users().length){showSetup();return;}if(cur())start();else showLogin();}

/* --- Pengaturan --- */
let stab='umum';
const spEl=()=>$('#sp');
const TABS=[['umum','Umum'],['pilihan','Daftar Pilihan'],['tujuan','Tujuan Perjalanan'],['pengguna','Pengguna'],['akses','Hak Akses'],['data','Data & Cadangan']],ADM=['pengguna','akses','data'];
function pengaturan(){
 const adm=cur().role==='Admin',tabs=TABS.filter(t=>adm||!ADM.includes(t[0]));
 if(!tabs.some(t=>t[0]===stab))stab='umum';
 view.innerHTML=head('Pengaturan')+`<div class="tabs">${tabs.map(t=>`<button class="tbt ${t[0]===stab?'on':''}" data-t="${t[0]}">${t[1]+(t[0]==='pengguna'&&pendingCount()?' ('+pendingCount()+')':'')}</button>`).join('')}</div><div class="panel set2" id="sp"></div>`;
 view.querySelector('.tabs').onclick=e=>{const b=e.target.closest('button');if(b){stab=b.dataset.t;pengaturan();}};
 ST[stab]();}
const ST={
 umum(){const b=brand();spEl().innerHTML=`<label>Judul aplikasi (sidebar)<br><input id="bt" value="${esc(b.t)}"></label><label>Subjudul<br><input id="bs" value="${esc(b.s)}"></label><label>Nama tujuan di layar login<br><select id="la">${[['ringkas','Ringkas (kelurahan/kecamatan saja)'],['lengkap','Lengkap (alamat penuh)'],['sembunyi','Sembunyikan nama tujuan']].map(([v,l])=>`<option value="${v}" ${lsj('fc_loginaddr','ringkas')===v?'selected':''}>${l}</option>`).join('')}</select></label><label>Jam akhir Shift 1 (untuk menghitung lama lembur)<br><input id="sh" type="time" value="${esc(lsj('fc_shift','14:00'))}"></label><button class="btn" id="sv">Simpan</button>`;
  $('#sv').onclick=()=>{try{localStorage.setItem('fc_brand',JSON.stringify({t:$('#bt').value.trim()||'FORENSIC',s:$('#bs').value.trim()}));localStorage.setItem('fc_shift',JSON.stringify($('#sh').value||'14:00'));localStorage.setItem('fc_loginaddr',JSON.stringify($('#la').value));}catch{message('Gagal menyimpan.');return;}applyBrand();message('Pengaturan disimpan.');};},
 pilihan(){
  const cfg=[['dok','Dokter (saran nama)',dokter()],['kend','Kendaraan ambulance (satu per baris: Plat | Tipe)',kend().map(v=>v.p+' | '+v.t)],['sop','Pengemudi ambulance',sopir()],['asal','Asal ruangan (Data Jenazah)',LST('asal')],['pulang','Pulang menggunakan (Data Jenazah)',LST('pulang')],['bayar','Cara pembayaran (Data Jenazah)',LST('bayar')],['agama','Agama',LST('agama')],['ket','Keterangan perjalanan (Ambulance)',LST('ket')],['ambbayar','Jaminan / cara bayar (Ambulance)',LST('ambbayar')]];
  spEl().innerHTML=`<p class="note">Satu pilihan per baris. Pilihan yang dipakai dashboard (BPJS, Umum, Antar Jenazah, Rujukan, Amprah darah/antar sampel) selalu otomatis ada.</p><div class="g2f">${cfg.map(c=>`<label>${c[1]}<br><textarea data-l="${c[0]}" rows="5">${esc(c[2].join('\n'))}</textarea></label>`).join('')}</div><button class="btn" id="sv">Simpan</button>`;
  $('#sv').onclick=()=>{const g=n=>spEl().querySelector(`[data-l="${n}"]`).value.split('\n').map(x=>x.trim()).filter(Boolean);
   try{localStorage.setItem('fc_dokter',JSON.stringify(g('dok')));localStorage.setItem('fc_kend',JSON.stringify(g('kend')));localStorage.setItem('fc_sopir',JSON.stringify(g('sop')));const L={};['asal','pulang','bayar','agama','ket','ambbayar'].forEach(n=>{L[n]=g(n);});localStorage.setItem('fc_lst',JSON.stringify(L));}catch{message('Gagal menyimpan.');return;}
   message('Daftar pilihan disimpan.');ST.pilihan();};},
 tujuan(){
  spEl().innerHTML=`<p class="note">Alamat tujuan dan jaraknya muncul sebagai saran di form Ambulance, dan jarak terisi otomatis saat tujuan dipilih.</p><div class="tj"><input id="tn" placeholder="Alamat / nama tujuan"><input id="tk" inputmode="decimal" placeholder="Jarak (km), contoh 12,5" style="flex:0 1 190px"><button class="btn" id="ta">+ Tambah</button></div><label>Tambah banyak sekaligus (satu per baris: Alamat | km)<br><textarea id="tbulk" rows="3" placeholder="Kp. Contoh, Carita, Pandeglang | 12,5"></textarea></label><button class="btn alt" id="tm">Tambah dari daftar</button><input id="ts" placeholder="Cari tujuan..."><div class="tw"><table><thead><tr><th>ALAMAT / TUJUAN</th><th>JARAK (KM)</th><th></th></tr></thead><tbody id="tr"></tbody></table></div><p class="note" id="tc"></p>`;
  const saveT=T=>{try{localStorage.setItem('fc_tujuan',JSON.stringify(T));return true;}catch{message('Gagal menyimpan.');return false;}};
  const km=v=>{const n=parseFloat(String(v).replace(',','.'));return isNaN(n)||n<0?null:n;};
  const draw=()=>{const T=tujuan(),s=$('#ts').value.toLowerCase(),ks=Object.keys(T).filter(k=>k.toLowerCase().includes(s)).sort((a,b)=>a.localeCompare(b));
   $('#tr').innerHTML=ks.length?ks.map(k=>`<tr><td><input class="in-n" value="${esc(k)}"></td><td><input class="in-k" inputmode="decimal" value="${esc(String(T[k]).replace('.',','))}"></td><td class="act"><button data-s="${esc(k)}">Simpan</button><button data-x="${esc(k)}">Hapus</button></td></tr>`).join(''):'<tr><td colspan="3" class="empty">Belum ada tujuan</td></tr>';
   $('#tc').textContent=Object.keys(T).length+' tujuan tersimpan';};
  draw();$('#ts').oninput=draw;
  $('#ta').onclick=()=>{const n=$('#tn').value.trim(),k=km($('#tk').value);if(!n||k===null){message('Isi alamat tujuan dan jarak (km) dengan benar.');return;}
   const T=tujuan();T[n]=k;if(saveT(T)){$('#tn').value='';$('#tk').value='';draw();message('Tujuan disimpan.');}};
  $('#tm').onclick=()=>{const T=tujuan();let ok=0,bad=0;$('#tbulk').value.split('\n').map(l=>l.trim()).filter(Boolean).forEach(l=>{const i=l.lastIndexOf('|'),n=i<0?'':l.slice(0,i).trim(),k=i<0?null:km(l.slice(i+1));if(n&&k!==null){T[n]=k;ok++;}else bad++;});
   if(ok&&saveT(T)){$('#tbulk').value='';draw();}message(ok+' tujuan ditambahkan'+(bad?`, ${bad} baris dilewati (format salah).`:'.'));};
  $('#tr').onclick=e=>{const b=e.target.closest('button');if(!b)return;const T=tujuan();
   if(b.dataset.x!=null){if(confirm('Hapus tujuan ini?')){delete T[b.dataset.x];if(saveT(T)){draw();message('Tujuan dihapus.');}}return;}
   const tr=b.closest('tr'),n=tr.querySelector('.in-n').value.trim(),k=km(tr.querySelector('.in-k').value),old=b.dataset.s;
   if(!n||k===null){message('Alamat dan jarak harus diisi dengan benar.');return;}
   if(n!==old&&T[n]!==undefined){message('Tujuan dengan nama itu sudah ada.');return;}
   delete T[old];T[n]=k;if(saveT(T)){draw();message('Tujuan diperbarui.');}};},
 pengguna(){
  const U=users(),me=cur(),ok=()=>U.some(z=>z.role==='Admin'&&z.active!==false&&!z.pending);
  const pend=U.filter(z=>z.pending),pendHtml=pend.length?`<h3>Permintaan akun menunggu persetujuan (${pend.length})</h3><div class="tw"><table><thead><tr><th>NAMA</th><th>USERNAME</th><th>DIAJUKAN</th><th>PERAN</th><th></th></tr></thead><tbody id="pt">${pend.map(u=>`<tr><td>${esc(u.name)}</td><td>${esc(u.username)}</td><td>${esc(String(u.requested||'').slice(0,10))}</td><td><select data-pr="${u.id}">${ROLES.map(r=>`<option ${r===u.role?'selected':''}>${r}</option>`).join('')}</select></td><td class="act"><button data-ok="${u.id}">Setujui</button><button data-no="${u.id}">Tolak</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="note">Tidak ada permintaan akun yang menunggu persetujuan.</p>';
  spEl().innerHTML=pendHtml+`<h3>Tambah pengguna</h3><form id="nu" class="uf"><input id="un" placeholder="Nama lengkap" required><input id="uu" placeholder="Username" required pattern="[A-Za-z0-9._]{3,}" title="Minimal 3 karakter: huruf, angka, titik, garis bawah"><input id="up" type="password" placeholder="Password (min. 6)" minlength="6" required><select id="ur">${ROLES.map(r=>`<option>${r}</option>`).join('')}</select><button class="btn">+ Tambah</button></form><div class="tw"><table><thead><tr><th>NAMA</th><th>USERNAME</th><th>HAK AKSES</th><th>AKTIF</th><th></th></tr></thead><tbody id="ut">${U.filter(z=>!z.pending).map(u=>{const s=u.id===me.id;return `<tr><td>${esc(u.name)}</td><td>${esc(u.username)}</td><td><select data-r="${u.id}" ${s?'disabled':''}>${ROLES.map(r=>`<option ${r===u.role?'selected':''}>${r}</option>`).join('')}</select></td><td><input type="checkbox" data-a="${u.id}" ${u.active!==false?'checked':''} ${s?'disabled':''}></td><td class="act"><button data-p="${u.id}">Reset password</button>${s?'':`<button data-x="${u.id}">Hapus</button>`}</td></tr>`;}).join('')}</tbody></table></div><p class="note">Hak akses tiap peran diatur di tab Hak Akses. Akun Anda sendiri tidak bisa diubah atau dihapus dari sini.</p>`;
  $('#nu').onsubmit=async e=>{e.preventDefault();const un=$('#uu').value.trim();
   if(U.some(z=>z.username.toLowerCase()===un.toLowerCase())){message('Username sudah dipakai.');return;}
   try{U.push(await mkUser($('#un').value.trim(),un,$('#up').value,$('#ur').value));}catch{message('Browser tidak mendukung enkripsi sandi.');return;}
   if(saveUsers(U)){message('Pengguna ditambahkan.');ST.pengguna();}};
  if($('#pt'))$('#pt').onclick=e=>{const b=e.target.closest('button');if(!b)return;
   if(b.dataset.ok){const x=U.find(z=>z.id===b.dataset.ok);x.role=$('#pt').querySelector(`[data-pr="${x.id}"]`).value;x.pending=false;x.active=true;delete x.requested;if(saveUsers(U)){message('Akun '+x.name+' disetujui sebagai '+x.role+'.');setUser();ST.pengguna();}}
   else if(b.dataset.no){const x=U.find(z=>z.id===b.dataset.no);if(!confirm('Tolak dan hapus permintaan dari '+x.name+'?'))return;U.splice(U.indexOf(x),1);if(saveUsers(U)){message('Permintaan ditolak.');setUser();ST.pengguna();}}};
  $('#ut').onchange=e=>{const t=e.target,x=U.find(z=>z.id===(t.dataset.r||t.dataset.a));if(!x)return;
   if(t.dataset.r)x.role=t.value;else x.active=t.checked;
   if(!ok()){message('Harus ada minimal satu Admin yang aktif.');ST.pengguna();return;}
   if(saveUsers(U))message('Perubahan disimpan.');};
  $('#ut').onclick=async e=>{const b=e.target.closest('button');if(!b)return;
   if(b.dataset.p){const x=U.find(z=>z.id===b.dataset.p),pw=await askPw('Reset password: '+x.name);if(!pw)return;x.salt=newSalt();x.hash=await hashPw(pw,x.salt);if(saveUsers(U))message('Password direset.');}
   else if(b.dataset.x){const x=U.find(z=>z.id===b.dataset.x);if(!confirm('Hapus pengguna '+x.name+'?'))return;U.splice(U.indexOf(x),1);
    if(!ok()){message('Harus ada minimal satu Admin yang aktif.');ST.pengguna();return;}if(saveUsers(U)){message('Pengguna dihapus.');ST.pengguna();}}};},
 akses(){const R2=lsj('fc_roles',{}),roles=ROLES.slice(1);
  const opt=m=>VIEWONLY.includes(m)?[[0,'Tidak'],[1,'Boleh']]:m==='pengaturan'?[[0,'Tidak'],[2,'Kelola daftar & tujuan']]:[[0,'Tidak'],[1,'Lihat saja'],[2,'Kelola (tambah/ubah/hapus)']];
  spEl().innerHTML=`<p class="note">Admin selalu punya akses penuh. Atur hak akses peran lain untuk setiap menu. Tab Pengguna, Hak Akses, dan Data & Cadangan hanya untuk Admin.</p><div class="tw"><table><thead><tr><th>MENU</th>${roles.map(r=>`<th>${r.toUpperCase()}</th>`).join('')}</tr></thead><tbody>${MENU.map(m=>`<tr><td>${MLAB[m]}</td>${roles.map(r=>{const v=+((R2[r]||{})[m]??DEFROLE[r][m]);return `<td><select data-r="${r}" data-m="${m}">${opt(m).map(([k,l])=>`<option value="${k}" ${v===k?'selected':''}>${l}</option>`).join('')}</select></td>`;}).join('')}</tr>`).join('')}</tbody></table></div><div class="uf"><button class="btn" id="sa">Simpan hak akses</button><button class="btn alt" id="sd">Kembalikan ke bawaan</button></div>`;
  $('#sa').onclick=()=>{const o={};spEl().querySelectorAll('select').forEach(s=>{(o[s.dataset.r]=o[s.dataset.r]||{})[s.dataset.m]=+s.value;});try{localStorage.setItem('fc_roles',JSON.stringify(o));message('Hak akses disimpan.');}catch{message('Gagal menyimpan.');}};
  $('#sd').onclick=()=>{if(confirm('Kembalikan hak akses ke pengaturan bawaan?')){try{localStorage.removeItem('fc_roles');}catch{}ST.akses();message('Hak akses dikembalikan.');}};},
 data(){
  spEl().innerHTML=`<h3>Cadangan data</h3><p class="note">Cadangan berisi seluruh data, pengaturan, dan akun pengguna (password tersimpan dalam bentuk sandi acak/hash). Foto belum ikut tercadangkan. Simpan file ini di tempat aman.</p><div class="uf"><button class="btn" id="bk">Unduh cadangan (.json)</button><label class="btn alt" style="cursor:pointer">Pulihkan dari file<input type="file" id="rf" accept="application/json,.json" hidden></label></div><hr style="border-color:#245b3e;width:100%"><h3>Reset</h3><p class="note">Mengembalikan data Data Jenazah, Pemulasaran, Ambulance, dan Inventaris ke data contoh. Akun dan pengaturan tidak berubah.</p><button class="btn danger" id="rs">Reset data modul ke contoh</button>`;
  $('#bk').onclick=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('fc_')&&k!=='fc_remember')o[k]=localStorage.getItem(k);}
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='cadangan-'+today()+'.json';a.click();URL.revokeObjectURL(a.href);};
  $('#rf').onchange=async e=>{const f=e.target.files[0];if(!f)return;let o;try{o=JSON.parse(await f.text());}catch{message('File bukan cadangan yang valid.');return;}
   const ks=o&&typeof o==='object'?Object.keys(o):[];if(!ks.length||ks.some(k=>!k.startsWith('fc_'))||!o.fc_users){message('File ini bukan cadangan aplikasi.');return;}
   if(!confirm('Pulihkan cadangan? Semua data, pengaturan, dan akun saat ini akan DIGANTI, lalu Anda harus masuk ulang.'))return;
   try{Object.keys(localStorage).filter(k=>k.startsWith('fc_')).forEach(k=>localStorage.removeItem(k));ks.filter(k=>k!=='fc_remember').forEach(k=>localStorage.setItem(k,String(o[k])));sessionStorage.removeItem('fc_session');}catch{message('Gagal memulihkan.');return;}
   location.reload();};
  $('#rs').onclick=()=>{if(confirm('Hapus semua data buatan Anda dan kembalikan data contoh?')){Object.keys(M).forEach(k=>{try{localStorage.removeItem('fc_'+k);}catch{}});try{localStorage.removeItem('fc_mobil');}catch{}fotoClear();message('Data direset.');}};}
};

/* ===== Ambulance (laporan perjalanan) ===== */
const lsj=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));if(v&&(!Array.isArray(v)||v.length))return v;}catch{}return d;};
const kend=()=>lsj('fc_kend',['A 0001 XX | Ambulance Jenazah','A 0002 XX | Ambulance Jenazah','A 0003 XX | Ambulance Gawat Darurat','A 1000 APV | Kendaraan Dinas Lainnya']).map(s=>{const[p,t]=String(s).split('|').map(z=>z.trim());return{p,t:t||'Ambulance Jenazah'};}).filter(v=>v.p);
const sopir=()=>lsj('fc_sopir',['Pengemudi Contoh 1','Pengemudi Contoh 2']);
const tujuan=()=>lsj('fc_tujuan',{'RSUD Contoh (Rujukan)':25,'Pemakaman Contoh':8});
const pk=(a,v)=>v&&!a.includes(v)?[...a,v]:a;
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* foto disimpan di IndexedDB (localStorage terlalu kecil) */
const idbDo=(mode,fn)=>new Promise((ok,no)=>{try{const r=indexedDB.open('fc_foto',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onerror=()=>no(r.error);r.onsuccess=()=>{const t=r.result.transaction('f',mode),q=fn(t.objectStore('f'));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error);};}catch(e){no(e);}});
const fotoGet=id=>idbDo('readonly',s=>s.get(id)).then(v=>v||[]).catch(()=>[]);
const fotoSet=(id,a)=>idbDo('readwrite',s=>s.put(a,id));
const fotoDel=id=>idbDo('readwrite',s=>s.delete(id)).catch(()=>{});
const fotoClear=()=>idbDo('readwrite',s=>s.clear()).catch(()=>{});
const shrink=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const s=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.7));};im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('img'));};im.src=u;});

async function ambFoto(id){const a=await fotoGet(id);dlg.className='wide';
 dlg.innerHTML=`<h3>Dokumentasi foto</h3>${a.length?`<div class="fg">${a.map(s=>`<img src="${s}" alt="Foto perjalanan">`).join('')}</div>`:'<p class="note">Foto tidak ditemukan di browser ini.</p>'}<div class="row"><button type="button" class="alt" id="cx">Tutup</button></div>`;
 $('#cx').onclick=()=>dlg.close();dlg.showModal();}

function ambForm(rows,i,done){
 if(perm('ambulance')<2){message('Anda tidak memiliki hak untuk mengubah data ini.');return;}
 const x=i==null?{}:rows[i],fa=$('#fa'),V=kend(),dk=load('data'),T=tujuan();
 const tipe=[...new Set(['Ambulance Jenazah',...V.map(z=>z.t)])];
 const g=(n,d)=>x[n]??d??'';
 const op=(a,s)=>a.map(z=>`<option ${z===s?'selected':''}>${esc(z)}</option>`).join('');
 const F=(n,l,c,h,cl)=>`<div class="af ${cl||''}"><label for="a_${n}">${l}</label>${c}${h?`<small>${h}</small>`:''}</div>`;
 const inp=(n,t,v,p,a)=>`<input id="a_${n}" name="${n}" type="${t}" value="${esc(v)}" placeholder="${esc(p||'')}" ${a||''}>`;
 const sel=(n,a,s,ph)=>`<select id="a_${n}" name="${n}" required><option value="">${ph}</option>${op(a,s)}</select>`;
 const lem=x.lembur==='Ya';
 fa.innerHTML=`<div class="panel fa"><form id="af" class="afm"><h3>${i==null?'Tambah':'Ubah'} Laporan Perjalanan</h3>`+
 F('tgl','Tanggal perjalanan',inp('tgl','date',g('tgl',today()),'','required'))+
 F('tipe','Tipe kendaraan',`<select id="a_tipe" name="tipe" required>${op(tipe,g('tipe','Ambulance Jenazah'))}</select>`)+
 F('plat','Nomor polisi kendaraan','<select id="a_plat" name="plat" required></select>','Setelah Ambil Data pasien, hanya kendaraan jenazah yang bisa dipilih.')+
 F('ket','Keterangan perjalanan',`<select id="a_ket" name="ket" required>${op(pk(LST('ket'),g('ket')),g('ket','Rujukan'))}</select>`)+
 F('rm','Nomor RM',`<div class="rmr">${inp('rm','text',g('rm'),'Ketik Nomor RM atau klik untuk memilih','list="dl-rm" autocomplete="off"')}<button type="button" id="ad">Ambil Data</button><button type="button" class="alt" id="rs2">Reset</button></div>`,'Isi Nomor RM untuk mengambil data dari Data Jenazah, atau isi nama pasien dan asal ruangan secara manual.')+
 F('nama','Nama pasien',inp('nama','text',g('nama'),'Nama pasien','required'))+
 F('asal','Asal ruangan',inp('asal','text',g('asal'),'Contoh: IGD, ICU, Ruang Rawat','required'))+
 F('bayar','Jaminan / cara bayar',sel('bayar',pk(LST('ambbayar'),g('bayar')),'Pilih jaminan / cara bayar'))+
 F('tujuan','Tujuan perjalanan',inp('tujuan','text',g('tujuan'),'Ketik atau pilih tujuan perjalanan','required list="dl-tj" autocomplete="off"'),'Pilih tujuan dari daftar agar jarak terisi otomatis, atau ketik tujuan baru.')+
 F('sopir','Nama pengemudi',inp('sopir','text',g('sopir'),'Masukkan nama pengemudi','required list="dl-sp" autocomplete="off"'),'Ketik atau pilih nama pengemudi dari daftar (diatur di Pengaturan).')+
 F('jarak','Jarak tempuh (km)',inp('jarak','number',g('jarak'),'Terisi otomatis atau isi manual','required min="0" step="any"'))+
 F('dokter','Dokter yang mendampingi',inp('dokter','text',g('dokter'),'Opsional untuk perjalanan Rujukan','list="dl-dk" autocomplete="off"'),'Opsional untuk perjalanan Rujukan, kolom dokter pendamping boleh dikosongkan.')+
 `<div class="af lem"><label class="cb"><input type="checkbox" id="a_lembur" name="lembur" ${lem?'checked':''}> <b>Lembur (opsional)</b></label><small>Jika dicentang, jam pulang dan keterangan lembur wajib diisi.</small><div id="lx" ${lem?'':'hidden'}><label for="a_jamlembur">Jam pulang</label>${inp('jamlembur','time',g('jamlembur'))}<label for="a_ketlembur">Keterangan lembur</label>${inp('ketlembur','text',g('ketlembur'),'Alasan lembur')}</div></div>`+
 F('petugas','Nama petugas yang ikut',`<textarea id="a_petugas" name="petugas" rows="3" placeholder="Tuliskan seluruh nama petugas yang ikut, pisahkan dengan koma">${esc(g('petugas'))}</textarea>`)+
 F('foto','Dokumentasi foto (maksimal 5 foto, JPG/PNG/WEBP, masing-masing maksimal 5 MB)','<input id="a_foto" name="foto" type="file" multiple accept="image/jpeg,image/png,image/webp">',x.nfoto?`Sudah ada ${x.nfoto} foto tersimpan. Pilih file baru hanya jika ingin menggantinya.`:'')+
 F('catatan','Catatan tambahan',inp('catatan','text',g('catatan'),'Opsional'))+
 `<div class="af full row"><button class="btn" id="sb">Simpan Laporan Perjalanan</button><button type="button" class="alt" id="bt">Batal</button></div>`+
 `<datalist id="dl-rm">${dk.map(d=>`<option value="${esc(d.rm)}">${esc(d.nama)}</option>`).join('')}</datalist><datalist id="dl-tj">${Object.keys(T).map(t=>`<option value="${esc(t)}">${esc(T[t])} km</option>`).join('')}</datalist><datalist id="dl-sp">${sopir().map(s=>`<option value="${esc(s)}">`).join('')}</datalist><datalist id="dl-dk">${dokter().map(s=>`<option value="${esc(s)}">`).join('')}</datalist></form></div>`;
 const f=$('#af'),q=n=>f.elements[n];
 const fillPlat=()=>{const t=q('tipe').value,cur=q('plat').value,l=V.filter(z=>z.t===t).map(z=>z.p);
  if(x.plat&&x.tipe===t&&!l.includes(x.plat))l.push(x.plat);
  q('plat').innerHTML='<option value="">Pilih nomor polisi kendaraan</option>'+op(l,l.includes(cur)?cur:(x.tipe===t?x.plat:''));};
 fillPlat();q('tipe').onchange=fillPlat;
 q('lembur').onchange=()=>{const on=q('lembur').checked;$('#lx').hidden=!on;q('jamlembur').required=on;q('ketlembur').required=on;};q('lembur').onchange();
 if(g('jarak')!=='')q('jarak').dataset.m=1;
 q('jarak').oninput=()=>{q('jarak').dataset.m=1;};
 q('tujuan').oninput=()=>{const t=q('tujuan').value;if(T[t]!==undefined){q('jarak').value=T[t];delete q('jarak').dataset.m;}};
 $('#ad').onclick=()=>{const r=q('rm').value.trim();if(!r){message('Isi Nomor RM terlebih dahulu.');return;}
  const p=dk.find(d=>String(d.rm).toLowerCase()===r.toLowerCase());
  if(!p){message('Nomor RM tidak ditemukan di Data Jenazah. Isi data pasien secara manual.');return;}
  q('rm').value=p.rm;q('nama').value=p.nama||'';q('asal').value=p.asal||'';q('bayar').value=LST('ambbayar').includes(p.bayar)?p.bayar:'';
  q('tipe').value='Ambulance Jenazah';q('tipe').disabled=true;fillPlat();
  if(q('ket').value==='Antar Jenazah'&&p.kampung){q('tujuan').value=[p.kampung,'RT '+(p.rt||'-'),'RW '+(p.rw||'-'),p.kel,p.kec,p.kab].filter(Boolean).join(', ');delete q('jarak').dataset.m;}
  message('Data pasien diambil dari Data Jenazah.');};
 q('rm').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#ad').click();}};
 $('#rs2').onclick=()=>{['rm','nama','asal','bayar'].forEach(n=>q(n).value='');q('tipe').disabled=false;fillPlat();};
 q('foto').onchange=()=>{const a=[...q('foto').files],ok=['image/jpeg','image/png','image/webp'];
  if(a.length>5)message('Maksimal 5 foto.');else if(a.some(z=>!ok.includes(z.type)))message('Format foto harus JPG, PNG, atau WEBP.');else if(a.some(z=>z.size>5*1024*1024))message('Setiap foto maksimal 5 MB.');else return;
  q('foto').value='';};
 $('#bt').onclick=()=>{fa.innerHTML='';};
 f.onsubmit=async e=>{e.preventDefault();
  if(q('lembur').checked&&(!q('jamlembur').value||!q('ketlembur').value.trim())){message('Jam pulang dan keterangan lembur wajib diisi.');return;}
  const o=Object.fromEntries(new FormData(f));delete o.foto;
  Object.keys(o).forEach(n=>{if(typeof o[n]==='string')o[n]=o[n].trim();});
  o.tipe=q('tipe').value;o.lembur=q('lembur').checked?'Ya':'Tidak';
  if(o.lembur==='Tidak'){o.jamlembur='';o.ketlembur='';}
  o.id=x.id||newId();o.nfoto=x.nfoto||0;
  const sb=$('#sb');sb.disabled=true;
  const files=[...q('foto').files];
  if(files.length){try{const a=await Promise.all(files.map(shrink));await fotoSet(o.id,a);o.nfoto=a.length;}catch{message('Foto gagal disimpan. Data tetap disimpan tanpa foto baru.');}}
  if(i==null)rows.push(o);else rows[i]=o;
  save('ambulance',rows);
  if(o.tujuan&&o.jarak!==''){try{const t=tujuan();t[o.tujuan]=+o.jarak;localStorage.setItem('fc_tujuan',JSON.stringify(t));}catch{}}
  fa.innerHTML='';done();message('Laporan perjalanan disimpan.');};
 fa.scrollIntoView({behavior:'smooth',block:'start'});}

/* ===== Dashboard & daftar data ===== */
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],BLN3=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const nf=n=>Number(n).toLocaleString('id-ID');
const ym=s=>String(s||'').slice(0,7);
const ymLabel=s=>{const[y,m]=s.split('-');return BLN[+m-1]+' '+y;};
const pct=(n,t)=>(t?n/t*100:0).toFixed(1).replace('.',',')+'%';
const ICON={bin:'<path d="M17 18h14l-1.5 14h-11z M15 18h18 M21 15h6"/>',cal:'<rect x="15" y="17" width="18" height="15" rx="2"/><path d="M15 22h18M20 14v5M28 14v5"/>',shield:'<path d="M24 14l9 3v8c0 5-4 8-9 10-5-2-9-5-9-10v-8z M20 24l3 3 6-6"/>',ppl:'<circle cx="24" cy="21" r="3"/><circle cx="18" cy="23" r="2.2"/><circle cx="30" cy="23" r="2.2"/><path d="M18 33c0-4 3-6 6-6s6 2 6 6M13 31c0-3 2-4.5 4-4.5M35 31c0-3-2-4.5-4-4.5"/>'};
const hx=k=>`<svg class="hx" viewBox="0 0 48 48"><polygon points="24,3 43,14 43,34 24,45 5,34 5,14"/><g>${ICON[k]}</g></svg>`;
const sc=(ic,l,v,s,ex)=>`<article class="sc">${hx(ic)}<div><small>${l}</small><strong>${nf(v)}</strong><span>${s}</span>${ex?`<div class="bk">${ex}</div>`:''}</div></article>`;
function donut(segs,center,sub){const t=segs.reduce((a,s)=>a+s.n,0);let c=0;
 const st=t?segs.map(s=>{const a=c/t*100;c+=s.n;return `${s.c} ${a}% ${c/t*100}%`;}).join(','):'#16432e 0 100%';
 return `<div class="dn" style="background:conic-gradient(${st})"><div><b>${nf(center)}</b><small>${sub}</small></div></div>`;}
function mbars(arr){const mx=Math.max(1,...arr);return `<div class="mb">${arr.map((v,i)=>`<div class="mc"><em>${v}</em><div class="mt"><i style="height:${v/mx*100}%"></i></div><span>${BLN3[i]}</span></div>`).join('')}</div>`;}
const umur=u=>{const s=String(u||'').toLowerCase();if(/bulan|hari|minggu/.test(s))return 0;const m=s.match(/\d+/);return m?+m[0]:null;};
const katKet=x=>{const k=String(x.ket||'').toLowerCase().trim();return k==='antar jenazah'?'aj':k==='rujukan'?'rj':k.startsWith('amprah')?'am':'ln';};

function renderDash(){
 const n=new Date(),Y=n.getFullYear(),mk=Y+'-'+String(n.getMonth()+1).padStart(2,'0'),mn=BLN[n.getMonth()]+' '+Y;
 const d=load('data'),a=load('ambulance'),dm=d.filter(x=>ym(x.tgl)===mk),c=(r,f,v)=>r.filter(x=>x[f]===v).length;
 const ageN=(r,gt)=>r.filter(x=>{const u=umur(x.usia);return u!==null&&(u>60)===gt;}).length;
 const perBln=Array(12).fill(0);d.forEach(x=>{if(String(x.tgl||'').startsWith(Y+'-'))perBln[+String(x.tgl).slice(5,7)-1]++;});
 const L=c(d,'jk','Laki-laki'),P=c(d,'jk','Perempuan'),B=c(d,'bayar','BPJS'),U=c(d,'bayar','Umum'),sub='Meninggal bulan '+mn;
 const leg=(col,l,v)=>`<p><i style="background:${col}"></i>${l} <b>${nf(v)}</b></p>`;
 $('#dj').innerHTML=`<h3 class="dh">DASHBOARD DATA JENAZAH</h3>`+
 `<div class="g4">${sc('bin','Total seluruh data jenazah',d.length,'Akumulasi seluruh registrasi')}${sc('cal','Registrasi bulan ini',dm.length,mn)}${sc('shield','Laki-laki (bulan ini)',c(dm,'jk','Laki-laki'),sub)}${sc('ppl','Perempuan (bulan ini)',c(dm,'jk','Perempuan'),sub)}</div>`+
 `<div class="g4">${sc('bin','Pasien BPJS (bulan ini)',c(dm,'bayar','BPJS'),sub)}${sc('cal','Pasien Umum (bulan ini)',c(dm,'bayar','Umum'),sub)}${sc('shield','Pembayaran BPJS (total)',B,'Jumlah keseluruhan data')}${sc('ppl','Pembayaran Umum (total)',U,'Jumlah keseluruhan data')}</div>`+
 `<article class="cp"><div class="ch"><b>JUMLAH SELURUH PASIEN PER BULAN — ${Y}</b><small>12 bulan · berdasarkan tanggal meninggal</small></div>${mbars(perBln)}</article>`+
 `<div class="g2"><article class="cp"><div class="ch"><b>KOMPOSISI JENIS KELAMIN</b><small>Total ${nf(d.length)} data</small></div><div class="dw">${donut([{n:L,c:'#1ff58f'},{n:P,c:'#0f8f63'}],L+P,'Terdata')}<div class="lg">${leg('#1ff58f','Laki-laki',L)}${leg('#0f8f63','Perempuan',P)}<small>Tidak diketahui: ${d.length-L-P}</small></div></div></article>`+
 `<article class="cp"><div class="ch"><b>KOMPOSISI CARA PEMBAYARAN</b><small>Total ${nf(d.length)} data</small></div><div class="dw">${donut([{n:B,c:'#1ff58f'},{n:U,c:'#0f8f63'}],B+U,'Terdata')}<div class="lg">${leg('#1ff58f','BPJS',B)}${leg('#0f8f63','Umum',U)}<small>Lainnya/tidak diketahui: ${d.length-B-U}</small></div></div></article></div>`+
 `<div class="g4">${sc('bin','Usia ≤ 60 tahun (bulan ini)',ageN(dm,false),sub)}${sc('cal','Usia > 60 tahun (bulan ini)',ageN(dm,true),sub)}${sc('shield','Usia ≤ 60 tahun (total)',ageN(d,false),'Seluruh data usia ≤ 60')}${sc('ppl','Usia > 60 tahun (total)',ageN(d,true),'Seluruh data usia > 60')}</div>`;
 /* --- Ambulance --- */
 const am=a.filter(x=>ym(x.tgl)===mk),by=(r,b)=>r.filter(x=>String(x.bayar||'').toUpperCase()===b).length;
 const K=k=>am.filter(x=>katKet(x)===k),aj=K('aj'),rj=K('rj'),ap=K('am'),ln=K('ln'),lx=[...ap,...ln];
 const bk=(r,l)=>`BPJS : <b>${by(r,'BPJS')}</b><br>UMUM : <b>${by(r,'UMUM')}</b>`+(l?`<br>LAINNYA : <b>${r.length-by(r,'BPJS')-by(r,'UMUM')}</b>`:'');
 const names=[...new Set([...sopir(),...am.map(x=>x.sopir).filter(Boolean)])];
 const seg=[['Rujukan',rj.length,'#1ff58f'],['Antar Jenazah',aj.length,'#ffd23f'],['Amprah darah/antar sampel',ap.length,'#22d3ee'],['Lainnya',ln.length,'#ff8a65']],T=am.length;
 $('#da').innerHTML=`<h3 class="dh">DASHBOARD AMBULANCE</h3>`+
 `<div class="g5">${sc('bin','Total seluruh perjalanan aktif',a.length,'Akumulasi seluruh periode')}${sc('cal','Perjalanan bulan ini',T,mn)}${sc('shield','Antar Jenazah',aj.length,mn,bk(aj))}${sc('ppl','Rujukan',rj.length,mn,bk(rj))}${sc('bin','Perjalanan lainnya (termasuk amprah darah)',lx.length,mn,bk(lx,1))}</div>`+
 `<div class="gd">${names.map(s=>sc('cal','Perjalanan - '+esc(s),am.filter(x=>x.sopir===s).length,mn)).join('')}</div>`+
 `<article class="cp"><div class="ch"><b>JUMLAH PERJALANAN BERDASARKAN KEPERLUAN — ${mn.toUpperCase()}</b><small>4 kategori · berdasarkan tanggal perjalanan</small></div><div class="dw">${donut(seg.map(s=>({n:s[1],c:s[2]})),T,'Perjalanan')}<div class="lg2">${seg.map(s=>`<div><p><i style="background:${s[2]}"></i><b>${s[0]}</b></p><p class="big">${s[1]} <small>(${pct(s[1],T)})</small></p></div>`).join('')}</div></div><p class="note">Grafik menghitung laporan perjalanan pada bulan ini (${mn}) dan diperbarui otomatis saat halaman dibuka.</p></article>`;
}

const regNext=(rows,t)=>{const p='FR-'+String(t||today()).replace(/-/g,'')+'-';const mx=rows.reduce((m,r)=>String(r.reg||'').startsWith(p)?Math.max(m,+String(r.reg).slice(p.length)||0):m,0);return p+String(mx+1).padStart(3,'0');};
const fillSel=(id,all,vals,lab)=>{const el=$(id),cur=el.value;el.innerHTML=`<option value="">${all}</option>`+vals.map(v=>`<option value="${esc(v)}">${esc(lab?lab(v):v)}</option>`).join('');el.value=vals.includes(cur)?cur:'';};
const uniq=(rows,f)=>[...new Set(rows.map(f).filter(Boolean))].sort();
const D_=v=>esc(v===undefined||v===null||v===''?'-':v);
const filtHead=(title,ph,ids)=>`<div class="panel pl"><div class="plh"><div><h2>${title}</h2><small id="cn"></small></div><div class="flt"><input id="q" placeholder="${ph}">${ids.map(i=>`<select id="${i}"></select>`).join('')}<button class="btn" id="fl">Filter</button><button class="btn" id="add">+ Tambah</button></div></div><div class="tw">`;

function jen(){
 const k='data',rows=load(k);
 if(rows.some(r=>!r.reg)){rows.forEach(r=>{if(!r.reg)r.reg=regNext(rows,r.tgl);});save(k,rows);}
 const H=['No. Reg','No. RM','Nama Pasien','Tempat, Tgl Lahir','NIK','JK','Usia','Agama','Pekerjaan','Kp. / Dusun','RT','RW','Kel. / Desa','Kecamatan','Kab. / Kota','Dokter','Petugas','Bayar','Ruangan','Pulang Menggunakan','Tgl Masuk','Tgl Meninggal','Jam Meninggal','Dikarenakan','Status','Aksi'];
 view.innerHTML=filtHead('DAFTAR DATA PASIEN','Cari nama / RM / NIK',['fp','fb','fk'])+`<table class="dt"><thead><tr>${H.map(h=>`<th>${h.toUpperCase()}</th>`).join('')}</tr></thead><tbody id="tb"></tbody></table></div></div><p class="note">Data tersimpan hanya di browser ini (demo). Jangan isi data nyata.</p>`;
 const draw=()=>{
  fillSel('#fp','Semua Petugas',uniq(rows,r=>r.petugas));fillSel('#fb','Semua Bulan Meninggal',uniq(rows,r=>ym(r.tgl)).reverse(),ymLabel);fillSel('#fk','Semua Kecamatan',uniq(rows,r=>r.kec));
  const s=$('#q').value.toLowerCase().trim(),p=$('#fp').value,b=$('#fb').value,kc=$('#fk').value;
  const r=rows.map((x,i)=>[x,i]).filter(([x])=>(!s||[x.nama,x.rm,x.nik].some(v=>String(v||'').toLowerCase().includes(s)))&&(!p||x.petugas===p)&&(!b||ym(x.tgl)===b)&&(!kc||x.kec===kc))
   .sort((m,o)=>String(o[0].tgl||'').localeCompare(String(m[0].tgl||''))||String(o[0].reg).localeCompare(String(m[0].reg)));
  $('#cn').textContent=nf(r.length)+' data ditemukan';
  $('#tb').innerHTML=r.length?r.map(([x,i])=>`<tr><td><b>${D_(x.reg)}</b></td><td>${D_(x.rm)}</td><td>${D_(x.nama)}</td><td class="w">${D_(x.ttl)}</td><td>${D_(x.nik)}</td><td>${x.jk==='Laki-laki'?'L':x.jk==='Perempuan'?'P':D_(x.jk)}</td><td>${D_(x.usia)}</td><td>${D_(x.agama)}</td><td>${D_(x.kerja)}</td><td>${D_(x.kampung)}</td><td>${D_(x.rt)}</td><td>${D_(x.rw)}</td><td>${D_(x.kel)}</td><td>${D_(x.kec)}</td><td>${D_(x.kab)}</td><td class="w">${D_(x.dokter)}</td><td class="w">${D_(x.petugas)}</td><td>${D_(x.bayar)}</td><td>${D_(x.asal)}</td><td class="w">${D_(x.pulang)}</td><td>${D_(x.masuk)}</td><td>${D_(x.tgl)}</td><td>${D_(x.jam)}</td><td class="w2">${D_(x.sebab)}</td><td><span class="bd">Diterima</span></td><td class="act"><button data-e="${i}">Edit</button><button data-d="${i}">Hapus</button></td></tr>`).join(''):`<tr><td colspan="${H.length}" class="empty">Tidak ada data</td></tr>`;};
 draw();
 $('#q').oninput=draw;$('#fl').onclick=draw;['#fp','#fb','#fk'].forEach(i=>$(i).onchange=draw);
 $('#add').onclick=()=>form(k,rows,null,draw);
 $('#tb').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.e!=null)form(k,rows,+b.dataset.e,draw);
  else if(b.dataset.d!=null&&confirm('Hapus data ini?')){rows.splice(+b.dataset.d,1);save(k,rows);draw();message('Data dihapus.');}};
}

const shiftEnd=()=>{const[h,m]=String(lsj('fc_shift','14:00')).split(':').map(Number);return (h||0)*60+(m||0);};
const lemDur=j=>{const[h,m]=String(j||'').split(':').map(Number);if(isNaN(h))return 0;const t=h*60+(m||0),e=shiftEnd();return t>=e?Math.floor((t-e)/60):t<420?Math.floor((t+1440-e)/60):0;};
function amb(){
 const k='ambulance',rows=load(k);rows.forEach((r,j)=>{if(!r.id)r.id='x'+j;});
 const H=['Tanggal','Tipe Kendaraan','No. Polisi','Keterangan','Nama Pasien','No. RM','Ruangan','Jaminan','Tujuan / Alamat','Jarak (km)','Pengemudi','Petugas','Dokter','Lembur','Foto','Aksi'];
 view.innerHTML=`<div id="fa"></div>`+filtHead('DAFTAR PERJALANAN AMBULANCE','Cari pasien / RM / tujuan / plat',['fp','fb','fk'])+`<table class="dt"><thead><tr>${H.map(h=>`<th>${h.toUpperCase()}</th>`).join('')}</tr></thead><tbody id="tb"></tbody></table></div></div><p class="note">Data tersimpan hanya di browser ini (demo). Jangan isi data nyata.</p>`;
 const draw=()=>{
  fillSel('#fp','Semua Pengemudi',uniq(rows,r=>r.sopir));fillSel('#fb','Semua Bulan',uniq(rows,r=>ym(r.tgl)).reverse(),ymLabel);fillSel('#fk','Semua Keterangan',uniq(rows,r=>r.ket));
  const s=$('#q').value.toLowerCase().trim(),p=$('#fp').value,b=$('#fb').value,kt=$('#fk').value;
  const r=rows.map((x,i)=>[x,i]).filter(([x])=>(!s||[x.nama,x.rm,x.tujuan,x.plat].some(v=>String(v||'').toLowerCase().includes(s)))&&(!p||x.sopir===p)&&(!b||ym(x.tgl)===b)&&(!kt||x.ket===kt))
   .sort((m,o)=>String(o[0].tgl||'').localeCompare(String(m[0].tgl||'')));
  $('#cn').textContent=nf(r.length)+' data ditemukan';
  const lem=x=>x.lembur==='Ya'?`<div class="lbx"><b>Lembur</b><br>Jam pulang: ${esc(x.jamlembur)}<br>Shift 1 · <b>${lemDur(x.jamlembur)} Jam</b>${x.ketlembur?`<br>${esc(x.ketlembur)}`:''}</div>`:'-';
  $('#tb').innerHTML=r.length?r.map(([x,i])=>`<tr><td>${D_(x.tgl)}</td><td>${D_(x.tipe)}</td><td>${D_(x.plat)}</td><td>${D_(x.ket)}</td><td>${D_(x.nama)}</td><td>${D_(x.rm)}</td><td>${D_(x.asal)}</td><td>${D_(x.bayar)}</td><td class="w2">${D_(x.tujuan)}</td><td>${D_(String(x.jarak??'').replace('.',','))}</td><td>${D_(x.sopir)}</td><td class="w">${D_(x.petugas)}</td><td class="w">${D_(x.dokter)}</td><td>${lem(x)}</td><td>${x.nfoto>0?`<img class="th" data-id="${esc(x.id)}" alt="Foto">`:'-'}</td><td class="act"><button data-e="${i}">Edit</button><button data-d="${i}">Hapus</button></td></tr>`).join(''):`<tr><td colspan="${H.length}" class="empty">Tidak ada data</td></tr>`;
  document.querySelectorAll('#tb img.th').forEach(im=>fotoGet(im.dataset.id).then(z=>{if(z[0])im.src=z[0];}));};
 draw();
 $('#q').oninput=draw;$('#fl').onclick=draw;['#fp','#fb','#fk'].forEach(i=>$(i).onchange=draw);
 $('#add').onclick=()=>ambForm(rows,null,draw);
 $('#tb').onclick=e=>{const t=e.target.closest('img.th');if(t){ambFoto(t.dataset.id);return;}
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.e!=null)ambForm(rows,+b.dataset.e,draw);
  else if(b.dataset.d!=null&&confirm('Hapus laporan ini?')){const[r]=rows.splice(+b.dataset.d,1);fotoDel(r.id);save(k,rows);draw();message('Data dihapus.');}};
}

const R={data:jen,pemulasaran:()=>mod('pemulasaran'),ambulance:amb,inventaris:()=>mod('inventaris'),analisis,laporan,pengaturan};
function route(){
 if(!cur())return;
 const h=(location.hash||'#dashboard').slice(1),page=R[h],key=page?h:'dashboard';
 document.querySelectorAll('.sidebar nav a').forEach(a=>{const k=a.getAttribute('href').slice(1);if(MENU.includes(k))a.hidden=perm(k)<1;a.classList.toggle('active',a.getAttribute('href')==='#'+key);});
 if(perm(key)<1){const f=MENU.find(m=>perm(m)>0);if(!f){message('Akun ini belum punya hak akses ke menu apa pun. Hubungi Admin.');return;}if(location.hash!=='#'+f){location.hash='#'+f;return;}}
 view.classList.toggle('ro',perm(key)<2);
 dash.hidden=!!page;view.hidden=!page;if(page)page();else renderDash();
 $('#sidebar').classList.remove('open');scrollTo(0,0);
}
addEventListener('hashchange',route);boot();
