import { useState } from "react";
import HomePage from "./HomePage";
import SecondPage from "./SecondPage";

function App() {
    const [showGame, setShowGame] = useState(false);
    const [vsComputer, setVsComputer] = useState(false);

    function startGame(mode) {
        setVsComputer(mode === "computer");
        setShowGame(true);
    }

    return showGame ? (
        <SecondPage vsComputer={vsComputer} />
    ) : (
        <HomePage onStart={startGame} />
    );
}

export default App;
//te