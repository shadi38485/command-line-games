const myChoice = "paper";

const choices = ["rock", "paper", "scissors"];
const randomIndex = Math.floor(Math.random() * choices.length);
const computerChoice = choices[randomIndex];

console.log("You chose:", myChoice);
console.log("Computer chose:", computerChoice);

if (myChoice === computerChoice) {
  console.log("It's a tie!");
} else if (
  (myChoice === "rock" && computerChoice === "scissors") ||
  (myChoice === "paper" && computerChoice === "rock") ||
  (myChoice === "scissors" && computerChoice === "paper")
) {
  console.log("You win!");
} else {
  console.log("Computer wins!");
}
