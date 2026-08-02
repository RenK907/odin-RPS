// Rock Paper Scissors Game
// Plays a game of RPS with the computer


//// Get Player choice

function getHumanChoice() {
    return prompt("Rock, Paper, or Scissors?")
}

//// Get computer choice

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

//// Round playing Logic

let computerScore = 0
let playerScore = 0

function playRound(player, computer) {
    // Takes player and computer choices. Returns who wins as string.
    
    // Print out the choices for testing
    console.log(`Player choice: ${player}`)
    console.log(`Computer choice: ${computer}`)

    //Compare player choice to computer choice and declares a winner.
    switch (player.toLowerCase()) { //convert player choice to lower case for comparison
        case "rock":
            if (computer === "paper") {
                return "computer"
                break
            } else if (computer === "scissors") {
                return "player"
                break
            } else {
                return "tie"
                break
            }
        case "paper":
            if (computer === "paper") {
                return "tie"
                break
            } else if (computer === "scissors") {
                return "computer"
                break
            } else {
                return "player"
                break
            }
        case "scissors":
            if (computer === "paper") {
                return "player"
                break
            } else if (computer === "scissors") {
                return "tie"
                break
            } else {
                return "computer"
                break
            }
        default:
            return "error"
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


//// Display the results

const display = document.querySelector("#display")

// Display current score

let currentScoreDisplay = document.createElement("p")
currentScoreDisplay.textContent = `Player: ${playerScore} Computer: ${computerScore}`

display.appendChild(currentScoreDisplay)


// Display the winner once a player reaches 5 points







// console.log(`Final Score: Computer: ${computerScore} Player: ${playerScore}`)

// if (playerScore > computerScore) {
//     console.log("Player Won!")
// } else if (computerScore > playerScore) {
//     console.log("Computer Won!")
// } else {
//     console.log("Tied?")
// }
