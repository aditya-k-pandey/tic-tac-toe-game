import { useState } from "react";
import Boxes from "./Boxes";
import styles from "./TicTacToe.module.css"


const winner = (square) => {

    let list = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ]

    for (let i = 0; i < list.length; i++) {
        const [a, b, c] = list[i]
        if (square[a] && square[a] === square[b] && square[a] === square[c]) {
            return square[a];
        }
    }
    return null;
}

const TicTacToe = () => {

    const [xIsNext, setXIsNext] = useState(true);
    const [square, setSquare] = useState(Array(9).fill(null))

    const handleClick = (i) => {
        const arrayCopy = square.slice();

        if (arrayCopy[i] || winner(square)) {
            return;
        }

        if (xIsNext) {
            arrayCopy[i] = "X";
        } else {
            arrayCopy[i] = "O";
        }
        setSquare(arrayCopy);
        setXIsNext(!xIsNext);
    }

    const handleReset = () => {
        setSquare(Array(9).fill(null));
        setXIsNext(true);
    }

    const calculateWinner = winner(square);
    let status;

    if (calculateWinner) {
        status = `Winner is: ${calculateWinner}`
    } else {
        status = 'Next Player is: ' + (xIsNext ? 'X' : 'O');
    }

    return (
        <div className="container text-center">

            {calculateWinner ? <h1 className="title text-[#fafeff] font-bold text-4xl mt-5">{status}</h1>: <h1 className="title text-[#fafeff] font-bold text-4xl mt-5">Tic Tac Toe Game In <span className="text-[#26ffcb]">React</span></h1>}

            <div className="board mt-10">
                <div className={styles.boardRow}>
                    <Boxes value={square[0]} squareClick={() => handleClick(0)} />
                    <Boxes value={square[1]} squareClick={() => handleClick(1)} />
                    <Boxes value={square[2]} squareClick={() => handleClick(2)} />
                </div>

                <div className={styles.boardRow}>
                    <Boxes value={square[3]} squareClick={() => handleClick(3)} />
                    <Boxes value={square[4]} squareClick={() => handleClick(4)} />
                    <Boxes value={square[5]} squareClick={() => handleClick(5)} />
                </div>

                <div className={styles.boardRow}>
                    <Boxes value={square[6]} squareClick={() => handleClick(6)} />
                    <Boxes value={square[7]} squareClick={() => handleClick(7)} />
                    <Boxes value={square[8]} squareClick={() => handleClick(8)} />
                </div>
            </div>

            <button className="bg-[#243543] hover:bg-[#223541] text-[#62dec5] py-3 px-15 rounded-full cursor-pointer text-[26px] mt-[25px] mb-[50px]" onClick={handleReset}>
                Reset
            </button>
        </div>
    )
}

export default TicTacToe;