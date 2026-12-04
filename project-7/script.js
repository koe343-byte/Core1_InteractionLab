var cloud1 = document.querySelector("#cloud1");
var cloud2 = document.querySelector("#cloud2");
var cloud3 = document.querySelector("#cloud3");
var cloud4 = document.querySelector("#cloud4");
var cloud5 = document.querySelector("#cloud5");
var cloud6 = document.querySelector("#cloud6");
var cloud7 = document.querySelector("#cloud7");

var sound1 = new Audio("sounds/do.mp3");
var sound2 = new Audio("sounds/re.mp3");
var sound3 = new Audio("sounds/mi.mp3");
var sound4 = new Audio("sounds/fa.mp3");
var sound5 = new Audio("sounds/sol.mp3");
var sound6 = new Audio("sounds/la.mp3");
var sound7 = new Audio("sounds/si.mp3");

function playSound(sound) {
    sound.currentTime = 0;
    sound.play();
}

cloud1.addEventListener("mouseenter", function() {
    playSound(sound1);
});
cloud2.addEventListener("mouseenter", function() {
    playSound(sound2);
});
cloud3.addEventListener("mouseenter", function() {
    playSound(sound3);
});
cloud4.addEventListener("mouseenter", function() {
    playSound(sound4);
});
cloud5.addEventListener("mouseenter", function() {
    playSound(sound5);
});
cloud6.addEventListener("mouseenter", function() {
    playSound(sound6);
});
cloud7.addEventListener("mouseenter", function() {
    playSound(sound7);
});

cloud1.addEventListener("click", function() {
    playSound(sound1);
});
cloud2.addEventListener("click", function() {
    playSound(sound2);
});
cloud3.addEventListener("click", function() {
    playSound(sound3);
});
cloud4.addEventListener("click", function() {
    playSound(sound4);
});
cloud5.addEventListener("click", function() {
    playSound(sound5);
});
cloud6.addEventListener("click", function() {
    playSound(sound6);
});
cloud7.addEventListener("click", function() {
    playSound(sound7);
});

document.addEventListener("keydown", function(event) {
    if (event.key == "a") {
        playSound(sound1);
    }
    if (event.key == "s") {
        playSound(sound2);
    }
    if (event.key == "d") {
        playSound(sound3);
    }
    if (event.key == "f") {
        playSound(sound4);
    }
    if (event.key == "g") {
        playSound(sound5);
    }
    if (event.key == "h") {
        playSound(sound6);
    }
    if (event.key == "j") {
        playSound(sound7);
    }
});