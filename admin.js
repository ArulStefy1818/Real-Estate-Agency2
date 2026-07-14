const email = localStorage.getItem("userEmail");

if(email){

document.getElementById("adminEmail").innerHTML = email;

}

/*=========================================
MOBILE SIDEBAR
=========================================*/

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

if(menuBtn){

menuBtn.addEventListener("click", function () {

    sidebar.classList.add("active");
    overlay.classList.add("show");
    menuBtn.classList.add("hide");

});

}

if(closeBtn){

closeBtn.addEventListener("click", function () {

    sidebar.classList.remove("active");
    overlay.classList.remove("show");
    menuBtn.classList.remove("hide");

});

}

if(overlay){

overlay.addEventListener("click", function () {

    sidebar.classList.remove("active");
    overlay.classList.remove("show");
    menuBtn.classList.remove("hide");

});

}

/*=========================================
LOGOUT
=========================================*/

const logout = document.getElementById("logoutBtn");

if(logout){

logout.addEventListener("click",function(e){

e.preventDefault();

localStorage.removeItem("loggedInUser");

window.location.href="login.html";

});

}

/*=========================================
ACTIVE SIDEBAR LINK
=========================================*/

const links=document.querySelectorAll(".sidebar ul li a");

links.forEach(link=>{

link.addEventListener("click",function(){

links.forEach(item=>item.classList.remove("active"));

this.classList.add("active");

});

});

/*=========================================
CARD HOVER EFFECT
=========================================*/

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0)";

});

});

/*=========================================
ACTION CARD EFFECT
=========================================*/

const actions=document.querySelectorAll(".action-card");

actions.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0)";

});

});

/*=========================================
TABLE BUTTON
=========================================*/

const viewButtons=document.querySelectorAll("table button");

viewButtons.forEach(button=>{

button.addEventListener("click",()=>{

alert("Property Details Opening...");

});

});

/*=========================
ACTIVE SIDEBAR MENU
=========================*/

const currentPage = window.location.pathname.split("/").pop();

const sidebarLinks = document.querySelectorAll(".sidebar ul li a");

sidebarLinks.forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage) {
        link.classList.add("active");
    }

});

// ================================
// VIEW PROPERTY DETAILS
// ================================

function viewProperty(button){

    let row = button.closest("tr");

    let id = row.children[0].innerText;
    let property = row.children[1].innerText;
    let location = row.children[2].innerText;
    let price = row.children[3].innerText;
    let status = row.children[4].innerText;


    alert(
`Property Details

ID: ${id}

Property: ${property}

Location: ${location}

Price: ${price}

Status: ${status}`
    );

}

/*=========================================
VIEW PROPERTY
==========================================*/


function viewProperty(button){


    let card = button.closest(".property-card");


    let title = card.querySelector("h3").innerText;

    let location = card.querySelector("p").innerText;

    let price = card.querySelector("h4").innerText;

    let status = card.querySelector(".property-image span").innerText;



    alert(

    "PROPERTY DETAILS\n\n" +

    "Name : " + title + "\n" +

    "Location : " + location + "\n" +

    "Price : " + price + "\n" +

    "Status : " + status

    );


}





/*=========================================
EDIT PROPERTY
==========================================*/


function editProperty(button){


    let card = button.closest(".property-card");


    let title = card.querySelector("h3");

    let location = card.querySelector("p");

    let price = card.querySelector("h4");



    let newName = prompt(
        "Edit Property Name",
        title.innerText
    );



    if(newName != null && newName.trim() !== ""){

        title.innerText = newName;

    }




    let newPrice = prompt(
        "Edit Property Price",
        price.innerText
    );



    if(newPrice != null && newPrice.trim() !== ""){

        price.innerText = newPrice;

    }




    let newLocation = prompt(
        "Edit Location",
        location.innerText
    );



    if(newLocation != null && newLocation.trim() !== ""){

        location.innerHTML =
        '<i class="fa-solid fa-location-dot"></i> '
        + newLocation;

    }



    alert(
        "Property Updated Successfully!"
    );


}

/*=========================================
CUSTOMER VIEW BUTTON
=========================================*/

