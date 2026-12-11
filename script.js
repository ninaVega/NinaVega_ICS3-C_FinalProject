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



// NOT DONE 



// Initialize each row
setupCarousel('topsRow', 'prevTop', 'nextTop');
setupCarousel('bottomsRow', 'prevBottom', 'nextBottom');


const mainView = document.getElementById('mainView');
const fullCloset = document.getElementById('fullCloset');

function showCloset() {
    mainView.hidden = true;
    fullCloset.hidden = false;
    window.scrollTo(0, 0);
}

function showHome() {
    fullCloset.hidden = true;
    mainView.hidden = false;
}

document.getElementById('enterButton').addEventListener('click', showCloset);
document.getElementById('navCloset').addEventListener('click', (e) => {
    e.preventDefault();
    showCloset();
});

document.getElementById('backButton').addEventListener('click', showHome);
document.getElementById('navHome').addEventListener('click', showHome);
document.getElementById('navWardrobe').addEventListener('click', showHome);
document.getElementById('navAbout').addEventListener('click', showHome);
