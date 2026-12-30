const text = ["RUST", "HTML", "REACT", "web dev", "ABCD"];
let canvas;
let ctx;
let startTime = null;
let height = 1000;
const spacing = 340;
// util
const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

const animate = (timestamp = 0) => {
    console.log("Running animate!")
    if (!startTime) startTime = timestamp;
    const progress = timestamp - startTime;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "120px serif";
    text.forEach((text, idx) => {
        let y = clamp((idx + 1) * progress, 0, height)

        ctx.fillText(text, idx * spacing, y, 300)
    });

    requestAnimationFrame(animate);
};

document.addEventListener('DOMContentLoaded', () => {
    height = window.innerHeight - 300;
    canvas?.setAttribute('width', `${window.innerWidth}px`);
    canvas?.setAttribute('height', `${height}px`);
    canvas = document.getElementById("falling-text");
    ctx = canvas.getContext("2d");
    text.forEach((text, idx) => {
        ctx.fillText(text, (idx + 1) * spacing, (idx + 1) * 100);
    });

    requestAnimationFrame(animate);



})
window.addEventListener('resize', () => {
    height = window.innerHeight;
    canvas?.setAttribute('width', `${window.innerWidth}px`);
    canvas?.setAttribute('height', `${window.innerHeight}px`);
})



// end util

