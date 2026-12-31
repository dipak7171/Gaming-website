
var symbols = ["A", "B", "C", "D"];
var cards = [];
var first = -1, second = -1;
var moves = 0, pairs = 4;
var locked = true;
var timer;

function startGame() {
    clearTimeout(timer);

    first = second = -1;
    moves = 0;
    pairs = 4;
    locked = true;

    document.getElementById("moves").innerText = 0;
    document.getElementById("pairs").innerText = 4;
    document.getElementById("status").innerText = "Memorize the cards!";

    cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);

    var board = document.getElementById("board");
    board.innerHTML = "";

    cards.forEach((symbol, i) => {
        var card = document.createElement("button");
        card.className = "card flipped";
        card.innerText = symbol;
        card.onclick = () => flipCard(i);
        board.appendChild(card);
    });

    timer = setTimeout(() => {
        document.querySelectorAll(".card").forEach(card => {
            card.classList.remove("flipped");
            card.innerText = "?";
        });

        document.getElementById("status").innerText = "Find matching pairs!";
        locked = false;
    }, 3000);
}

function flipCard(index) {
    var buttons = document.querySelectorAll(".card");

    if (locked || buttons[index].classList.contains("matched")) return;
    if (index === first) return;

    buttons[index].classList.add("flipped");
    buttons[index].innerText = cards[index];

    if (first === -1) {
        first = index;
        return;
    }

    second = index;
    moves++;
    locked = true;

    document.getElementById("moves").innerText = moves;

    if (cards[first] === cards[second]) {
        setTimeout(() => {
            buttons[first].classList.add("matched");
            buttons[second].classList.add("matched");

            pairs--;
            document.getElementById("pairs").innerText = pairs;

            first = second = -1;
            locked = false;

            if (pairs === 0) {
                document.getElementById("status").innerText =
                    "You won in " + moves + " moves!";
            }
        }, 400);

    } else {
        setTimeout(() => {
            buttons[first].classList.remove("flipped");
            buttons[second].classList.remove("flipped");

            buttons[first].innerText = "?";
            buttons[second].innerText = "?";

            first = second = -1;
            locked = false;
        }, 700);
    }
}

startGame();
