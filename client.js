/*=========================================
CLIENT DASHBOARD JS
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
    SIDEBAR
    =========================================*/

    const menuBtn = document.getElementById("clientMenuBtn");
const sidebar = document.getElementById("clientSidebar");
const overlay = document.getElementById("clientOverlay");
const closeBtn = document.getElementById("clientCloseBtn");

menuBtn.addEventListener("click", () => {

    sidebar.classList.add("active");
    overlay.classList.add("active");
    menuBtn.classList.add("hide");

    document.body.style.overflow = "hidden";

});

function closeSidebar(){

    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    menuBtn.classList.remove("hide");

    document.body.style.overflow = "";

}

closeBtn.addEventListener("click", closeSidebar);

overlay.addEventListener("click", closeSidebar);
    /*=========================================
ACTIVE SIDEBAR LINK
=========================================*/

const menuLinks = document.querySelectorAll(".client-sidebar ul li a");

// Highlight current page when page loads
const currentPage = window.location.pathname.split("/").pop();

menuLinks.forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage) {
        link.classList.add("active");
    }

    // Highlight clicked link
    link.addEventListener("click", function () {

        menuLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});

    /*=========================================
    FAVORITE BUTTON
    =========================================*/

    const favoriteButtons = document.querySelectorAll(".property-buttons button");

    favoriteButtons.forEach(button => {

        button.addEventListener("click", () => {

            const icon = button.querySelector("i");

            icon.classList.toggle("fa-solid");
            icon.classList.toggle("fa-regular");

            button.classList.toggle("liked");

        });

    });

    /*=========================================
    PROPERTY CARD HOVER EFFECT
    =========================================*/

    const cards = document.querySelectorAll(".property-card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-10px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

    /*=========================================
    WELCOME ANIMATION
    =========================================*/

    const banner = document.querySelector(".client-banner");

    if (banner) {

        banner.style.opacity = "0";
        banner.style.transform = "translateY(30px)";

        setTimeout(() => {

            banner.style.transition = "0.8s ease";
            banner.style.opacity = "1";
            banner.style.transform = "translateY(0)";

        }, 200);

    }

    /*=========================================
    SCROLL ANIMATION
    =========================================*/

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.2

    });

    document.querySelectorAll(".property-card,.activity-box").forEach(el => {

        el.classList.add("hidden");

        observer.observe(el);

    });

    /*=========================================
    DISPLAY CLIENT EMAIL
    =========================================*/

    const email = localStorage.getItem("userEmail");

if(email){

document.getElementById("clientEmail").innerHTML = email;

}

    /*=========================================
    LOGOUT
    =========================================*/

    const logout = document.querySelector('a[href="index.html"]');

    if (logout) {

        logout.addEventListener("click", function () {

            localStorage.removeItem("clientEmail");

        });

    }

});

/*=========================================
BOOKING ACTIONS
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
    CANCEL BOOKING
    =========================================*/

    const cancelButtons = document.querySelectorAll(".cancel-btn");

    cancelButtons.forEach(button => {

        button.addEventListener("click", function () {

            const confirmCancel = confirm("Are you sure you want to cancel this booking?");

            if (confirmCancel) {

                const card = this.closest(".booking-card");

                const status = card.querySelector(".booking-status");

                status.textContent = "Cancelled";
                status.classList.remove("confirmed");
                status.classList.remove("pending");
                status.classList.add("cancelled");

                this.disabled = true;
                this.textContent = "Cancelled";

                alert("Your booking has been cancelled.");

            }

        });

    });

    /*=========================================
    RESCHEDULE BOOKING
    =========================================*/

    const rescheduleButtons = document.querySelectorAll(".reschedule-btn");

    rescheduleButtons.forEach(button => {

        button.addEventListener("click", function () {

            const newDate = prompt("Enter new booking date (DD/MM/YYYY)");

            if (newDate && newDate.trim() !== "") {

                const card = this.closest(".booking-card");

                const calendar = card.querySelector(".fa-calendar").parentElement;

                calendar.innerHTML =
                `<i class="fa-solid fa-calendar"></i> ${newDate}`;

                alert("Booking rescheduled successfully.");

            }

        });

    });

});

/*=========================================
REMOVE FAVORITE PROPERTY
=========================================*/

const removeButtons = document.querySelectorAll(".remove-favorite");

removeButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".favorite-card");

        const propertyName = card.querySelector("h3").textContent;

        const confirmRemove = confirm(
            `Remove "${propertyName}" from your favorites?`
        );

        if (confirmRemove) {

            card.style.transition = "0.5s ease";
            card.style.opacity = "0";
            card.style.transform = "scale(0.8)";

            setTimeout(() => {

                card.remove();

                alert(`${propertyName} removed from favorites.`);

                checkFavoriteList();

            }, 500);

        }

    });

});


/*=========================================
CHECK EMPTY FAVORITES
=========================================*/

function checkFavoriteList() {

    const grid = document.querySelector(".favorite-grid");

    const cards = document.querySelectorAll(".favorite-card");

    if (cards.length === 0) {

        grid.innerHTML = `

            <div class="empty-favorites">

                <i class="fa-solid fa-heart-crack"></i>

                <h2>No Favorite Properties</h2>

                <p>
                    You haven't saved any properties yet.
                </p>

                <a href="property-list.html" class="browse-btn">
                    Browse Properties
                </a>

            </div>

        `;

    }

}