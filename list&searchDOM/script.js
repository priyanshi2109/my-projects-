let container = document.querySelector('.listcontainer');
let searchinput = document.querySelector('.searchinput');

const arr = [ 
    {
        profurl:' https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        name: 'priyanshi vishwakarma',
        gmail: 'priyanshi@gmail.com'
    },
    {
        profurl:'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        name: 'ankita patel',
        gmail: 'ankitaaaa@gmail.com'
    },
    {
        profurl:'https://images.unsplash.com/photo-1759873911312-327421feccaa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D ',
        name: 'sakshi sen',
        gmail: 'kritisen@gmail.com'
    },
    {
        profurl:'https://images.unsplash.com/photo-1627292441194-0280c19e74e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        name: 'Priyaaa patel',
        gmail: 'Priyaaa@gmail.com'
    }
]
function renderuser(array){
    container.innerHTML = '';
array.map((obj)=>{
    let div = document.createElement('div');
    div.className = 'users';
    let {profurl, name,gmail} = obj;

    div.innerHTML = `<div class="users" ><img src= ${profurl} alt="">
            <div><h3>${name}</h3>
            <p>${gmail}</p></div>
        </div>
    </div>`
    
    container.append(div);
})
}
renderuser(arr);
function handlesearch(e){
 let searchval =e.target.value;
  let filterarr = arr.filter(obj=>{
 return obj.name.toLowerCase().includes(searchval.toLowerCase()) 
 || obj.gmail.toLowerCase().includes(searchval.toLowerCase());
    })
    renderuser(filterarr);
}
searchinput.addEventListener('input', handlesearch);
