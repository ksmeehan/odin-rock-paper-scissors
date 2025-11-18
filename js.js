console.log("to play this game, write `playGame()` into the console.")


function getComputerChoice(){
    let c = Math.floor(Math.random()*3)

    if (c === 0) return "ROCK";
    if (c === 1) return "PAPER";
    if (c === 2) return "SCISSORS";
}

function getHumanChoice(){
    let c = prompt("rock, paper or scissors?");
    return c.toUpperCase();
}

humanScore = 0;
computerScore = 0;

function playRound() {
    let comChoice = getComputerChoice();
    let humChoice = getHumanChoice();

    console.log(`      your selection: ${humChoice}`);
    console.log(`computer's selection: ${comChoice}`);

    if(comChoice === beats(humChoice)){
        console.log(`${comChoice} beats ${humChoice}: computer wins!`);
        computerScore++;
    } else if (humChoice === beats(comChoice)){
        console.log(`${humChoice} beats ${comChoice}! you win!`);
        humanScore++;
    } else {
        console.log("it's a tie!")
    }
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
            playerSelection = "rock";
            break;
        case "paper":
            playerSelection = "paper"
            break;
        case "scissors":
            playerSelection = "scissors"
            break;
        default:
            console.log("no button was clicked");
    }
    console.log(playerSelection);

})

function playGame() {
    console.log("let the game begin!");

    playRound();
    
    console.log(
        `\nFinal scores: Computer: ${computerScore}
                 human: ${humanScore}`);

    if (computerScore === humanScore){
        console.log("You tied the game!")
        }
        else {
            console.log((computerScore > humanScore) ? "Computer won!" : "You won!");
        }
}

function beats(c){
    if(c === "ROCK") return "PAPER";
    if(c === "PAPER") return "SCISSORS";
    if(c === "SCISSORS") return "ROCK";
}