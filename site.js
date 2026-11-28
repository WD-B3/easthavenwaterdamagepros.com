(function(){
var b=document.getElementById("navtoggle"),m=document.getElementById("mobilemenu");
if(!b||!m)return;
b.addEventListener("click",function(){
var o=m.classList.toggle("open");
b.setAttribute("aria-expanded",o?"true":"false");
b.textContent=o?"Close":"Menu";
document.documentElement.style.overflow=o?"hidden":"";
});
window.addEventListener("resize",function(){
if(window.innerWidth>900){m.classList.remove("open");b.setAttribute("aria-expanded","false");b.textContent="Menu";document.documentElement.style.overflow="";}
});
})();
