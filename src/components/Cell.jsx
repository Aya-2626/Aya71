import React from "react";

function Cell({ value, onClick, isWinning }) {
    return (
        <div className={`cell ${isWinning ? "winning-cell" : ""}`} onClick={onClick}>
            {value && <div className={`disc ${value}`} />}
        </div>
    );
}

export default Cell;
