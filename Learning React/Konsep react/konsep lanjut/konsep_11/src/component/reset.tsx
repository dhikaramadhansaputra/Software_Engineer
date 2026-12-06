type resetProps = {
    onreset: () => void
}

function Reset({ onreset }: resetProps) {

    return (
        <button onClick={onreset}>Reset</button>
    )
}

export default Reset