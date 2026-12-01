$("#lb").onclick=function(){
 if($("#lu").value===DB.K.user&&$("#lp").value===DB.K.pass){try{sessionStorage.setItem("wu_login","1")}catch(e){}location.href="index.html"}
 else $("#le").textContent="Username atau password salah.";
};
$("#lp").onkeydown=function(e){if(e.key==="Enter")$("#lb").click()};
