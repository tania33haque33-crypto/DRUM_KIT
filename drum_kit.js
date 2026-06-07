const drumButtons = document.querySelectorAll(".drum");

let audioContext;

function getAudioContext() {

    if (!audioContext) {
        audioContext =
            new (window.AudioContext || window.webkitAudioContext)();
    }

    return audioContext;
}

function playSound(key) {

    const ctx = getAudioContext();

    const oscillator = ctx.createOscillator();

    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    let frequency;

    switch(key){

        case "w":
            frequency = 220;
            break;

        case "a":
            frequency = 280;
            break;

        case "s":
            frequency = 340;
            break;

        case "d":
            frequency = 420;
            break;

        case "j":
            frequency = 520;
            break;

        default:
            return;
    }

    oscillator.type = "triangle";

    oscillator.frequency.setValueAtTime(
        frequency,
        ctx.currentTime
    );

    gainNode.gain.setValueAtTime(
        0.3,
        ctx.currentTime
    );

    gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        ctx.currentTime + 0.25
    );

    oscillator.start();

    oscillator.stop(
        ctx.currentTime + 0.25
    );
}

function buttonAnimation(key){

    const activeButton =
        document.querySelector(
            `[data-key="${key}"]`
        );

    if(!activeButton) return;

    activeButton.classList.add("pressed");

    setTimeout(() => {

        activeButton.classList.remove("pressed");

    },120);
}

drumButtons.forEach((button)=>{

    button.addEventListener("click",function(){

        const key = this.dataset.key;

        playSound(key);

        buttonAnimation(key);

    });

});

document.addEventListener("keydown",function(event){

    const key =
        event.key.toLowerCase();

    playSound(key);

    buttonAnimation(key);

});