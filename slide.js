let index = 0;
const track = document.querySelector('.card-track');
const cards = track.children;

function slide(direction) {
    const wrapper = document.querySelector('.slider-wrapper');
    const cardWidth = cards[0].offsetWidth + 15;
    const cardsPerView = Math.max(1, Math.floor(wrapper.offsetWidth / cardWidth));
    const maxIndex = Math.max(0, cards.length - cardsPerView);

    index += direction;

    if (index < 0) index = 0;
    if (index > maxIndex) index = maxIndex;

    track.style.transform = `translateX(-${index * cardWidth}px)`;
}
