var flt="semua";
function draw(){
 var L=aktif().filter(function(t){return flt==="semua"||t.tipe===flt});
 function b(k,l){return '<button class="btn'+(flt===k?"":" ghost")+'" data-f="'+k+'">'+l+'</button>'}
 $("#view").innerHTML='<div class="top"><h2>Daftar Tugas</h2><button class="tgl" id="tgl">'+ic("moon")+'</button></div><div class="tabs">'+b("semua","Semua")+b("jemput","Jadwal Penjemputan")+b("antar","Jadwal Pengantaran")+'</div>'+tabelTugas(L,"Belum ada tugas dari admin.");
 document.querySelectorAll("[data-f]").forEach(function(x){x.onclick=function(){flt=x.dataset.f;draw()}});
 if(typeof fx==="function"){fx();var g=$("#tgl");}
}
draw();
