import { useState } from "react";

function HomePage({ onStart }) {
    const [mode, setMode] = useState("human");

    return (
        <div style={{  marginTop: 30 }}>
            <h1 style={{ color: "purple" }}>Welcome to the Four In A Line Game</h1>

            {/* הוראות המשחק */}
            <div style={{ color: "gray", fontSize: 24, fontWeight: "bold", marginTop: 20 }}>
                Game Instructions:
            </div>
            <div style={{ color: "gray", fontSize: 20 }}>1. Two players take turns placing tokens</div>
            <div style={{ color: "gray", fontSize: 20 }}>2. Click a column to drop a token</div>
            <div style={{ color: "gray", fontSize: 20 }}>3. First player to connect four tokens wins</div>

            {/* תוספות שהמשחק עושה */}
            <div style={{ color: "gray", fontSize: 24, fontWeight: "bold", marginTop: 25 }}>
                Game Features:
            </div>
            <div style={{ color: "gray", fontSize: 20 }}>• Animated falling tokens</div>
            <div style={{ color: "gray", fontSize: 20 }}>• Play against another player or the computer</div>
            <div style={{ color: "gray", fontSize: 20 }}>• Reset game button</div>
            <div style={{ color: "gray", fontSize: 20 }}>• Winning sequence highlight</div>
            <div style={{ color: "gray", fontSize: 20 }}>• Hint button</div>
            <div style={{ color: "gray", fontSize: 20 }}>• Turn timer (10 seconds)</div>

            {/* בחירת מצב משחק */}
            <div style={{ fontSize: 22, marginTop: 30 }}>Choose game mode:</div>
            <label style={{ fontSize: 18 }}>
                <input
                    type="radio"
                    value="human"
                    checked={mode === "human"}
                    onChange={() => setMode("human")}
                />
                Two Players
            </label>
            <br />
            <label style={{ fontSize: 18 }}>
                <input
                    type="radio"
                    value="computer"
                    checked={mode === "computer"}
                    onChange={() => setMode("computer")}
                />
                Play vs Computer
            </label>
            <br />
            <button
                style={{
                    color: "red",
                    fontSize: 24,
                    fontWeight: "bold",
                    marginTop: 30,
                }}
                onClick={() => onStart(mode)}
            >
                START
            </button>
        </div>
    );
}

export default HomePage;
