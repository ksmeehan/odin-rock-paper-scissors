console.log("to play this game, write `playGame()` into the console.")


function getComputerChoice(){
    let c = Math.floor(Math.random()*3)

    if (c === 0) return "ROCK";
    if (c === 1) return "PAPER";
    if (c === 2) return "SCISSORS";
}

humanScore = 0;
computerScore = 0;


function playRound(humChoice) {
    if(humanScore >= 5 || computerScore >= 5) return false; // game is over

    let comChoice = getComputerChoice();

    document.querySelector("#humChoice").textContent = humChoice;
    document.querySelector("#comChoice").textContent = comChoice;

    winnerMsgBox = document.querySelector("#roundWinnerMsg");
    humanWinsBox = document.querySelector("#humanWins");
    computerWinsBox = document.querySelector("#computerWins");

    if(comChoice === beats(humChoice)){
        winnerMsgBox.textContent = `${comChoice} beats ${humChoice}: computer wins!`;
        computerScore++;
    } else if (humChoice === beats(comChoice)){
        winnerMsgBox.textContent = `${humChoice} beats ${comChoice}! you win!`
        humanScore++;
    } else {
        winnerMsgBox.textContent = `Everyone picked ${comChoice}! It's a TIE!`
    }

    computerWinsBox.textContent = computerScore;
    humanWinsBox.textContent = humanScore;

    if(computerScore === 5 || humanScore === 5){
        
        if(computerScore >= 5){
            document.querySelector("#heroMsg").textContent = "GAME OVER!";
            document.querySelector("#winMsg").textContent = `Computer Wins 5 - ${humanScore}`;
        } else {
            document.querySelector("#heroMsg").textContent = "YOU WON!";
            document.querySelector("#winMsg").textContent = `You Win 5 - ${computerScore}`;
        }
    }

    return true;

}

function roundMessage(round){
    if(round===1) return "\nFirst Round";
    if(round===2) return "\nSecond Round";
    if(round===3) return "\nThird Round";
    if(round===4) return "\nPenultimate Round";
    if(round===5) return "\nFinal Round";

}

document.querySelector("#choiceBtns").addEventListener("click", (event)=>{
    let playerSelection = null;

    switch(event.target.id){
        case "rock":
            playerSelection = "ROCK";
            break;
        case "paper":
            playerSelection = "PAPER"
            break;
        case "scissors":
            playerSelection = "SCISSORS"
            break;
        default:
            console.log("no button was clicked");
    }
    console.log(playerSelection);
    playRound(playerSelection);

})

// function playGame() {
//     console.log("let the game begin!");

//     playRound();
    
//     console.log(
//         `\nFinal scores: Computer: ${computerScore}
//                  human: ${humanScore}`);

//     if (computerScore === humanScore){
//         console.log("You tied the game!")
//         }
//         else {
//             console.log((computerScore > humanScore) ? "Computer won!" : "You won!");
//         }
// }

function beats(c){
    if(c === "ROCK") return "PAPER";
    if(c === "PAPER") return "SCISSORS";
    if(c === "SCISSORS") return "ROCK";
}