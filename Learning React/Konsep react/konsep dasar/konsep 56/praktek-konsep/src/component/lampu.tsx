import { useState } from "react";

type LampuProps = {
    nama: string,
    kecerahan: number
}

function Lampu({ nama, kecerahan }: LampuProps) {

    const [status, setStatus] = useState<boolean>(false);
    const [kecerahanLampu, setKecerahanLampu] = useState<number>(kecerahan);

    const saklar = () => {
        setStatus(!status);
    };

    const tambahKecerahan = () => {
        if (kecerahanLampu < 100) {
            setKecerahanLampu(kecerahanLampu + 25);
        }
    };

    const kurangiKecerahan = () => {
        if (kecerahanLampu > 0) {
            setKecerahanLampu(kecerahanLampu - 25);
        }
    };

    return (
        <div>
            <h1>Nama Lampu: {nama}</h1>
            <p>Status Nyala: {status ? 'Nyala' : 'Mati'}</p>
            <p>Kecerahan: {kecerahanLampu}</p>

            {status && kecerahanLampu === 100 && <p>Kecerahan sudah maksimal</p>}
            {status && kecerahanLampu === 0 && <p>Kecerahan sudah minimal</p>}

            <button onClick={() => saklar()}>Saklar</button>
            <button onClick={() => tambahKecerahan()} disabled={!status || kecerahanLampu >= 100}>Tambah kecerahan</button>
            <button onClick={() => kurangiKecerahan()} disabled={!status || kecerahanLampu <= 0}>Kurangi Kecerahan</button>
        </div>
    )
}

export default Lampu;