/*=========================
AOS
=========================*/
AOS.init({
    duration:1000,
    once:true
});

/*=========================
PASSWORD TOGGLE
=========================*/

document.querySelectorAll(".toggle-password").forEach(icon=>{

    icon.addEventListener("click",function(){

        const input=document.getElementById(this.dataset.target);

        if(input.type==="password"){

            input.type="text";
            this.classList.remove("fa-eye");
            this.classList.add("fa-eye-slash");

        }else{

            input.type="password";
            this.classList.remove("fa-eye-slash");
            this.classList.add("fa-eye");

        }

    });

});

/*=========================
ROLE DROPDOWN
=========================*/

const roleBtn=document.getElementById("roleBtn");

if(roleBtn){

const dropdown=document.getElementById("dropdownMenu");
const roleText=document.getElementById("selectedRole");
const roleInput=document.getElementById("role");

roleBtn.onclick=function(){

    dropdown.classList.toggle("show");

};

document.querySelectorAll(".dropdown-item").forEach(item=>{

item.onclick=function(){

roleText.innerHTML=this.innerHTML;

roleInput.value=this.dataset.value;

dropdown.classList.remove("show");

};

});

window.onclick=function(e){

if(!e.target.closest(".role-dropdown")){

dropdown.classList.remove("show");

}

};

}

/*=========================
REGEX
=========================*/

/*====================================
SIGNUP ROLE DROPDOWN
====================================*/

const signupRoleBtn = document.getElementById("signupRoleBtn");
const signupDropdown = document.getElementById("signupDropdown");
const signupRoleText = document.getElementById("signupRoleText");
const signupRoleInput = document.getElementById("signupRole");

if (
    signupRoleBtn &&
    signupDropdown &&
    signupRoleText &&
    signupRoleInput
) {

    // Open / Close Dropdown
    signupRoleBtn.addEventListener("click", function () {

        signupDropdown.classList.toggle("show");
        this.classList.toggle("active");

    });

    // Select Role
    document.querySelectorAll("#signupDropdown .dropdown-item").forEach(function (item) {

        item.addEventListener("click", function () {

            const value = this.getAttribute("data-value");
            const text = this.querySelector("span").textContent;

            signupRoleInput.value = value;
            signupRoleText.textContent = text;

            signupDropdown.classList.remove("show");
            signupRoleBtn.classList.remove("active");

        });

    });

    // Close when clicking outside
    document.addEventListener("click", function (e) {

        if (!signupRoleBtn.contains(e.target) &&
            !signupDropdown.contains(e.target)) {

            signupDropdown.classList.remove("show");
            signupRoleBtn.classList.remove("active");

        }

    });

}

/*=========================
REGULAR EXPRESSIONS
=========================*/

const nameRegex = /^[A-Za-z ]+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9]{10}$/;

/*=========================
SIGNUP FORM VALIDATION
=========================*/

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const role = document.getElementById("signupRole").value;
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms").checked;

        /* Empty Fields */

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            password === "" ||
            confirmPassword === ""
        ) {

            alert("Please fill all the fields.");
            return;
        }

        /* Role */

        if (role === "") {

            alert("Please select your role.");
            return;
        }

        /* Name */

        if (!nameRegex.test(name)) {

            alert("Name should contain alphabets only.");
            return;
        }

        /* Email */

        if (!emailRegex.test(email)) {

            alert("Please enter a valid email address.");
            return;
        }

        /* Phone */

        if (!phoneRegex.test(phone)) {

            alert("Phone number must be exactly 10 digits.");
            return;
        }

        /* Password */

        if (password.length < 6) {

            alert("Password must contain at least 6 characters.");
            return;
        }

        /* Confirm Password */

        if (password !== confirmPassword) {

            alert("Password and Confirm Password do not match.");
            return;
        }

        /* Terms */

        if (!terms) {

            alert("Please accept the Terms & Conditions.");
            return;
        }

        /* Save User */

        const user = {
            name: name,
            email: email,
            phone: phone,
            role: role,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Account Created Successfully!");

        signupForm.reset();

        window.location.href = "login.html";

    });

}

/*=========================
LOGIN
=========================*/

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const role = document.getElementById("role").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Empty Validation
        if (email === "" || password === "") {
            alert("Please fill all fields.");
            return;
        }

        // Role Validation
        if (role === "") {
            alert("Please select your role.");
            return;
        }

        // Email Validation
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Password Validation
        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }

        // Save Email & Role
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userRole", role);

        alert("Login Successful!");

        // Role Based Login
        if (role === "admin") {
            window.location.href = "admin.html";
        } else if (role === "client") {
            window.location.href = "client.html";
        }

    });

}