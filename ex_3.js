

const setPos = (box) => {
    box.style.left = `calc(abs(${Math.random() * 100}% - 40px))`;
    box.style.top = `calc(abs(${Math.random() * 100}% - 40px))`;
}

const boxColors = [
    'rgb(20, 220, 220)',
    'rgb(20, 220, 20)',
    'rgb(220, 220, 15)',
    'rgb(220, 140, 20)',
    'rgb(210, 40, 180)',
    'rgb(220, 0, 40)',
];

const boxFunc = (box) => {
    clearInterval(boxIntervals[box.dataset.id][0]);
    boxIntervals[box.dataset.id] = [0, 0];
    box.remove();
    boxNum--;
    return;
}

const game = document.querySelector('.game__space');

let boxNum = 0;
let boxIntervals = Array(10).fill(0).map(x => [0, 0]);

setInterval(() => {
    console.log(boxNum, boxIntervals);
    if (boxNum < 10) {
        const box = document.createElement('div');
        box.classList = 'square';
        box.dataset.id = boxIntervals.findIndex(x => x[0] === 0);
        setPos(box);
        game.appendChild(box);
        box.addEventListener('click', () => boxFunc(box));
        boxIntervals[box.dataset.id][1] = 0;
        boxIntervals[box.dataset.id][0] = setInterval(() => {
            if (boxIntervals[box.dataset.id][1] === 6) {
                boxFunc(box);
            }
            box.style.backgroundColor = boxColors[boxIntervals[box.dataset.id][1]];
            boxIntervals[box.dataset.id][1]++;
        }, 1000);
        boxNum++;
    }
}, 1000);