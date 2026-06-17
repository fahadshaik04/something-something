const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener(
"click",
() => {
document.body.classList.toggle("dark");
}
);

const flexBtn =
document.getElementById("flexBtn");

const flexContainer =
document.getElementById("flexContainer");

let current = 0;

const positions = [
"flex-start",
"center",
"flex-end",
"space-around",
"space-between"
];

flexBtn.addEventListener(
"click",
() => {

current++;

if(current >= positions.length){
current = 0;
}

flexContainer.style.justifyContent =
positions[current];

}
);