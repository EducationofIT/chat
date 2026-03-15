import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
getDatabase,
ref,
push,
set,
onChildAdded,
onChildChanged,
onChildRemoved,
onValue,
update,
remove,
onDisconnect
}
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig={
apiKey:"AIzaSyAE5rQl0HyT3M7z_Bbai62UBN2-yXjn6D4",
authDomain:"chatapp-e2f26.firebaseapp.com",
databaseURL:"https://chatapp-e2f26-default-rtdb.firebaseio.com",
projectId:"chatapp-e2f26"
};

const app=initializeApp(firebaseConfig);
const db=getDatabase(app);

const chatID="love-room";

let username=prompt("Enter Your Name");

if(!username || username.trim()===""){
username="Guest-"+Math.floor(Math.random()*1000);
}

const userId=Date.now();

const userRef=ref(db,"online/"+chatID+"/"+userId);

set(userRef,{
name:username,
lastSeen:Date.now()
});

onDisconnect(userRef).remove();

onValue(ref(db,"online/"+chatID),(snap)=>{

let count=0;
snap.forEach(()=>count++);

document.getElementById("onlineCount").innerText=count+" Online";

});

/* SEND MESSAGE */

document.getElementById("sendBtn").onclick=sendMessage;

function sendMessage(){

const input=document.getElementById("message");

if(!input.value.trim()) return;

const msgRef=push(ref(db,"chats/"+chatID));

set(msgRef,{
id:msgRef.key,
user:username,
text:input.value,
reaction:"",
time:Date.now()
});

input.value="";

}

/* DELETE */

window.deleteMsg=(id)=>{

if(confirm("Delete message?")){
remove(ref(db,"chats/"+chatID+"/"+id));
}

};

/* EDIT */

window.editMsg=(id,oldText)=>{

let newText=prompt("Edit Message",oldText);

if(!newText || newText.trim()==="") return;

update(ref(db,"chats/"+chatID+"/"+id),{
text:newText
});

};

/* REACTION */

window.react=(id,emoji)=>{

update(ref(db,"chats/"+chatID+"/"+id),{
reaction:emoji
});

};

/* RECEIVE */

onChildAdded(ref(db,"chats/"+chatID),(snap)=>{
addMessage(snap.val());
});

onChildChanged(ref(db,"chats/"+chatID),(snap)=>{

const data=snap.val();

const el=document.getElementById(data.id);

if(el) el.outerHTML=createMessage(data);

});

onChildRemoved(ref(db,"chats/"+chatID),(snap)=>{

const data=snap.val();

const el=document.getElementById(data.id);

if(el) el.remove();

});

/* ADD MESSAGE */

function addMessage(data){

const box=document.getElementById("messages");

box.innerHTML+=createMessage(data);

box.scrollTop=box.scrollHeight;

}

/* MESSAGE HTML */

function createMessage(data){

return `

<div class="msg ${data.user===username?'me':''}" id="${data.id}">

<div class="bubble"
onclick="toggleReaction('${data.id}')"
ondblclick="react('${data.id}','❤️')">

<b>${data.user}</b><br>

${data.text || ""}

${data.image ? `<img src="${data.image}">` : ""}

${data.voice ? `<audio controls class="voice" src="${data.voice}"></audio>` : ""}

<div class="reactionBox" id="react-${data.id}">

<span onclick="react('${data.id}','❤️')">❤️</span>
<span onclick="react('${data.id}','😂')">😂</span>
<span onclick="react('${data.id}','😭')">😭</span>
<span onclick="react('${data.id}','👍')">👍</span>
<span onclick="react('${data.id}','✨')">✨</span>
<span onclick="react('${data.id}','🥹')">🥹</span>
<span onclick="react('${data.id}','👀')">👀</span>
<span onclick="react('${data.id}','🫠')">🫠</span>
<span onclick="react('${data.id}','❤️‍🩹')">❤️‍🩹</span>
<span onclick="react('${data.id}','💞')">💞</span>

</div>

<div class="reaction">${data.reaction || ""}</div>

${
data.user===username ?
`<div class="actions">
<button onclick="editMsg('${data.id}','${data.text}')">✏</button>
<button onclick="deleteMsg('${data.id}')">🗑</button>
</div>` : ""
}

</div>

</div>

`;

}

/* REACTION POPUP */

window.toggleReaction=(id)=>{

let box=document.getElementById("react-"+id);

if(box.style.display==="block"){
box.style.display="none";
}else{
box.style.display="block";
}

};

/* EMOJI */

window.addEmoji=(emoji)=>{

let input=document.getElementById("message");

input.value+=emoji;

input.focus();

};

/* IMAGE SEND */

document.getElementById("imgInput").addEventListener("change",(e)=>{

let file=e.target.files[0];

let reader=new FileReader();

reader.onload=function(){

const msgRef=push(ref(db,"chats/"+chatID));

set(msgRef,{
id:msgRef.key,
user:username,
image:reader.result,
reaction:"",
time:Date.now()
});

};

reader.readAsDataURL(file);

});

/* VOICE MESSAGE */

let recorder;
let chunks=[];

window.startRecording=async()=>{

let stream=await navigator.mediaDevices.getUserMedia({audio:true});

recorder=new MediaRecorder(stream);

recorder.start();

chunks=[];

recorder.ondataavailable=e=>{
chunks.push(e.data);
};

recorder.onstop=()=>{

let blob=new Blob(chunks);

let reader=new FileReader();

reader.onload=()=>{

const msgRef=push(ref(db,"chats/"+chatID));

set(msgRef,{
id:msgRef.key,
user:username,
voice:reader.result,
reaction:"",
time:Date.now()
});

};

reader.readAsDataURL(blob);

};

setTimeout(()=>recorder.stop(),3000);

};

/* TYPING */

const messageInput=document.getElementById("message");

messageInput.addEventListener("input",()=>{

set(ref(db,"typing/"+chatID+"/"+userId),username);

setTimeout(()=>{
remove(ref(db,"typing/"+chatID+"/"+userId));
},2000);

});

onValue(ref(db,"typing/"+chatID),(snap)=>{

let text="";

snap.forEach(child=>{
if(child.val()!==username)
text=child.val()+" typing...";
});

document.getElementById("typingStatus").innerText=text;

});