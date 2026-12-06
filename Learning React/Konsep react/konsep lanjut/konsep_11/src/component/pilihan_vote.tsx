type Pilihan_VoteProps = {
    nama: string,
    nomor_urut: number,
    suara: number,
    onvote: () => void
}

function Pilihan_vote({ nama, nomor_urut, suara, onvote }: Pilihan_VoteProps) {

    return (
        <>
            <p>Nomor Urut: {nomor_urut} - {nama} - Suara: {suara}</p>
            <button onClick={onvote}>Vote</button>
        </>
    )

}

export default Pilihan_vote