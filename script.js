// Mobile menu
function toggleMenu(){
  document.getElementById("nav")
  .classList.toggle("active");
}

// Typing animation
const words=[
  "Web Developer",
  "CSE Student",
  "Programmer",
  "Tech Enthusiast"
];

let wordIndex=0;
let charIndex=0;
let deleting=false;

function typeEffect(){

  const current=words[wordIndex];

  document.getElementById("typing")
  .textContent=current.substring(0,charIndex);

  if(!deleting && charIndex<current.length){
    charIndex++;
    setTimeout(typeEffect,100);
  }

  else if(deleting && charIndex>0){
    charIndex--;
    setTimeout(typeEffect,50);
  }

  else{
    deleting=!deleting;

    if(!deleting){
      wordIndex=(wordIndex+1)%words.length;
    }

    setTimeout(typeEffect,700);
  }
}

typeEffect();

// Scroll reveal
const observer=new IntersectionObserver(entries=>{

  entries.forEach(entry=>{

    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }

  });

});

document.querySelectorAll(".reveal")
.forEach(element=>observer.observe(element));

// Close mobile menu
document.querySelectorAll("nav a").forEach(link=>{

  link.addEventListener("click",()=>{
    document.getElementById("nav")
    .classList.remove("active");
  });

});

// Current year
document.getElementById("year").textContent=
new Date().getFullYear();
