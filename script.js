


const sayHey = () => {
    let interval = -1;
    let t = 1;
    interval = setInterval(() => {
        if (interval !== -1 && t >= 5) {
            clearInterval(interval);
            interval = -1;
        }
        alert(`hey for the ${t}${(t === 1) ? 'st' : ((t === 2) ? 'nd' : 'th')} time`);
        t++;
    }, 1000);
}


const box = document.querySelector('.box');

let s = 50;
let Δs = 1;

box.style.width = `${s}px`;
box.style.height = `${s}px`;

setInterval(() => {
    if (100 < s || s < 25) {
        Δs *= -1;
    }
    box.style.width = `${s}px`;
    box.style.height = `${s}px`;
    s += Δs;
}, 10);


const SecInput = document.querySelector('.second__input');

SecInput.addEventListener('keyup', (ev) => {
    if (ev.key !== 'Enter') {
        return;
    }
    let interval = -1;
    interval = setInterval(() => {
        SecInput.value = String(Number(SecInput.value) - 1);
        if (interval !== -1 && SecInput.value == '0') {
            clearInterval(interval);
            interval = -1;
            SecInput.value = '';
            alert('Timer stopped');
        }
    }, 1000);
});