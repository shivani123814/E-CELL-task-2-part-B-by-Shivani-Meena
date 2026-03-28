// generate random number between 1 and 100
let randomNumber = Math.floor(Math.random() * 100) + 1;

// attempts counter
let attempts = 0;

// function to check guess
function checkGuess(){

    // get user input
    let userGuess = document.getElementById("guessInput").value;

    let message = document.getElementById("message");
    let attemptsText = document.getElementById("attempts");

    // validation
    if(userGuess === ""){
        message.innerHTML = "⚠️ Enter a number";
        return;
    }

    // increase attempts
    attempts++;

    // check guess
    if(userGuess > randomNumber){

        message.innerHTML = "📈 Too High! Try again";

    }
    else if(userGuess < randomNumber){

        message.innerHTML = "📉 Too Low! Try again";

    }
    else{

        message.innerHTML = "🎉 Correct Guess!";
    }

    // show attempts
    attemptsText.innerHTML = 
    "Attempts : " + attempts;

}


// restart game
function restartGame(){

    // new random number
    randomNumber = Math.floor(Math.random() * 100) + 1;

    // reset attempts
    attempts = 0;

    // clear input
    document.getElementById("guessInput").value = "";

    // clear text
    document.getElementById("message").innerHTML = "";
    document.getElementById("attempts").innerHTML = "";

}