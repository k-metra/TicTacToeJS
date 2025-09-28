import board from './matrix.js';
import readlineSync from 'readline-sync';

function main() {
    const gameBoard = new board();
    console.log("Current board: ")

    let currentPlayer = 'X';

    while (!gameBoard.isFull() && gameBoard.calculateWinner() == null) {
        gameBoard.render();
        let move = readlineSync.question(`Player ${currentPlayer}, what's your next move? (1-9): `)

        if (move < 1 || move > 9 || parseInt(move) === "NaN") {
            console.log("Invalid input. Please pick between 1-9.");
            continue;
        }

        const successful = gameBoard.setCell(parseInt(move) - 1, currentPlayer);

        if (!successful) {
            console.log("Oops! That spot is taken! Please try again!");
            continue;
        }

        currentPlayer = (currentPlayer === 'X') ? 'O' : 'X';
    }

    if (gameBoard.calculateWinner() !== null) {
        const winner = gameBoard.calculateWinner();
        console.log(`Player \x1b[1m${winner}\x1b[0m wins!`);
    } else {
        console.log("It's a draw!");
    }

    gameBoard.render();
}

main();