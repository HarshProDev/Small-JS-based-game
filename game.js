let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const user = document.querySelector('#user');
const computer = document.querySelector('#computer');
const result = document.querySelector('#msg');
const result1 = document.querySelector('#msg1');
const container = document.querySelector('.msg-container');
const resetBtn = document.querySelector('#reset');

const genComputerChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randomNum = Math.floor(Math.random() * 3);
    return options[randomNum];
}

const playGame = (userChoice) => {

    //comp choice
    const compChoice = genComputerChoice();

    // console.log("Game is being played and comp choice is", compChoice);

    if (userChoice === compChoice) {
        // console.log("It's a tie!");
        result.innerText = "It's a tie! 🙅🏻‍♂️";
        result.style.backgroundColor = "#6fc8eb";
        result1.style.display = "none";
        // container.style.backgroundColor = "#6fc8eb";
    } else if ((userChoice === "rock" && compChoice === "scissor") || (userChoice === "paper" && compChoice === "rock") || (userChoice === "scissor" && compChoice === "paper")) {
        userScore++;
        user.innerText = userScore;
        result.innerText = "You wins 🥳❤️‍🔥🎉 ";
        result1.innerText = "Computer lose 😔👎🏻";
        result1.style.display = "block";
        result.style.backgroundColor = "green";
        result1.style.backgroundColor = "red";
        // container.style.backgroundColor = "green";
        return userScore();
    } else {
        computerScore++;
        computer.innerText = computerScore;
        result.innerText = "Computer wins 🥳❤️‍🔥🎉";
        result1.innerText = "You lose 😔👎🏻 ";
        result1.style.display = "block";
        result.style.backgroundColor = "green";
        result1.style.backgroundColor = "red";
        // container.style.backgroundColor = "#d73434";
        return computerScore();
    }

    // console.log("User Score is", userScore);
    // console.log("Computer Score is", computerScore);
}

choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

resetBtn.addEventListener("click", () => {
    userScore = 0;
    computerScore = 0;
    user.innerText = userScore;
    computer.innerText = computerScore;
    result.innerText = "Play your move";
    result1.style.display = "none";
    result.style.backgroundColor = "#6fc8eb";
    // container.style.backgroundColor = "#6fc8eb"; 
})
