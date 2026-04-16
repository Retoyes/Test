function checkTest() {
    let score = 0;

    if (document.querySelector('input[name="q1"]:checked')?.value == "a") score++;
    if (document.querySelector('input[name="q2"]:checked')?.value == "b") score++;
    if (document.querySelector('input[name="q3"]:checked')?.value == "c") score++;
    if (document.querySelector('input[name="q4"]:checked')?.value == "a") score++;
    if (document.querySelector('input[name="q5"]:checked')?.value == "b") score++;
    if (document.querySelector('input[name="q6"]:checked')?.value == "c") score++;

    document.getElementById("result").innerHTML = "Ваш результат: " + score + " / 6";
}