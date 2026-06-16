//slider arrow button

const sliderFrame = document.querySelector('.gallery-img');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

nextBtn.addEventListener('click', () => {
    const slideWidth = sliderFrame.clientWidth;
    sliderFrame.scrollLeft += slideWidth;
});

prevBtn.addEventListener('click', () => {
    const slideWidth = sliderFrame.clientWidth;
    sliderFrame.scrollLeft -= slideWidth;
});