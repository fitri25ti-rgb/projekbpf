var K=DB.K;
$("#view").innerHTML='<div class="top"><h2>Profil Kurir</h2><button class="tgl" id="tgl">'+ic("moon")+'</button></div><div class="panel rv" style="max-width:480px"><label>Nama</label><input id="pn" value="'+esc(K.nama)+'"><label>Email</label><input id="pe" value="'+esc(K.email)+'"><label>Nomor Telepon</label><input id="ph" value="'+esc(K.hp)+'"><button class="btn" id="ps" style="margin-top:.9rem">Simpan Profil</button><div class="msg" id="pm"></div><hr style="border:0;border-top:1px solid var(--bd);margin:1rem 0"><label>Password Lama</label><input id="o" type="password"><label>Password Baru</label><input id="n" type="password"><button class="btn" id="pp" style="margin-top:.9rem">Ubah Password</button><div class="msg" id="pm2"></div></div>';
$("#ps").onclick=function(){K.nama=$("#pn").value||K.nama;K.email=$("#pe").value;K.hp=$("#ph").value;save();toast("Profil berhasil disimpan");document.querySelector(".who b").textContent=K.nama};
$("#pp").onclick=function(){var m=$("#pm2");m.style.color="#d33";
 if($("#o").value!==K.pass){m.textContent="Password lama salah.";return}
 if($("#n").value.length<6){m.textContent="Password baru minimal 6 karakter.";return}
 K.pass=$("#n").value;save();m.style.color="";m.textContent="Password berhasil diubah.";$("#o").value="";$("#n").value=""};
