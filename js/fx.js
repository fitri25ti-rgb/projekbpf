// Efek gerak: muncul halus, hitung angka, toast, mode gelap
function toast(m){var t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.classList.add("on")},20);setTimeout(function(){t.classList.remove("on");setTimeout(function(){t.remove()},400)},2600)}
function fx(){
 document.querySelectorAll("[data-count]").forEach(function(el){
  var to=+el.dataset.count,s=null;
  function f(ts){s=s||ts;var p=Math.min((ts-s)/900,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}
  requestAnimationFrame(f);el.removeAttribute("data-count");
 });
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});
 document.querySelectorAll(".rv:not(.in)").forEach(function(el,i){el.style.transitionDelay=(i%8)*70+"ms";io.observe(el)});
}
(function(){
 try{if(localStorage.getItem("wu_theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}
 var tg=document.getElementById("tgl");
 if(tg)tg.onclick=function(){var d=document.documentElement.dataset.theme==="dark";document.documentElement.dataset.theme=d?"":"dark";try{localStorage.setItem("wu_theme",d?"light":"dark")}catch(e){}};
 try{var m=sessionStorage.getItem("wu_toast");if(m){sessionStorage.removeItem("wu_toast");toast(m)}}catch(e){}
 fx();
})();
