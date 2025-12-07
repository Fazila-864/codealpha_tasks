let container = document.querySelector(".container");
let overlay = document.querySelector(".image-overlay");
let box = document.querySelector(".image-box");
let img = document.querySelector(".image-box img");
let close = document.querySelector(".cross");
let prev = document.querySelector(".prev");
let next = document.querySelector(".next")
images = Array.from(document.querySelectorAll(".container img"));
let currentIndex = 0;

container.addEventListener('click',(e)=>{
    

    if(e.target.tagName === "IMG"){
        currentIndex = images.indexOf(e.target);
        img.src = images[currentIndex].src;
        overlay.classList.add("showoverlay");
         box.classList.add("showbox");
    }    
})

close.addEventListener('click',()=>{
    overlay.classList.remove("showoverlay");
    box.classList.remove("showbox");
})

overlay.addEventListener('click',(e)=>{
    if(e.target === overlay){
           overlay.classList.remove("showoverlay");
    box.classList.remove("showbox");
    }

})
next.addEventListener("click",(e)=>{
    e.stopPropagation();
    currentIndex = (currentIndex + 1)% images.length;
    img.src = images[currentIndex].src;
})
prev.addEventListener("click",(e)=>{
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + images.length)% images.length;
    img.src = images[currentIndex].src;
})