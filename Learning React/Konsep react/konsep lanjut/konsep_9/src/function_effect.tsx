import {useEffect, useState} from "react";

function LatihanEffect() {
    const [angka, setAngka] = useState(0)

    function tambah() {
        setAngka(angka + 1)
    }

    useEffect(() => {
        document.title = `Angka: ${angka}`
    }, [angka])

    return (
        <div>
            <p>Angka: {angka}</p>
            <button onClick={tambah}>Tambah</button>
        </div>
    )
}

export default LatihanEffect