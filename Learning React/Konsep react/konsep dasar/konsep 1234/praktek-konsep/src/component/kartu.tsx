type Kartu = {
    judul: string,
    isi: string
}

function Kartu({judul, isi} : Kartu) {
    return (
        <div className="kotak-kartu">
            <h2>{judul}</h2>
            <p>{isi}</p>
        </div>
    )
}

export default Kartu