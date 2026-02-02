// const max = prompt("enter the max number");

const random = Math.floor(Math.random() * 100) + 1;

let guess = prompt(`guess the number between 1-100 in 10 chances`);
let chances = 10;
while (true) {
  if (guess == "quit") {
    console.log("user quit");
    break;
  }
  while (chances > 0) {
    if (guess == random) {
      alert("you are right! congrats!! random number was", random);
      break;
    } else if (guess < random) {
      guess = prompt(`hint: your guess was to small. please try again ${chances}`);
    } else {
      guess = prompt(`hint: your guess was to large. please try again${chances}`);
    }
    chances--;
  }
  if(chances ==0){
  prompt(` you are out ! correct answer is ${random}`);
  }
}
