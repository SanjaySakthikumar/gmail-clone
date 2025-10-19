var password = document.getElementById("password")
var button = document.getElementById("button")
var container = document.getElementById("container")
var email = document.getElementById("email")
var attempts = document.getElementById("attempts")
var guess = 3

var randomnumber = Math.floor(Math.random() * 6) + 100000


button.addEventListener("click", function () {

    if (!email.value) {
        alert("Please enter your email...")
        
    }

    if (!password.value) {
        alert("Please enter your password...")
        
    }

    passvalue = password.value
    if(Number(passvalue)<100000){
        alert("Password is too small")
    }
    if (passvalue == randomnumber) {

        setTimeout(function () {
            window.location.href = "login.html"
        }, 1000)
    }

    else {
        container.textContent = "Password is incorrect"
        guess = guess - 1
        if (guess == 0) {
            alert("Timeout please try again later :(")
            button.disabled = true
        }
        attempts.textContent = "Available guesses " + guess
    }



})