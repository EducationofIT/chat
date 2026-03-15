/* Password Check */
function checkPassword(){
    var entered = document.getElementById("password").value;
    var correct = "Chiu";

    if(entered === correct){
        document.getElementById("loginScreen").style.display="none";
        document.getElementById("mainContent").style.display="block";
        document.getElementById("bgMusic").play();
        startHearts();
    }else{
        document.getElementById("error").innerText="Wrong Password 💔";
    }
}


/* Show Final Scene */
function showFinal(){
    document.getElementById("mainContent").style.display="none";
    document.getElementById("finalScene").style.display="flex";

    startParticles();
    typeProposal();
}


/* Typing Proposal Text */
var proposal = `💍 Kya tum meri zindagi ka hamesha wala part banogi.........................! ? 💍`


var index = 0;

function typeProposal(){
    var el = document.getElementById("proposalText");
    el.innerHTML = "";
    index = 0;

    function type(){
        if(index < proposal.length){
            el.innerHTML += proposal.charAt(index);
            index++;
            setTimeout(type,40);
        }
    }

    type();
}


/* YES Click Fireworks */
function accepted(){

    for(let i=0;i<80;i++){

        let p=document.createElement("div");
        p.className="particle";

        let x=window.innerWidth/2;
        let y=window.innerHeight/2;

        p.style.left=x+"px";
        p.style.top=y+"px";

        document.body.appendChild(p);

        let angle=Math.random()*360;
        let distance=Math.random()*300;

        let dx=Math.cos(angle)*distance;
        let dy=Math.sin(angle)*distance;

        p.animate([
            {transform:"translate(0,0)",opacity:1},
            {transform:`translate(${dx}px,${dy}px)`,opacity:0}
        ],{
            duration:1200
        });

        setTimeout(()=>p.remove(),1200);
    }

    alert("Yayyyy ❤️ I Love You Forever 💍✨");
}


/* No Button Run Away */
window.onload=function(){

    var noBtn=document.getElementById("noBtn");

    noBtn.addEventListener("mouseover",function(){

        var x=Math.random()*(window.innerWidth-100);
        var y=Math.random()*(window.innerHeight-50);

        noBtn.style.left=x+"px";
        noBtn.style.top=y+"px";

    });

};


/* Floating Hearts */
function startHearts(){

    setInterval(()=>{

        let heart=document.createElement("div");

        heart.className="heart";
        heart.innerHTML="💖";

        heart.style.left=Math.random()*100+"vw";
        heart.style.fontSize=(Math.random()*25+15)+"px";

        document.body.appendChild(heart);

        setTimeout(()=>heart.remove(),6000);

    },400);

}


/* Romantic Background Particles */
function startParticles(){

    setInterval(()=>{

        let p=document.createElement("div");

        p.style.position="fixed";
        p.style.width="3px";
        p.style.height="3px";
        p.style.background="pink";
        p.style.left=Math.random()*100+"vw";
        p.style.top=Math.random()*100+"vh";
        p.style.opacity=Math.random();

        document.body.appendChild(p);

        setTimeout(()=>p.remove(),4000);

    },200);

}