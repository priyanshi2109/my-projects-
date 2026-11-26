let rendombutton = document.querySelector(".rendombtn");
let clrinput = document.querySelector("#clrinput");
let applycolor = document.querySelector(".applyclr");
let currentcolor = document.querySelector(".currentclrval");
let container = document.querySelector(".container")
const colorarray = ['yellow',"acqua","blue","skyblue","green","tomato","red","orange","lightseagreen","white","black","pink"]
const generaterendomcolor = ()=>{
    const rendomnumber = Math.floor(Math.random()*colorarray.length)
    container.style.backgroundColor = colorarray[rendomnumber];
    currentcolor.innerText = colorarray[rendomnumber];
    
}
generaterendomcolor();
const handlerendombtn =()=>{
    console.log("heyy this is rendom color button")
}
rendombutton.addEventListener("click",generaterendomcolor)
const handleclrinput =()=>{
    console.log( )
}
clrinput.addEventListener("click",handleclrinput)
const handleapplyclr = ()=>{
    const color= clrinput.value;
    changecolor(color);
}
applycolor.addEventListener("click",handleapplyclr)
const handlecurrentcolor = ()=>{
    console.log("hey this is current ciolor")
}
currentcolor.addEventListener("click",handlecurrentcolor)
let changecolor = (color)=>{
    container.style.backgroundColor = color;
    currentcolor.innerText = color
}
