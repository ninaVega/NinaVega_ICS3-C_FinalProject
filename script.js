const topItems = document.querySelectorAll('#topsRow .item');
let currentTop = 0;

document.getElementById('nextTop').addEventListener('click', () => {
    topItems[currentTop].hidden = true;
    currentTop = (currentTop + 1) % topItems.length;
    topItems[currentTop].hidden = false;
});

document.getElementById('prevTop').addEventListener('click', () => {
    topItems[currentTop].hidden = true;
    currentTop = (currentTop - 1 + topItems.length) % topItems.length;
    topItems[currentTop].hidden = false;
});
