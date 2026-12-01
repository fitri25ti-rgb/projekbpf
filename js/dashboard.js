var a=aktif(),n=function(t){return a.filter(function(x){return x.tipe===t}).length};
var jam=new Date().getHours(),sapa=jam<11?"Selamat pagi":jam<15?"Selamat siang":jam<18?"Selamat sore":"Selamat malam";
$("#view").innerHTML='<div class="top"><h2>Dashboard Kurir</h2><button class="tgl" id="tgl" title="Mode gelap">'+ic("moon")+'</button></div>'+
'<div class="hero rv"><div class="bub" style="width:120px;height:120px;right:40px;top:-30px"></div><div class="bub" style="width:60px;height:60px;right:180px;bottom:-10px;animation-delay:2s"></div><div class="bub" style="width:36px;height:36px;right:110px;top:50px;animation-delay:4s"></div>'+
'<h1>'+sapa+', '+esc(DB.K.nama.split(" ")[0])+'!</h1><p>Kamu punya <b>'+a.length+' tugas</b> hari ini. Semangat bikin pakaian pelanggan sampai tepat waktu.</p></div>'+
'<div class="stats"><div class="stat rv"><div class="ico">'+ic("bag")+'</div><b data-count="'+n("jemput")+'">0</b><span>Tugas Penjemputan</span><small>Hari ini</small></div>'+
'<div class="stat rv"><div class="ico">'+ic("truck")+'</div><b data-count="'+n("antar")+'">0</b><span>Tugas Pengantaran</span><small>Hari ini</small></div>'+
'<div class="stat rv"><div class="ico">'+ic("check")+'</div><b data-count="'+DB.T.filter(selesai).length+'">0</b><span>Tugas Selesai</span><small>+1 dari kemarin</small></div></div>'+
'<div class="sec"><h3>Tugas Hari Ini</h3><small>Diberikan oleh admin</small></div>'+tabelTugas(a,"Semua tugas sudah selesai");
