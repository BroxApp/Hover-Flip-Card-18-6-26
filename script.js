const card = document.getElementById('card1');

card?.addEventListener('click', () => {
    card.classList.toggle('is-flipped');
});