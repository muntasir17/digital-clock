let scrollRevealOption = {
    distance: "15px",
    duration: 500,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 500,
});
let hourNUm = document.querySelector(".hourNum")
let minueNUm = document.querySelector(".minueNUm");
let secondNUm = document.querySelector(".secondNUm");
setInterval(timing,1000);
function timing(){
let time = new Date()
let hr = time.getHours() % 12;
hourNUm.innerHTML = hr;
let min = time.getMinutes();
minueNUm.innerHTML = min;
let sec = time.getSeconds();
secondNUm.innerHTML = sec;
}
timing();





