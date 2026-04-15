// Simple fade-in animation on scroll

const elements = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
});

// initial state
elements.forEach(el=>{
  el.style.opacity="0";
  el.style.transform="translateY(50px)";
  el.style.transition="0.6s";
});