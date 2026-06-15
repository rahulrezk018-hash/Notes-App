
let eDit=null;
function save(){
  let saVe=JSON.parse(localStorage.getItem("save"))||[];
  let input=document.getElementById("input").value;
  let find=saVe.find(item => item.note === input);
let use=new Date();
let time=use.toLocaleTimeString();
let date=use.toLocaleDateString();
  if(input === ""){
    alert("please fill the box");
    return;
  }
  if(find){
    find.qty=find.qty +1;
  }
  else if(eDit !== null){
    saVe[eDit].note=input;
    eDit=null;
  }
  else{
saVe.push({
  note:input,
  date:date,
  time:time,
  qty:1
});
}

  localStorage.setItem("save",JSON.stringify(saVe));
  show();
}
function show(filtered){
  let saVe=filtered||JSON.parse(localStorage.getItem("save"))||[];
let id=document.getElementById("id");
  id.innerHTML="";
  saVe.forEach((item,index)=>{
    id.innerHTML+=`
    <div class="card">
    <h3>• ${item.note}</h3>
    <p> Date : ${item.date}</p>
    <p> ${item.time}</p>
    <button onclick='deLete(${index})'>Delete <i class="fa-solid fa-trash"></i></button>
    <button onclick='Edit(${index})'> Edit <i class="fa-solid fa-pen-to-square"></i></button>
    </div>
    <hr>
    `
  });
  if(saVe.length === 0){
    id.innerHTML="<p style='color:aqua;'>Please add some notes</p>";
    
    return;
  }
  total();
}
function deLete(index){
  let saVe=JSON.parse(localStorage.getItem("save"))||[];
  saVe.splice(index,1);
  localStorage.setItem("save",JSON.stringify(saVe));
  show();
}
function update(){
  let now=new Date();

document.getElementById("time").innerText=now.toLocaleTimeString();
document.getElementById("date").innerText=now.toLocaleDateString();

}
setInterval(update,1000);

function  Edit(index){
  let saVe=JSON.parse(localStorage.getItem("save"))||[];
  document.getElementById("input").value=saVe[index].note;
  eDit=index;
  show();
  
}
function total() {
  let saVe=JSON.parse(localStorage.getItem("save"))||[];
let num=0;
saVe.forEach(item =>{
  num +=item.qty;
});
document.getElementById("total").innerHTML=num;
}
function filter() {
  let saVe=JSON.parse(localStorage.getItem("save"))||[];
  let value=document.getElementById("search").value.toLowerCase();
  let filtered=saVe.filter(item => item.note.toLowerCase().includes(value));
  show(filtered);
}
update();
total();
show();