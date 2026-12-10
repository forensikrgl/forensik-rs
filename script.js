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

function pengaturan(){
 let n='Petugas';try{n=localStorage.getItem('fc_user')||n;}catch{}
 view.innerHTML=head('Pengaturan')+`<div class="panel set"><label>Nama petugas<br><input id="nm" value="${esc(n)}"></label><label>Daftar dokter (satu nama per baris)<br><textarea id="dk" rows="5">${esc(dokter().join('\n'))}</textarea></label><label>Daftar kendaraan ambulance (satu per baris, format: Plat | Tipe)<br><textarea id="vk" rows="4">${esc(kend().map(v=>v.p+' | '+v.t).join('\n'))}</textarea></label><label>Daftar pengemudi (satu nama per baris)<br><textarea id="sp" rows="3">${esc(sopir().join('\n'))}</textarea></label><label>Jam akhir Shift 1 (untuk menghitung lama lembur)<br><input id="sh" type="time" value="${esc(lsj('fc_shift','14:00'))}"></label><button class="btn" id="sv">Simpan</button><hr style="border-color:#245b3e;width:100%"><button class="btn danger" id="rs">Reset semua data ke contoh</button></div>`;
 $('#sv').onclick=()=>{try{localStorage.setItem('fc_user',$('#nm').value);localStorage.setItem('fc_dokter',JSON.stringify($('#dk').value.split('\n').map(x=>x.trim()).filter(Boolean)));const ln=id=>$(id).value.split('\n').map(x=>x.trim()).filter(Boolean);localStorage.setItem('fc_kend',JSON.stringify(ln('#vk')));localStorage.setItem('fc_sopir',JSON.stringify(ln('#sp')));localStorage.setItem('fc_shift',JSON.stringify($('#sh').value||'14:00'));}catch{}setUser();message('Pengaturan disimpan.');};
 $('#rs').onclick=()=>{if(confirm('Hapus semua data buatan Anda dan kembalikan data contoh?')){Object.keys(M).forEach(k=>{try{localStorage.removeItem('fc_'+k);}catch{}});['kend','sopir','tujuan','shift','mobil'].forEach(k=>{try{localStorage.removeItem('fc_'+k);}catch{}});fotoClear();message('Data direset.');}};
}
function setUser(){let n='Petugas';try{n=localStorage.getItem('fc_user')||n;}catch{}$('.user').textContent='◉　'+n+'　⌄';}

/* ===== Ambulance (laporan perjalanan) ===== */
const lsj=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));if(v&&(!Array.isArray(v)||v.length))return v;}catch{}return d;};
const kend=()=>lsj('fc_kend',['A 0001 XX | Ambulance Jenazah','A 0002 XX | Ambulance Jenazah','A 0003 XX | Ambulance Gawat Darurat','A 1000 APV | Kendaraan Dinas Lainnya']).map(s=>{const[p,t]=String(s).split('|').map(z=>z.trim());return{p,t:t||'Ambulance Jenazah'};}).filter(v=>v.p);
const sopir=()=>lsj('fc_sopir',['Pengemudi Contoh 1','Pengemudi Contoh 2']);
const tujuan=()=>lsj('fc_tujuan',{'RSUD Contoh (Rujukan)':25,'Pemakaman Contoh':8});
const KET=['Antar Jenazah','Rujukan','Amprah darah/antar sampel','Lainnya'],BYR=['BPJS','Umum','MOU','Lainnya'];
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
 F('ket','Keterangan perjalanan',`<select id="a_ket" name="ket" required>${op(pk(KET,g('ket')),g('ket','Rujukan'))}</select>`)+
 F('rm','Nomor RM',`<div class="rmr">${inp('rm','text',g('rm'),'Ketik Nomor RM atau klik untuk memilih','list="dl-rm" autocomplete="off"')}<button type="button" id="ad">Ambil Data</button><button type="button" class="alt" id="rs2">Reset</button></div>`,'Isi Nomor RM untuk mengambil data dari Data Jenazah, atau isi nama pasien dan asal ruangan secara manual.')+
 F('nama','Nama pasien',inp('nama','text',g('nama'),'Nama pasien','required'))+
 F('asal','Asal ruangan',inp('asal','text',g('asal'),'Contoh: IGD, ICU, Ruang Rawat','required'))+
 F('bayar','Jaminan / cara bayar',sel('bayar',pk(BYR,g('bayar')),'Pilih jaminan / cara bayar'))+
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
  q('rm').value=p.rm;q('nama').value=p.nama||'';q('asal').value=p.asal||'';q('bayar').value=BYR.includes(p.bayar)?p.bayar:'';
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
 const h=(location.hash||'#dashboard').slice(1),page=R[h];
 document.querySelectorAll('.sidebar nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+(page?h:'dashboard')));
 dash.hidden=!!page;view.hidden=!page;if(page)page();else renderDash();
 $('#sidebar').classList.remove('open');scrollTo(0,0);
}
addEventListener('hashchange',route);setUser();route();
