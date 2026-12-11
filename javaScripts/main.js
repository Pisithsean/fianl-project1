document.addEventListener("DOMContentLoaded", () => {
    //const hamburger = document.getElementById("hamburger-btn");
    //const navMenu = document.getElementById("nav-menu");

    //if (hamburger && navMenu) {
       //hamburger.addEventListener("click", () => {
            //navMenu.classList.toggle("open");
            //const icon = hamburger.querySelector("i");
           // if (navMenu.classList.contains("open")) {
               /* icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                const icon = hamburger.querySelector("i");
                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            });
        });
    }*/

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you! Your message has been sent to YangKenh Team.");
            contactForm.reset();
        });
    }
});
