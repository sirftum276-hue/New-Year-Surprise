
function showWish() {

    let name = document.getElementById("friendName").value.trim();
    let relation = document.getElementById("relation").value;

    if (name === "") {
        alert("Please enter your beautiful name first! 💗");
        return;
    }

    document.getElementById("personalTitle").innerText =
        "Dear " + name + ", My " + relation + " 💕";

    document.getElementById("resultBox").style.display = "block";

    document.getElementById("giftMessage").style.display = "none";

    document.getElementById("resultBox").scrollIntoView({
        behavior: "smooth"
    });

    createFireworks();
}

function openGift() {

    let message = document.getElementById("giftMessage");

    if (message.style.display === "block") {
        message.style.display = "none";
    } else {
        message.style.display = "block";
        createFireworks();
    }
}

function shareWish() {

    const websiteLink = window.location.href;

    navigator.clipboard.writeText(websiteLink)
    .then(() => {
        alert("Website link copied! 💗");
    })
    .catch(() => {
        prompt("Copy your website link:", websiteLink);
    });

}


function createHeart() {

    let heart = document.createElement("div");

    heart.className = "heart";

    let hearts = ["💗", "💕", "💖", "✨", "🌸"];

    heart.innerText = hearts[
        Math.floor(Math.random() * hearts.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

function createFireworks() {

    for (let i = 0; i < 35; i++) {

        let sparkle = document.createElement("div");

        sparkle.className = "sparkle";
        sparkle.innerText = ["✨", "⭐", "💖", "🎆"][
            Math.floor(Math.random() * 4)
        ];

        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.top = Math.random() * 80 + "vh";

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }
}

setInterval(createHeart, 500);

setInterval(createFireworks, 3000);
