let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');

let carouselDom = document.querySelector('.carousel');
let slideDom = document.querySelector('.carousel .list');
let thumbnailBorderDom = document.querySelector('.carousel .thumbnails');
let thumbnailItemsDom = document.querySelectorAll('.carousel .thumbnails .item');
let timeDom = document.querySelector('.carousel .time');
let menuToggle = document.getElementById('menuToggle');
let menuOverlay = document.getElementById('menuOverlay');
let mobileMenu = document.getElementById('mobileMenu');
let menuClose = document.getElementById('menuClose');
let mobileLinks = document.querySelectorAll('.mobile-nav a');

thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);

prevDom.onclick = function () {
    showSlider('prev');
}


nextDom.onclick = function () {
    showSlider('next');
}

function setMenuState(isOpen) {
    document.body.classList.toggle('menu-open', isOpen);
    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
    if (mobileMenu) {
        mobileMenu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    }
}

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        const isOpen = document.body.classList.contains('menu-open');
        setMenuState(!isOpen);
    });
}

if (menuOverlay) {
    menuOverlay.addEventListener('click', () => {
        setMenuState(false);
    });
}

if (menuClose) {
    menuClose.addEventListener('click', () => {
        setMenuState(false);
    });
}

mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
        setMenuState(false);
    });
});

let timerunning = 2000;
let runtimeout;

function showSlider(type) {
    let sliderItemDom = slideDom.querySelectorAll('.item');
    let thumbnailItemsDom = document.querySelectorAll('.carousel .thumbnails .item');

    if (type === 'next'){
        slideDom.appendChild(sliderItemDom[0]);
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
        carouselDom.classList.add('next');
    }else{
        slideDom.prepend(sliderItemDom[sliderItemDom.length - 1]);
        thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        carouselDom.classList.add('prev');
    }

    clearTimeout(runtimeout);
    runtimeout = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timerunning);
}

