type ringkasanProps = {
    total_vote: number,
}

function Ringkasan({ total_vote }: ringkasanProps) {

    return (
        <>
            <h2>Total Vote: {total_vote}</h2>
        </>
    )
}

export default Ringkasan