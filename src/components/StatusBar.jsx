function StatusBar({ currentPlayer, winner, timeLeft }) {
    if (winner)
        return <h2 style={{ color: winner }}>{winner} wins! 🎉</h2>;

    return (
        <h2>
            Current Player: <span style={{ color: currentPlayer }}>{currentPlayer}</span>
            {timeLeft !== undefined && <> | Time Left: {timeLeft}s</>}
        </h2>
    );
}

export default StatusBar;
