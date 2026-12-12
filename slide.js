let index = 0;
const track = document.querySelector('.card-track');
const cards = track.children;
const cardsPerView = 4;

    function slide(direction) {
        const maxIndex = cards.length - cardsPerView;
        index += direction;

        if (index < 0) index = 0;
        if (index > maxIndex) index = maxIndex;

        const cardWidth = cards[0].offsetWidth + 15;
        track.style.transform = `translateX(-${index * cardWidth}px)`;
    }