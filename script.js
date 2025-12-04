// Select main elements
let searchForm = document.querySelector('.search-form');
let loginForm = document.querySelector('.login-form-container');
let header2 = document.querySelector('.header .header-2');
let loaderContainer = document.querySelector('.loader-container');

// Toggle search form (mobile)
let searchBtn = document.querySelector('#search-btn');
if (searchBtn && searchForm) {
    searchBtn.onclick = () => {
        searchForm.classList.toggle('active');
    };
}

// Toggle login form
let loginBtn = document.querySelector('#login-btn');
if (loginBtn && loginForm) {
    loginBtn.onclick = () => {
        loginForm.classList.toggle('active');
    };
}

// Close login form
let closeLoginBtn = document.querySelector('#close-login-btn');
if (closeLoginBtn && loginForm) {
    closeLoginBtn.onclick = () => {
        loginForm.classList.remove('active');
    };
}

// --- FIX: Throttling implementation for window.onscroll ---
let isScrolling = false; 

// Handle scroll behavior - THROTTLED
window.onscroll = () => {
    // Only execute the core logic if not currently in a scroll timeout
    if (!isScrolling) {
        isScrolling = true;
        
        // Wait 100ms before running the class-modifying logic
        setTimeout(() => {
            // Only if searchForm exists
            if (searchForm) {
                searchForm.classList.remove('active');
            }
        
            if (header2) {
                if (window.scrollY > 80) {
                    header2.classList.add('active');
                } else {
                    header2.classList.remove('active');
                }
            }
            
            // Re-allow the function to run again
            isScrolling = false; 
        }, 100); // 100ms delay for throttling
    }
};

// On page load
window.onload = () => {
    if (header2) {
        if (window.scrollY > 80) {
            header2.classList.add('active');
        } else {
            header2.classList.remove('active');
        }
    }

    fadeOut();
};

// Loader functions
function loader() {
    if (loaderContainer) {
        loaderContainer.classList.add('active');
    }
}

function fadeOut() {
    setTimeout(loader, 4000);
}

// Swiper sliders
var swiper = new Swiper(".books-slider", {
    loop: true,
    centeredSlides: true,
    autoplay: {
        delay: 9500,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});

var swiper = new Swiper(".featured-slider", {
    spaceBetween: 10,
    loop: true,
    centeredSlides: true,
    autoplay: {
        delay: 9500,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        450: {
            slidesPerView: 2,
        },
        768: {
            slidesPerView: 3,
        },
        1024: {
            slidesPerView: 4,
        },
    },
});

var swiper = new Swiper(".arrivals-slider", {
    spaceBetween: 10,
    loop: true,
    centeredSlides: true,
    autoplay: {
        delay: 9500,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});

var swiper = new Swiper(".reviews-slider", {
    spaceBetween: 10,
    grabCursor: true,
    loop: true,
    centeredSlides: true,
    autoplay: {
        delay: 9500,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});