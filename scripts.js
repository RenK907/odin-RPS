// Rock Paper Scissors Game
// Plays a game of RPS with the computer


// Get Player choice



function getHumanChoice() {
    return prompt("Rock, Paper, or Scissors?")
}


// Get computer choice

function getComputerChoice() {
    let randomNum = Math.random()

    if (randomNum < 0.33) {
        return "rock"
    } else if (randomNum > 0.33 && randomNum < 0.66) {
        return "paper"
    } else {
        return "scissors"
    }
}

// Play round

let computerScore = 0
let playerScore = 0
let roundCounter = 0 //tracks the number of rounds

function playRound(player, computer) {
    // Takes player and computer choices.
    // Compares player to computer and determines a winnder for each outcome.

    roundCounter++ // increase the counter

    // Print out the choices
    console.log(`Player choice: ${player}`)
    console.log(`Computer choice: ${computer}`)

    //Compare player choice to computer choice and add to respective scores.
    switch (player.toLowerCase()) { //convert player choice to lower case for comparison
        case "rock":
            if (computer === "paper") {
                console.log("Computer wins!")
                computerScore++
                break
            } else if (computer === "scissors") {
                console.log("Player Wins!")
                playerScore++
                break
            } else {
                console.log("Tie!")
                break
            }
        case "paper":
            if (computer === "paper") {
                console.log("Tie!")
                break
            } else if (computer === "scissors") {
                console.log("Computer Wins!")
                computerScore++
                break
            } else {
                console.log("Player Wins!")
                playerScore++
                break
            }
        case "scissors":
            if (computer === "paper") {
                console.log("Player wins!")
                playerScore++
                break
            } else if (computer === "scissors") {
                console.log("Tie!")
                break
            } else {
                console.log("Computer wins!")
                computerScore++
                break
            }
        default:
            console.log("Error! how did we get here?")
    }

}

//// Play a round


// add each button to a variable

let rockBtn = document.querySelector("#Rock")
let paperBtn = document.querySelector("#Paper")
let scissorsBtn = document.querySelector("#Scissors")

// add event listener to buttons that plays a round when one is clicked

rockBtn.addEventListener('click', () => playRound("rock", getComputerChoice()))
paperBtn.addEventListener('click', () => playRound("paper", getComputerChoice()))
scissorsBtn.addEventListener('click', () => playRound("scissors", getComputerChoice()))


//// Display the results.

// console.log(`Final Score: Computer: ${computerScore} Player: ${playerScore}`)

// if (playerScore > computerScore) {
//     console.log("Player Won!")
// } else if (computerScore > playerScore) {
//     console.log("Computer Won!")
// } else {
//     console.log("Tied?")
// }

console.log("test")