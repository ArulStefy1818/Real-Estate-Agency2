/*==========================================
AOS ANIMATION
==========================================*/

AOS.init({
    duration:1000,
    once:true,
    easing:"ease-in-out"
});


/*==========================================
MOBILE MENU
==========================================*/

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
});


/*==========================================
CLOSE MENU AFTER CLICK
==========================================*/

document.querySelectorAll(".mobile-menu a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

    });

});


/*==========================================
CLICK OUTSIDE TO CLOSE
==========================================*/

document.addEventListener("click", function(e){

    if(
        !mobileMenu.contains(e.target) &&
        !menuBtn.contains(e.target)
    ){
        mobileMenu.classList.remove("active");
    }

});


/*==========================================
STICKY HEADER
==========================================*/

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

});


/*==========================================
BACKGROUND VIDEO SLIDER
==========================================*/

const videos = document.querySelectorAll(".bg-video");

let currentVideo = 0;

function changeVideo(){

    videos[currentVideo].classList.remove("active");

    currentVideo++;

    if(currentVideo >= videos.length){

        currentVideo = 0;

    }

    videos[currentVideo].classList.add("active");

}

setInterval(changeVideo, 8000);


/*==========================================
SMOOTH SCROLL
==========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/*==========================================
ESC KEY CLOSE MENU
==========================================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        mobileMenu.classList.remove("active");

    }

});


/*==========================================
BUTTON RIPPLE EFFECT
==========================================*/

const buttons = document.querySelectorAll(".btn,.btn-outline,.login-btn,.mobile-login");

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transition=".35s";

    });

});


/*==========================================
HEADER SHADOW ANIMATION
==========================================*/

window.addEventListener("scroll",()=>{

    if(window.scrollY>150){

        header.style.boxShadow="0 12px 35px rgba(0,0,0,.12)";

    }

    else{

        header.style.boxShadow="none";

    }

});

//==============================
// Contact Form Validation
//==============================

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const property = document.getElementById("property").value;
    const message = document.getElementById("message").value.trim();

    const namePattern = /^[A-Za-z ]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    // Name
    if(name === ""){
        alert("Please enter your name.");
        document.getElementById("name").focus();
        return;
    }

    if(!namePattern.test(name)){
        alert("Name should contain only alphabets.");
        document.getElementById("name").focus();
        return;
    }

    // Email
    if(email === ""){
        alert("Please enter your email.");
        document.getElementById("email").focus();
        return;
    }

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address.");
        document.getElementById("email").focus();
        return;
    }

    // Phone
    if(phone === ""){
        alert("Please enter your phone number.");
        document.getElementById("phone").focus();
        return;
    }

    if(!phonePattern.test(phone)){
        alert("Phone number must contain exactly 10 digits.");
        document.getElementById("phone").focus();
        return;
    }

    // Property
    if(property === ""){
        alert("Please select a property type.");
        document.getElementById("property").focus();
        return;
    }

    // Message
    if(message === ""){
        alert("Please enter your message.");
        document.getElementById("message").focus();
        return;
    }

    // Success

    alert("Your request has been sent successfully!");

    // Clear Form
    form.reset();

    // Redirect
    window.location.href = "404.html";

});

}

/*=========================================
PAGE LOADER
=========================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    // Keep loader visible for 3 seconds
    setTimeout(() => {

        loader.classList.add("loader-hide");

        // Remove after fade animation
        setTimeout(() => {

            loader.style.display = "none";

        }, 800);

    }, 3000);

});