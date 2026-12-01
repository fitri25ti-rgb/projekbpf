// Data & fungsi bersama (disimpan di localStorage browser)
var KEY="wu_kurir";
var DEFAULT={
 K:{user:"kurir",pass:"kurir123",nama:"Fitri Mutia",hp:"081200001111",email:"fitri@washup.id"},
 T:[
  {id:"WU-084",tipe:"jemput",st:"menunggu",nama:"Budi Santoso",hp:"0812-9986-7711",aj:"Jl. Soekarno Hatta No. 12",ap:"-",jam:"08:30",cat:"Cuci kiloan 5 kg, pisahkan baju putih."},
  {id:"WU-083",tipe:"antar",st:"siap",nama:"Siti Rahmawati",hp:"0813-1122-3344",aj:"-",ap:"Jl. Sudirman No. 45",jam:"10:00",cat:"Sudah dibayar lunas."},
  {id:"WU-082",tipe:"jemput",st:"menunggu",nama:"Dimas Anggara",hp:"0857-4433-2211",aj:"Jl. Arifin Ahmad No. 7",ap:"-",jam:"11:15",cat:"Ada 2 jas, mohon hati-hati."},
  {id:"WU-081",tipe:"antar",st:"siap",nama:"Anisa Wijaya",hp:"0818-7766-5544",aj:"-",ap:"Jl. Tuanku Tambusai No. 21",jam:"13:00",cat:"Bayar di tempat (COD)."},
  {id:"WU-080",tipe:"jemput",st:"selesai",nama:"Rina Marlina",hp:"0812-5555-0001",aj:"Jl. Melati No. 3",ap:"-",jam:"Kemarin 15:00",cat:"-"},
  {id:"WU-079",tipe:"antar",st:"selesai",nama:"Hendra Putra",hp:"0812-5555-0002",aj:"-",ap:"Jl. Kenanga No. 9",jam:"Kemarin 10:00",cat:"-"},
  {id:"WU-078",tipe:"jemput",st:"selesai",nama:"Lestari Dewi",hp:"0812-5555-0003",aj:"Jl. Cempaka No. 5",ap:"-",jam:"Kemarin 08:00",cat:"-"}
 ]};
function load(){try{var d=JSON.parse(localStorage.getItem(KEY));if(d&&d.K&&d.T)return d}catch(e){}return JSON.parse(JSON.stringify(DEFAULT))}
var DB=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
function $(s){return document.querySelector(s)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function selesai(t){return t.st==="selesai"}
function aktif(){return DB.T.filter(function(t){return !selesai(t)})}
function statusLabel(t){
 if(t.tipe==="jemput")return({menunggu:"Menunggu Jemput",dijemput:"Sudah Dijemput",selesai:"Diserahkan ke Laundry"})[t.st];
 return t.st==="siap"?"Siap Diantar":"Diterima Pelanggan";
}
function tabelTugas(list,kosong){
 if(!list.length)return '<div class="empty">'+kosong+'</div>';
 return '<div class="cards">'+list.map(function(t){
  var j=t.tipe==="jemput";
  return '<div class="tk rv'+(j?"":" a")+'"><div class="tm">'+esc(t.jam.split(" ").pop())+'</div><div class="in"><b>'+esc(t.nama)+' <small>#'+t.id+'</small></b><small>'+(j?ic("pin"):ic("truck"))+" "+esc(j?t.aj:t.ap)+'</small></div><div style="text-align:right"><span class="bdg'+(j?"":" a")+'">'+(j?"Jemput":"Antar")+'</span><br><small style="color:var(--mu);font-size:.65rem">'+statusLabel(t)+'</small></div><a class="btn sm" href="detail-pesanan.html?id='+t.id+'">Detail '+ic("arrow")+'</a></div>';
 }).join("")+'</div>';
}

var ICP={"dash": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"9\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"5\" rx=\"1\"/><rect x=\"14\" y=\"12\" width=\"7\" height=\"9\" rx=\"1\"/><rect x=\"3\" y=\"16\" width=\"7\" height=\"5\" rx=\"1\"/>", "list": "<path d=\"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01\"/>", "hist": "<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l3 2\"/>", "user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>", "out": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><path d=\"M16 17l5-5-5-5M21 12H9\"/>", "bag": "<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z\"/><path d=\"M3 6h18\"/><path d=\"M16 10a4 4 0 0 1-8 0\"/>", "truck": "<path d=\"M1 3h13v13H1z\"/><path d=\"M14 8h4l3 3v5h-7\"/><circle cx=\"5.5\" cy=\"18.5\" r=\"2\"/><circle cx=\"17.5\" cy=\"18.5\" r=\"2\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "pin": "<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "phone": "<path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z\"/>", "moon": "<path d=\"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z\"/>", "arrow": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>", "back": "<path d=\"M19 12H5M11 18l-6-6 6-6\"/>", "fac": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/><path d=\"M8 7h.01M11 7h.01\"/>"};
function ic(n){return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+ICP[n]+'</svg>'}
