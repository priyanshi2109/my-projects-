let openmodel= document.querySelector(".btn");
let modelcontainer = document.querySelector(".modelcontainer");
let closebutton = document.querySelector(".closebtn");
openmodel.addEventListener("click",()=>{
  modelcontainer.style.display = " flex";
})
closebutton.addEventListener("click",()=>{
   modelcontainer.style.display = " none";
})
// if we click outside the modelcontent then modelcontainer display should be none

modelcontainer.addEventListener("click",(event)=>{
  if(event.target.className === 'modelcontainer'){
    modelcontainer.style.display = " none";
  }
})