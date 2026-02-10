let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');

let carouselDom = document.querySelector('.carousel');
let slideDom = document.querySelector('.carousel .list');
let thumbnailBorderDoms = document.querySelectorAll('.carousel .thumbnails .item');
let thumbnailItemsDom = document.querySelectorAll('.item');
let timeDom = document.querySelector('.carousel .time');

thumbnailBorderDomsa.appendChild(thumbnailItemsDom[0]);

prevDom.onclick = function () {
    showSlider('prev');
}


nextDom.onclick = function () {
    showSlider('next');
}

let timerunning = 2000;
let runtimeout;

function showSlider(type) {
    let sliderItemDom = slideDom.querySelector('.carousel .list .item');
    let thumbnailItemsDom = document.querySelectorAll('.carousel .thumbnails .item');

    if (type === 'next'){
        slideDom.appendChild(sliderItemDom[0]);
        thumbnailBorderDoms.appendChild(thumbnailItemsDom[0]);
        carouselDom.classList.add('next');
    }else{
        slideDom.prepend(sliderItemDom[sliderItemDom.length - 1]);
        thumbnailBorderDoms.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        carouselDom.classList.add('prev');
    }

    clearTimeout(runtimeout);
    runtimeout = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timerunning);
}

