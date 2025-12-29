let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    //rock , paper, scissor
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);  // iska mtlb ye koi bhi random number 0 se lekr 1 ke bich generate kr skta he!!   Math.floor(Math.random() * 3) = is se values ke baad jo decimal hota he vo hat jata he
    return options[randIdx];
}

const drawGame = () => {
    msg.innerText = "The Game was draw 😆, Play Again!"
    msg.style.backgroundColor = "blue";
};


const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win!🥳 Your ${userChoice} beats ${compChoice}`;           // ye html ke element me changes krne ke liye use hota he
        msg.style.backgroundColor = "Green";    // ye element ke color changes ke liye use hota he 
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lost!😓 Your ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}
const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    //Generate computer choice -> modular way of programming  means chote chote tukde ban jayenge function ke jo reuseable ban jayenge 
    const compChoice = genCompChoice();
    console.log("comp choice = ", compChoice);

    if (userChoice === compChoice) {
        //draw game
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            //scissor, paper
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            // scissor, rock
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");     //Ye ek JavaScript method hai Iska kaam hota hai HTML element ka koi attribute ki value nikalna
        playGame(userChoice);
    });
});