
let num = Math.floor(Math.random() * 100) + 1;

function check() {
    let guess = Number(document.getElementById("guess").value);

    if (guess == num)
        document.getElementById("result").innerHTML = "Correct!";
    else if (guess > num)
        document.getElementById("result").innerHTML = "Too High!";
    else
        document.getElementById("result").innerHTML = "Too Low!";
}
