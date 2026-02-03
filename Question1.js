let count = 0;
let isThro = false;
const button = document.getElementById('btn');
const countDisplay = document.getElementById('count');

btn.addEventListener('click', () => {
    if (isThro) return; 
    count++;
    countDisplay.innerText = count; 
    isThrottled = true;

    setTimeout(() => {
        isThrottled = false;
    }, 1000);
});