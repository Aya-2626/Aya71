function ResetButton({ onReset }) {
    return (
        <button
            onClick={onReset}
            style={{
                marginTop: 20,
                padding: "10px 20px",
                fontSize: 18,
                fontWeight: "bold",
            }}
        >
            Reset Game
        </button>
    );
}

export default ResetButton;
