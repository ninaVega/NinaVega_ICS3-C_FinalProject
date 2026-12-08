function setupCarousel(rowId, prevBtnId, nextBtnId) {
    const items = document.querySelectorAll(`#${rowId} .item`);
    let currentIndex = 0;

    function updateItem(newIndex) {
        items[currentIndex].hidden = true;
        items[currentIndex].classList.remove('active');
        
        currentIndex = newIndex;
        
        items[currentIndex].hidden = false;
        items[currentIndex].classList.add('active');
    }

    document.getElementById(nextBtnId).addEventListener('click', () => {
        updateItem((currentIndex + 1) % items.length);
    });

    document.getElementById(prevBtnId).addEventListener('click', () => {
        updateItem((currentIndex - 1 + items.length) % items.length);
    });
}

// Initialize each row
setupCarousel('topsRow', 'prevTop', 'nextTop');
setupCarousel('bottomsRow', 'prevBottom', 'nextBottom');
