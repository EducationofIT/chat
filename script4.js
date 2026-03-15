const message=`Aapli 1st Chat ❤️

Kadhi vatla navhta ki
ek simple "Hi"
majhya ayushyachi itki sundar story banil.

Suruvatila fakt ek small chat hoti,
pan thodya velat
ti majhya divasachya best part banli.

Tujha message aala ki
man automatically happy hoto.

Kadhi smile yeti,
kadhi hasu yet,
aani kadhi fakt tujha nav screen var disla
tari divas special vatayla lagto.

Kadhi kalalach nahi
ki ek chat
majhya life madhe
itki special honar.

Aani kadachit
tya pahilyach chat pasun
manane he maanun ghetla hota ki...

Tu fakt ek chat nahi,
tu majhya ayushyatil
ek khup special person aahes.`;

let i=0;

function typeChat(){

if(i<message.length){

document.getElementById("text").innerHTML+=message.charAt(i);

i++;

setTimeout(typeChat,35);

}else{

document.getElementById("loveLine").style.display="block";

}

}

function openChat(){

document.getElementById("chatContent").style.display="block";

typeChat();

}

/* floating hearts */

setInterval(()=>{

let heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(Math.random()*20+10)+"px";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),6000);

},500);
