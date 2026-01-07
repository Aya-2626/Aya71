import React, { useState, useEffect } from "react";
import Board from "./components/Board";
import StatusBar from "./components/StatusBar";
import ResetButton from "./components/ResetButton";
import { checkWinner } from "./utils/checkWinner";
import './SecondPage.css';

const ROWS = 6;
const COLS = 7;

function SecondPage({ vsComputer }) {
    const [board, setBoard] = useState(
        Array.from({ length: ROWS }, () => Array(COLS).fill(null))
    );
    const [currentPlayer, setCurrentPlayer] = useState("red");
    const [winner, setWinner] = useState(null);
    const [winningCells, setWinningCells] = useState([]);
    const [timeLeft, setTimeLeft] = useState(10);
    const [hintMessage, setHintMessage] = useState("");
    //const [timeoutMessage, setTimeoutMessage] = useState("");


    function handleColumnClick(col) {
        if (winner) return;
        if (timeLeft <= 0) return;   // ⬅️ זה היה חסר
        if (vsComputer && currentPlayer === "yellow") return;

        makeMove(col, currentPlayer);
    }


    function makeMove(col, player) {
        const newBoard = board.map(r => [...r]);

        for (let r = ROWS - 1; r >= 0; r--) {
            if (!newBoard[r][col]) {
                newBoard[r][col] = player;
                break;
            }
        }

        const result = checkWinner(newBoard);
        setBoard(newBoard);

        if (result) {
            setWinner(result.player);
            setWinningCells(result.cells);
        } else {
            setCurrentPlayer(player === "red" ? "yellow" : "red");
            setTimeLeft(10); // ⬅️ קריטי
        }
    }


    // Timer
    useEffect(() => {
        if (winner) return;

        const interval = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [winner]);
    useEffect(() => {
        if (timeLeft > 0) return;
        if (winner) return;

        setCurrentPlayer(p => (p === "red" ? "yellow" : "red"));
        setTimeLeft(10);
    }, [timeLeft, winner]);







    // Computer move
    useEffect(() => {
        if (!vsComputer) return;
        if (currentPlayer !== "yellow") return;
        if (winner) return;

        const timeout = setTimeout(() => {
            const available = [];
            for (let c = 0; c < COLS; c++) {
                if (!board[0][c]) available.push(c);
            }
            if (available.length === 0) return;

            const randomCol =
                available[Math.floor(Math.random() * available.length)];
            makeMove(randomCol, "yellow");
        }, 1000);

        return () => clearTimeout(timeout);
    }, [currentPlayer, board, winner, vsComputer]);

    function resetGame() {
        setBoard(Array.from({ length: ROWS }, () => Array(COLS).fill(null)));
        setCurrentPlayer("red");
        setWinner(null);
        setWinningCells([]);
        setTimeLeft(10);
    }
    function hasWinningMove(player) {
        for (let c = 0; c < COLS; c++) {
            if (board[0][c]) continue;

            const tempBoard = board.map(r => [...r]);
            for (let r = ROWS - 1; r >= 0; r--) {
                if (!tempBoard[r][c]) {
                    tempBoard[r][c] = player;
                    break;
                }
            }

            if (checkWinner(tempBoard)) {
                return true;
            }
        }
        return false;
    }

    return (
        <div className="game-container">
            <StatusBar currentPlayer={currentPlayer} winner={winner} timeLeft={timeLeft} />

            <Board board={board} onColumnClick={handleColumnClick} winningCells={winningCells} />
            <ResetButton onReset={resetGame} />

            <button
                onClick={() => {
                    const canWin = hasWinningMove(currentPlayer);
                    setHintMessage(
                        canWin
                            ? "You have a winning move!"
                            : "No winning move this turn"
                    );
                }}
            >
                Hint
            </button>

            {hintMessage && <p>{hintMessage}</p>}

        </div>

    );
}

export default SecondPage;
