var id=new URLSearchParams(location.search).get("id");
var t=DB.T.filter(function(x){return x.id===id})[0];
if(!t){$("#view").innerHTML='<div class="empty">Pesanan tidak ditemukan.<br><br><a class="btn" href="daftar-tugas.html">Kembali</a></div>'}
else{
 var j=t.tipe==="jemput",aksi="",lv=j?{menunggu:0,dijemput:1,selesai:2}[t.st]:(t.st==="siap"?0:1);
 var lab=j?["Menunggu","Dijemput","Di Laundry"]:["Siap Diantar","Diterima"];
 if(j){if(t.st==="menunggu")aksi='<button class="btn ok" data-a="dijemput">'+ic("check")+' Konfirmasi Sudah Dijemput</button>';else if(t.st==="dijemput")aksi='<button class="btn ok" data-a="selesai">'+ic("fac")+' Serahkan ke Laundry</button>'}
 else if(t.st==="siap")aksi='<button class="btn ok" data-a="selesai">'+ic("check")+' Diterima Pelanggan</button>';
 var stp=lab.map(function(l,i){return '<div class="stp'+(i<=lv?" d":"")+'"><i>'+(i<=lv?ic("check"):i+1)+'</i>'+l+'</div>'}).join("");
 $("#view").innerHTML='<div class="top"><h2>Detail Pesanan #'+t.id+'</h2><button class="tgl" id="tgl">'+ic("moon")+'</button></div><div class="panel rv" style="max-width:560px"><span class="bdg'+(j?"":" a")+'">'+(j?"Penjemputan":"Pengantaran")+'</span><div class="steps">'+stp+'</div>'+
 '<dl><dt>Nama Pelanggan</dt><dd>'+esc(t.nama)+'</dd><dt>Nomor Telepon</dt><dd><a href="tel:'+esc(t.hp.replace(/-/g,""))+'">'+ic("phone")+' '+esc(t.hp)+'</a></dd><dt>Alamat Penjemputan</dt><dd>'+esc(t.aj)+'</dd><dt>Alamat Pengantaran</dt><dd>'+esc(t.ap)+'</dd><dt>Jadwal</dt><dd>'+esc(t.jam)+'</dd><dt>Catatan Pesanan</dt><dd>'+esc(t.cat)+'</dd></dl>'+
 '<div class="actions">'+aksi+'<a class="btn ghost" href="daftar-tugas.html">'+ic("back")+' Kembali</a></div></div>';
 var b=$("[data-a]");if(b)b.onclick=function(){t.st=b.dataset.a;save();try{sessionStorage.setItem("wu_toast","Status berhasil diperbarui")}catch(e){}location.reload()};
}
