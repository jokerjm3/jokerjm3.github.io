let canvas=document.getElementById("canvas");
let context=canvas.getContext("2d");

let height=window.innerHeight;
let width=window.innerWidth;
canvas.width=width;
canvas.height=height;
canvas.style.background="#32ad9d";
context.fillStyle="#2d17ad";

context.fillRect((width / 2) - 50, (height / 2) - 50, 100, 100);
