import React from "react";
import Cell from "./Cell";

function Board({ board, onColumnClick, winningCells = [] }) {
    const isWinningCell = (r, c) =>
        winningCells.some(([wr, wc]) => wr === r && wc === c);

    return (
        <div className="board">
            {board.map((row, r) => (
                <div key={r} className="row">
                    {row.map((cell, c) => (
                        <Cell
                            key={c}
                            value={cell}
                            isWinning={isWinningCell(r, c)}
                            onClick={() => onColumnClick(c)}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}

export default Board;
