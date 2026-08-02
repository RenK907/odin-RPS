// Rock Paper Scissors Game
// Plays a game of RPS with the computer

//// Computer Choice Logic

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

function playRound(player, computer) {
    // Takes player and computer choices. Returns who wins as string.
    
    // Print out the choices for testing
    //console.log(`Player choice: ${player}`)
    //console.log(`Computer choice: ${computer}`)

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


//// Set up HTML Variables and initial state of display

const display = document.querySelector("#display")
let currentScoreDisplay = document.createElement("p")

currentScoreDisplay.textContent = `Player: None Computer: None` //initial state of score, hard coded
display.appendChild(currentScoreDisplay)


//// Play a round

let computerScore = 0
let playerScore = 0


// add each button to a variable

let rockBtn = document.querySelector("#Rock")
let paperBtn = document.querySelector("#Paper")
let scissorsBtn = document.querySelector("#Scissors")





// add event listener to buttons that plays a round when one is clicked

rockBtn.addEventListener('click', () => {
    
    let roundResult = playRound("rock", getComputerChoice())


    if (roundResult === "player") {
        playerScore++
        console.log("player won!")
    } else if (roundResult === "computer")  {
        computerScore++
        console.log("computer won!")
    } else if (roundResult === "tie") {
        console.log("tie!")
    } else {
        console.log("There was an error somewhere!")
    }

    console.log(`Player Score: ${playerScore} Computer Score: ${computerScore}`)

    // update the display to show score

    currentScoreDisplay.textContent = `Player: ${playerScore} Computer: ${computerScore}`

    //display.appendChild(currentScoreDisplay)

})
paperBtn.addEventListener('click', () => {
    
    let roundResult = playRound("paper", getComputerChoice())


    if (roundResult === "player") {
        playerScore++
        console.log("player won!")
    } else if (roundResult === "computer")  {
        computerScore++
        console.log("computer won!")
    } else if (roundResult === "tie") {
        console.log("tie!")
    } else {
        console.log("There was an error somewhere!")
    }

    console.log(`Player Score: ${playerScore} Computer Score: ${computerScore}`)

    // update the display to show score

    currentScoreDisplay.textContent = `Player: ${playerScore} Computer: ${computerScore}`

    //display.appendChild(currentScoreDisplay)

})
scissorsBtn.addEventListener('click', () => {
    
    let roundResult = playRound("scissors", getComputerChoice())


    if (roundResult === "player") {
        playerScore++
        console.log("player won!")
    } else if (roundResult === "computer")  {
        computerScore++
        console.log("computer won!")
    } else if (roundResult === "tie") {
        console.log("tie!")
    } else {
        console.log("There was an error somewhere!")
    }

    console.log(`Player Score: ${playerScore} Computer Score: ${computerScore}`)

    // update the display to show score

    currentScoreDisplay.textContent = `Player: ${playerScore} Computer: ${computerScore}`

    //display.appendChild(currentScoreDisplay)

})


//// Display the results



// Display the winner once a player reaches 5 points







// console.log(`Final Score: Computer: ${computerScore} Player: ${playerScore}`)

// if (playerScore > computerScore) {
//     console.log("Player Won!")
// } else if (computerScore > playerScore) {
//     console.log("Computer Won!")
// } else {
//     console.log("Tied?")
// }
