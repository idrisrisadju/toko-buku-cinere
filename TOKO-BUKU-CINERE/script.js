const recentSlider = document.getElementById("recentSlider");

if (recentSlider) {
    let offset = 0;

    const itemWidth = 176; // 160 + gap approx
    const totalItems = recentSlider.children.length;

    setInterval(() => {
        offset++;

        if (offset > totalItems - 3) {
            offset = 0;
        }

        recentSlider.style.transform = `translateX(-${offset * itemWidth}px)`;

    }, 2500);
}
// =======================
// ACTIVE NAVIGATION
// =======================

const page =
window.location.pathname
.split("/")
.pop();

document
.querySelectorAll(".nav-item")
.forEach(item=>{

const href =
item.getAttribute("href");

if(href===page){

document
.querySelectorAll(".nav-item")
.forEach(i=>{

i.classList.remove("active");

});

item.classList.add("active");

}

});



// =======================
// PAGE TRANSITION
// =======================

document
.querySelectorAll(".nav-item")
.forEach(link=>{

link.addEventListener(
"click",

function(e){

e.preventDefault();

document.body.classList.add("page-exit");

setTimeout(()=>{

window.location.href=this.href;

},250);

});

});
const stack=document.getElementById("cardStack");

let cards=[...document.querySelectorAll(".stack-card")];

const lightbox=document.getElementById("lightbox");
const zoom=document.getElementById("zoomImage");

function refresh(){

cards.forEach((card,index)=>{

card.style.transition=".45s";

if(index==0){

card.style.display="block";
card.style.transform="translate(0,0) rotate(0deg) scale(1)";
card.style.opacity="1";
card.style.zIndex="30";

}

else if(index==1){

card.style.display="block";
card.style.transform="translateY(10px) rotate(-5deg) scale(.96)";
card.style.opacity=".85";
card.style.zIndex="20";

}

else if(index==2){

card.style.display="block";
card.style.transform="translateY(20px) rotate(5deg) scale(.92)";
card.style.opacity=".65";
card.style.zIndex="10";

}

else{

card.style.display="none";

}

});

attachSwipe();

}

refresh();

function attachSwipe(){

const card=cards[0];

let startX=0;
let current=0;
let drag=false;

function start(e){

drag=true;

startX=e.touches?
e.touches[0].clientX:
e.clientX;

card.style.transition="none";

}

function move(e){

if(!drag)return;

current=(e.touches?
e.touches[0].clientX:
e.clientX)-startX;

card.style.transform=`translateX(${current}px) rotate(${current/18}deg)`;

}

function end(){

if(!drag)return;

drag=false;

if(Math.abs(current)>100){

card.style.transition=".35s";

card.style.transform=
`translateX(${current>0?600:-600}px)
rotate(${current>0?30:-30}deg)`;

setTimeout(()=>{

cards.push(cards.shift());

stack.appendChild(cards[cards.length-1]);

refresh();

},300);

}

else{

card.style.transition=".35s";

card.style.transform="translateX(0) rotate(0deg)";

}

}

card.onmousedown=start;
document.onmousemove=move;
document.onmouseup=end;

card.ontouchstart=start;
card.ontouchmove=move;
card.ontouchend=end;

card.onclick=function(){

if(Math.abs(current)>8)return;

zoom.src=this.querySelector("img").src;

lightbox.classList.add("show");

};

}

lightbox.onclick=function(){

lightbox.classList.remove("show");

};