

const userScore = document.querySelector('#userScore');
const computerScore = document.querySelector('#computerScore');
const userChoiceText = document.querySelector('.user-choice');
const computerChoiceText = document.querySelector('.computer-choice');



let userNumber = 0;
let computerNumber = 0;

const playHuman = (humanChoice) => {
    playGame(humanChoice, playMachine());
}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.floor(Math.random() * 3);

    return choices[randomNumber];
}

const playGame = (human, machine) => {

    const translate = {
        'rock': 'Pedra 🗿',
        'paper': 'Papel 📄',
        'scissors': 'Tesoura ✂️'
    };

    userChoiceText.innerHTML = `Humano escolheu: ${translate[human]}`;
    computerChoiceText.innerHTML = `Computador escolheu: ${translate[machine]}`;

    if (human === machine) {
        document.querySelector('.result').innerHTML = 'Empate!';
    } else if (
        human === 'paper' && machine === 'rock' ||
        human === 'rock' && machine === 'scissors' ||
        human === 'scissors' && machine === 'paper'
    ) {
        userNumber++;
        userScore.innerHTML = userNumber;
        document.querySelector('.result').innerHTML = 'Você ganhou!';
    } else {
        computerNumber++;
        computerScore.innerHTML = computerNumber;
        document.querySelector('.result').innerHTML = 'Você perdeu';
    }
}