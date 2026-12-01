(function(){
 var ok=false;try{ok=sessionStorage.getItem("wu_login")==="1"}catch(e){}
 if(!ok){location.replace("login.html");return}
 var p=document.body.dataset.page;
 var menu=[["dashboard","index.html",ic("dash")+"<span>Dashboard</span>"],["tugas","daftar-tugas.html",ic("list")+"<span>Daftar Tugas</span>"],["riwayat","riwayat.html",ic("hist")+"<span>Riwayat</span>"],["profil","profil.html",ic("user")+"<span>Profil</span>"]];
 $("#side").innerHTML='<div class="brand"><div class="av">W</div><div><b>WashUp</b><small>KURIR WORKSPACE</small></div></div><div class="lbl">MENU UTAMA</div>'+
  menu.map(function(m){return '<a class="nav'+((m[0]===p||(p==="detail"&&m[0]==="tugas"))?" on":"")+'" href="'+m[1]+'">'+m[2]+'</a>'}).join("")+
  '<div class="sp"></div><a class="nav" href="#" id="logout">'+ic("out")+'<span>Logout</span></a><div class="who"><b>'+esc(DB.K.nama)+'</b><small>Kurir WashUp</small></div>';
 $("#logout").onclick=function(e){e.preventDefault();try{sessionStorage.removeItem("wu_login")}catch(x){}location.href="login.html"};
})();
