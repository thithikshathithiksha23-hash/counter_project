const decbtn=document.getElementById("dec");
const incbtn=document.getElementById("inc");
const resetbtn=document.getElementById("reset");
const counterlabel=document.getElementById("countlabel");
let count=0;
incbtn.onclick=function(){
    count++;
    counterlabel.textContent=count;
}
decbtn.onclick=function(){
    count--;
    counterlabel.textContent=count;
}
resetbtn.onclick=function(){
    count=0;
    counterlabel.textContent=count;
}