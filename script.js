const months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const values=[48,37,52,43,46,65,57,68,55,58,54,82];
const chart=document.getElementById('bars');
values.forEach((v,i)=>{const el=document.createElement('div');el.className='bar';el.innerHTML=`<i style="--h:${v}%"></i><span>${months[i]}</span>`;chart.appendChild(el);});
function tick(){const d=new Date();document.getElementById('clock').textContent=d.toLocaleTimeString('id-ID',{hour12:false});document.getElementById('date').textContent=d.toLocaleDateString('id-ID',{weekday:'long',day:'2-digit',month:'long',year:'numeric'});}
tick();setInterval(tick,1000);
const toast=document.getElementById('toast');let timer;
function message(s){toast.textContent=s;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2600);}
document.getElementById('menu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('fullscreen').addEventListener('click',async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}catch{message('Mode layar penuh tidak tersedia.');}});
document.getElementById('notify').addEventListener('click',()=>message('Belum ada notifikasi pada mode demo.'));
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
 mobil:{t:'Mobil Jenazah',f:[['plat','Plat nomor','text'],['jenazah','Jenazah','text'],['tujuan','Tujuan','text'],['sopir','Sopir','text'],['status','Status',['Tersedia','Berangkat','Selesai']]],
  d:[{plat:'A 0001 XX',jenazah:'Contoh A',tujuan:'Contoh tujuan',sopir:'Sopir 1',status:'Selesai'},{plat:'A 0002 XX',jenazah:'-',tujuan:'-',sopir:'Sopir 2',status:'Tersedia'}]},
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
const userName=()=>{try{return localStorage.getItem('fc_user')||'Petugas';}catch{return 'Petugas';}};
const dokter=()=>{try{const v=JSON.parse(localStorage.getItem('fc_dokter'));if(v)return v;}catch{}return ['dr. Contoh Satu, Sp.PD','dr. Contoh Dua','dr. Pijar Contoh'];};
function fld([n,l,t,o={}],x){
 let v=x[n]??(o.def==='today'?today():o.def)??'';if(n==='petugas')v=x[n]||userName();if(n==='jam'&&v==='-')v='';
 const r=o.o?'':'required';let c;
 if(Array.isArray(t))c=`<select name="${n}" ${r}><option value="">${o.s||'Pilih '+l.toLowerCase()}</option>${t.map(a=>`<option ${v===a?'selected':''}>${a}</option>`).join('')}</select>`;
 else if(t==='textarea')c=`<textarea name="${n}" rows="3" placeholder="${esc(o.p)}" ${r}>${esc(v)}</textarea>`;
 else c=`<input name="${n}" type="${t}" value="${esc(v)}" placeholder="${esc(o.p)}" ${r} ${o.a||''}>`;
 return `<div class="f"><label>${l}${c}</label>${o.cb?'<label class="cb"><input type="checkbox" id="nojam"> Jam tidak diketahui (disimpan sebagai -)</label>':''}${o.h?`<small>${o.h}</small>`:''}</div>`;}
function form(k,rows,i,done){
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
  if(i==null)rows.push(o);else rows[i]=o;save(k,rows);dlg.close();done();message('Data disimpan.');};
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
 view.innerHTML=head('Analisis')+`<div class="grid">${hbars('Jenis kelamin',cnt(d,'jk'))}${hbars('Pembiayaan',cnt(d,'bayar'))}${hbars('Asal ruangan',cnt(d,'asal'))}${hbars('Status mobil',cnt(load('mobil'),'status'))}<article class="panel chart"><div class="heading"><h2>Stok perlu diisi ulang</h2></div>${low.map(x=>`<p class="low">⚠ ${esc(x.barang)}: ${esc(x.stok)} ${esc(x.satuan)} (min ${esc(x.min)})</p>`).join('')||'<p class="note">Semua stok aman.</p>'}</article></div><p class="note">Dihitung otomatis dari data pada modul lain.</p>`;
}

function csv(k){const m=M[k],q=v=>`"${String(v??'').replace(/"/g,'""')}"`;
 const t='\ufeff'+[m.f.map(f=>q(f[1])).join(','),...load(k).map(x=>m.f.map(f=>q(x[f[0]])).join(','))].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download=k+'.csv';a.click();URL.revokeObjectURL(a.href);}

function laporan(){
 view.innerHTML=head('Laporan',`<select id="sel">${Object.keys(M).map(k=>`<option value="${k}">${M[k].t}</option>`).join('')}</select><button class="btn" id="dl">Unduh CSV</button><button class="btn alt" id="pr">Cetak</button>`)+`<div class="panel tw"><table><thead><tr><th>MODUL</th><th>JUMLAH DATA</th></tr></thead><tbody>${Object.keys(M).map(k=>`<tr><td>${M[k].t}</td><td>${load(k).length}</td></tr>`).join('')}</tbody></table></div><p class="note">Dibuat ${new Date().toLocaleString('id-ID')}. Data contoh/demo.</p>`;
 $('#dl').onclick=()=>csv($('#sel').value);$('#pr').onclick=()=>print();
}

function pengaturan(){
 let n='Petugas';try{n=localStorage.getItem('fc_user')||n;}catch{}
 view.innerHTML=head('Pengaturan')+`<div class="panel set"><label>Nama petugas<br><input id="nm" value="${esc(n)}"></label><label>Daftar dokter (satu nama per baris)<br><textarea id="dk" rows="5">${esc(dokter().join('\n'))}</textarea></label><button class="btn" id="sv">Simpan</button><hr style="border-color:#245b3e;width:100%"><button class="btn danger" id="rs">Reset semua data ke contoh</button></div>`;
 $('#sv').onclick=()=>{try{localStorage.setItem('fc_user',$('#nm').value);localStorage.setItem('fc_dokter',JSON.stringify($('#dk').value.split('\n').map(x=>x.trim()).filter(Boolean)));}catch{}setUser();message('Nama disimpan.');};
 $('#rs').onclick=()=>{if(confirm('Hapus semua data buatan Anda dan kembalikan data contoh?')){Object.keys(M).forEach(k=>{try{localStorage.removeItem('fc_'+k);}catch{}});message('Data direset.');}};
}
function setUser(){let n='Petugas';try{n=localStorage.getItem('fc_user')||n;}catch{}$('.user').textContent='◉　'+n+'　⌄';}

const R={data:()=>mod('data'),pemulasaran:()=>mod('pemulasaran'),mobil:()=>mod('mobil'),inventaris:()=>mod('inventaris'),analisis,laporan,pengaturan};
function route(){
 const h=(location.hash||'#dashboard').slice(1),page=R[h];
 document.querySelectorAll('.sidebar nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+(page?h:'dashboard')));
 dash.hidden=!!page;view.hidden=!page;if(page)page();
 $('#sidebar').classList.remove('open');scrollTo(0,0);
}
addEventListener('hashchange',route);setUser();route();
