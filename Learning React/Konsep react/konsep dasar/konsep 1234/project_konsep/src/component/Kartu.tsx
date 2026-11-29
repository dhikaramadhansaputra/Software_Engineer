import { useState } from "react"

type KartuProps = {
    nama_barang: string,
    harga_barang: number,
    stok_barang: number,
}

function Kartu({nama_barang, harga_barang, stok_barang}: KartuProps) {

    const [jumlah_beli, aturjumlahbeli] = useState(0)
    const sisa_stok = stok_barang - jumlah_beli

    function beliBarang() {
        aturjumlahbeli(jumlah_beli + 1)
    }
    function resetBarang() {
        aturjumlahbeli(0)
    }

    return (
        <div>
            <h2>Nama Barang: {nama_barang}</h2>
            <h3>Harga Barang: {harga_barang}</h3>
            <h4>Stok Barang: {sisa_stok}</h4>
            <h4>terbeli: {jumlah_beli}</h4>
            <button onClick={beliBarang}>beli</button>
            <button onClick={resetBarang}>reset</button>
        </div>
    )
}

export default Kartu