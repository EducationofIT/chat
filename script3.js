const message=`Dear Shreshti ❤️

The day you came into my life,
everything changed.

Before you, life was normal...
but after you, every moment became special.

Your smile makes my worst days better.
Your voice feels like peace to my heart.

Sometimes I may not say it perfectly,
but please remember one thing...

I truly care about you.

Ayushyachya pratyek valanavar
mi tula savali houn saath dein.
Tujhyavar nisseem prem karen
aani dilele vachan mi mareparyant palin.

Tujhya hasnyat mala majha jag dista,
aani tujhya dolyat mala majha bhavishya.

Tu fakt majhi story nahi,
tu majhya ayushyachi most beautiful chapter aahes.`;

let i=0;

function typeLetter(){

if(i<message.length){

document.getElementById("text").innerHTML+=message.charAt(i);

i++;

setTimeout(typeLetter,35);

}else{

document.getElementById("loveLine").style.display="block";

}

}

function openLetter(){

document.getElementById("letter").style.display="block";

typeLetter();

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
