// ==========================================
// Navbar Aktif Saat Scroll
// ==========================================

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if(top >= offset && top < offset + height){

            navLinks.forEach(link=>{
                link.classList.remove("active");
            });

            document.querySelector('header nav a[href*=' + id + ']')
            .classList.add("active");
        }

    });

};



// ==========================================
// Header Berubah Saat Scroll
// ==========================================

window.addEventListener("scroll",function(){

    let header=document.querySelector("header");

    header.classList.toggle("sticky",window.scrollY>100);

});



// ==========================================
// Smooth Scroll
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({

behavior:"smooth"

});

});

});



// ==========================================
// Efek Typing
// ==========================================

const text = [
"Mahasiswa Teknik Informatika",
"Web Developer",
"Frontend Developer",
"Backend Developer",
"UI Designer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function typing(){

    if(count===text.length){

        count=0;

    }

    currentText=text[count];

    letter=currentText.slice(0,++index);

    const span=document.querySelector(".home-content span");

    if(span){

        span.textContent=letter;

    }

    if(letter.length===currentText.length){

        count++;

        index=0;

        setTimeout(typing,1500);

    }else{

        setTimeout(typing,120);

    }

})();



// ==========================================
// Fade In Section
// ==========================================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

const hidden=document.querySelectorAll("section");

hidden.forEach(el=>observer.observe(el));



// ==========================================
// Tombol Back To Top
// ==========================================

const button=document.createElement("button");

button.innerHTML="⬆";

button.id="topBtn";

document.body.appendChild(button);

button.style.position="fixed";
button.style.bottom="30px";
button.style.right="30px";
button.style.width="50px";
button.style.height="50px";
button.style.borderRadius="50%";
button.style.border="none";
button.style.cursor="pointer";
button.style.background="#38bdf8";
button.style.color="white";
button.style.fontSize="22px";
button.style.display="none";
button.style.boxShadow="0 0 15px #38bdf8";
button.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(document.documentElement.scrollTop>250){

button.style.display="block";

}else{

button.style.display="none";

}

});

button.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};



// ==========================================
// Animasi Card Hover
// ==========================================

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px) scale(1.05)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px) scale(1)";

});

});



// ==========================================
// Efek Project Hover
// ==========================================

const projects=document.querySelectorAll(".project-box");

projects.forEach(project=>{

project.addEventListener("mouseover",()=>{

project.style.boxShadow="0 0 25px #38bdf8";

});

project.addEventListener("mouseout",()=>{

project.style.boxShadow="none";

});

});



// ==========================================
// Menampilkan Tahun Otomatis di Footer
// ==========================================

const year=new Date().getFullYear();

const footer=document.querySelector("footer p");

if(footer){

footer.innerHTML="© "+year+" Arlan Tangguh | Teknik Informatika";

}



// ==========================================
// Loading Animation
// ==========================================

window.addEventListener("load",()=>{

document.body.style.opacity="0";

setTimeout(()=>{

document.body.style.transition="1s";

document.body.style.opacity="1";

},200);

});