function viewCustomer(button){

    let row = button.closest("tr");


    let id = row.cells[0].innerText;

    let customer = row.querySelector(".customer-name span").innerText;

    let email = row.cells[2].innerText;

    let phone = row.cells[3].innerText;

    let property = row.cells[4].innerText;

    let status = row.cells[5].innerText;



    alert(
`
CUSTOMER DETAILS

ID : ${id}

Name : ${customer}

Email : ${email}

Phone : ${phone}

Interested Property : ${property}

Status : ${status}
`
    );

}





/*=========================================
CUSTOMER EDIT BUTTON
=========================================*/

function editCustomer(button){


    let row = button.closest("tr");


    let name = row.querySelector(".customer-name span");

    let email = row.cells[2];

    let phone = row.cells[3];

    let property = row.cells[4];



    let newName = prompt(
        "Edit Customer Name",
        name.innerText
    );


    if(newName === null || newName.trim()==""){
        return;
    }



    let newEmail = prompt(
        "Edit Email",
        email.innerText
    );


    if(newEmail === null || newEmail.trim()==""){
        return;
    }



    let newPhone = prompt(
        "Edit Phone Number",
        phone.innerText
    );


    if(newPhone === null || newPhone.trim()==""){
        return;
    }




    let newProperty = prompt(
        "Edit Interested Property",
        property.innerText
    );


    if(newProperty === null || newProperty.trim()==""){
        return;
    }




    // Update Data


    name.innerText = newName;

    email.innerText = newEmail;

    phone.innerText = newPhone;

    property.innerText = newProperty;



    // Animation Effect

    row.style.background="#f7f2eb";


    setTimeout(()=>{

        row.style.background="";

    },500);



    alert("Customer Details Updated Successfully!");

}

/*=========================================
BOOKING VIEW BUTTON
=========================================*/

function viewBooking(button){

    let row = button.closest("tr");

    let bookingId = row.cells[0].innerText;
    let customer = row.cells[1].innerText.trim();
    let property = row.cells[2].innerText;
    let date = row.cells[3].innerText;
    let payment = row.cells[4].innerText;
    let status = row.cells[5].innerText;


    alert(
`Booking Details

Booking ID : ${bookingId}

Customer : ${customer}

Property : ${property}

Booking Date : ${date}

Payment : ${payment}

Status : ${status}`
    );

}





/*=========================================
BOOKING EDIT BUTTON
=========================================*/


function editBooking(button){

    let row = button.closest("tr");


    let customer = row.cells[1].innerText.trim();

    let property = row.cells[2];

    let date = row.cells[3];

    let payment = row.cells[4];



    let newProperty = prompt(
        "Edit Property Name:",
        property.innerText
    );


    let newDate = prompt(
        "Edit Booking Date:",
        date.innerText
    );


    let newPayment = prompt(
        "Edit Payment:",
        payment.innerText
    );



    if(newProperty !== null && newProperty !== ""){

        property.innerText = newProperty;

    }


    if(newDate !== null && newDate !== ""){

        date.innerText = newDate;

    }


    if(newPayment !== null && newPayment !== ""){

        payment.innerText = newPayment;

    }



    alert(
        "Booking details updated successfully!"
    );

}

/*=========================================
 PAYMENT DETAILS VIEW BUTTON
=========================================*/

function viewPayment(button){

    let paymentItem = button.closest(".payment-list-item");


    let customer = paymentItem.querySelector(".payment-profile h4").innerText;

    let property = paymentItem.querySelector(".payment-profile p").innerText;

    let transactionID = paymentItem.querySelectorAll(".payment-info strong")[0].innerText;

    let amount = paymentItem.querySelectorAll(".payment-info strong")[1].innerText;

    let method = paymentItem.querySelector(".payment-method").innerText.trim();

    let status = paymentItem.querySelector("span").innerText;



    let message = `
    PAYMENT DETAILS
    
    Customer : ${customer}

    Property : ${property}

    Transaction ID : ${transactionID}

    Amount : ${amount}

    Payment Method : ${method}

    Status : ${status}
    `;



    alert(message);

}