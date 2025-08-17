const containerEl=document.querySelector(".container");
const careers=["Nora","Mohamed omer","Mohamed abdalreqeb","Abrar","Nada"]
let careersIndex=0;

let charecterIndex=0;
updateText()
function updateText(){
charecterIndex++

containerEl.innerHTML=`<h1>Thanks a lot my friend ${careers[careersIndex].slice(0,charecterIndex)}</h1>`;

if (charecterIndex ===careers[careersIndex].length)
    {
        careersIndex++
        charecterIndex=0

}
if(careersIndex ===careers.length){
    careersIndex=0
}
setTimeout(updateText,400);
}