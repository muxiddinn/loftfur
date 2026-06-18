var swiper = new Swiper(".mySwiper", {

    slidesPerView: 3,
    spaceBetween: 30,
    loop: true,

    spaceBetween: 30,

    keyboard: {
        enabled: true,
    },

    autoplay: {
        delay: 1500,
        disableOnInteraction: false,
    },

    pagination: {
        el: ".swiper-pagination",
        dynamicBullets: true,
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    breakpoints: {
        0:{
                slidesPerView: 1,
        },

        500:{
                slidesPerView: 2,
        },

        1000:{
                slidesPerView: 3,
        }
    }
});