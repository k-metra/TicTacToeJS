class board {
    constructor () {
        this.cells = [null, null, null, null, null, null, null, null, null];
    }

    calculateWinner() {
        /* 0 1 2
           3 4 5
           6 7 8 */
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];

        const result = lines
        .find(line => {
            const [a, b, c] = 
                [this.getCell(line[0]), 
                this.getCell(line[1]), 
                this.getCell(line[2])];
            
            return a !== null && a === b && b === c;
        })

        return result ? this.getCell(result[0]) : null;
    }
    

    getCell(cellNumber) {
        return this.cells[cellNumber];
    }

    setCell(cellNumber, character) {
        if (this.cells[cellNumber] !== null) {
            return false;
        }

        this.cells[cellNumber] = character;
        return true;
    }

    isFull() {
        return this.cells.every(cell => cell !== null);
    }

    render() {
        let matrix = [];
        for (let i = 0; i < this.cells.length; i++) {
            matrix.push(this.cells[i] ? this.cells[i] + " " : "  ");
            if ((i + 1) % 3 == 0) {
                matrix.push("\n");
            }
        }

        console.log(matrix.join(""));
    }
}

export default board;