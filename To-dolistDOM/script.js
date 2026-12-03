let listcontainer = document.querySelector(".listcontainer");
let input = document.querySelector("#input");
let addbtn = document.querySelector("#add");
 let list =[]
function renderList(arr){
    listcontainer.innerHTML="";
arr.map((item) =>{
    let div = document.createElement("div");
    div.classList.add("list");
    div.innerHTML= `<p>${item.text}</p>`;
    let deletebtn = document.createElement("button");
    deletebtn.innerText = "❌";
    div.appendChild(deletebtn);
    div.onclick =()=>{
        handleDelete(item.id);
    }
    listcontainer.appendChild(div);
})
}
function handleDelete(id){
    let a = list.filter((item)=>{
        return item.id !== id;
    })
    list = a;
    renderList(list);
}
renderList(list);
function addtask(){
    let object = {
        id: Date.now(),
        text: input.value
    }
    list.push(object);
    renderList(list);
    input.value="";

}
addbtn.addEventListener("click", addtask)
