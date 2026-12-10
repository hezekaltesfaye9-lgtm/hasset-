document.addEventListener("DOMContentLoaded", function () {

    // GET HTML ELEMENTS
    const welcomeScreen = document.getElementById("welcome");
    const letterScreen = document.getElementById("letter");
    const finalScreen = document.getElementById("final");

    const openButton = document.getElementById("openButton");
    const continueButton = document.getElementById("continueButton");

    const loveMusic = document.getElementById("loveMusic");

    // CHANGE SCREENS
    function showScreen(screen) {
        if (!screen) {
            console.error("Screen not found!");
            return;
        }

        document.querySelectorAll(".screen").forEach(function (item) {
            item.classList.remove("active");
        });

        screen.classList.add("active");
    }

    // FLOATING HEARTS
    function createHearts() {
        const symbols = ["❤️", "💕", "💗", "💖", "💘"];

        for (let i = 0; i < 20; i++) {
            const heart = document.createElement("div");

            heart.innerHTML = symbols[
                Math.floor(Math.random() * symbols.length)
            ];

            heart.style.position = "fixed";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.bottom = "-40px";
            heart.style.fontSize = "25px";
            heart.style.zIndex = "100";
            heart.style.pointerEvents = "none";

            document.body.appendChild(heart);

            const animation = heart.animate(
                [
                    { transform: "translateY(0)", opacity: 1 },
                    { transform: "translateY(-110vh)", opacity: 0 }
                ],
                {
                    duration: 5000,
                    easing: "ease-out"
                }
            );

            animation.onfinish = function () {
                heart.remove();
            };
        }
    }

    // OPEN SURPRISE BUTTON
    if (openButton) {
        openButton.addEventListener("click", function () {

            showScreen(letterScreen);

            if (loveMusic) {
                loveMusic.volume = 0.45;

                loveMusic.play().catch(function (error) {
                    console.log("Music playback:", error);
                });
            }

            createHearts();
        });
    } else {
        console.error("Open button not found!");
    }

    // CONTINUE BUTTON
    if (continueButton) {
        continueButton.addEventListener("click", function () {

            showScreen(finalScreen);

            createHearts();
        });
    } else {
        console.error("Continue button not found!");
    }

    console.log("Hasset website ready ❤️");

});