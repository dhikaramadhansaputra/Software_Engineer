import {useState} from "react";

type LampuProps = {
    nama: string,
    kecerahan: number
}

function Lampu({ nama, kecerahan }: LampuProps) {
    
    const [status, setStatus] = useState<boolean>(false);
    const [kecerahanLampu, setKecerahanLampu] = useState<number>(kecerahan);

    const saklar = () => {
        setStatus(!status);
        if (status === false) {
            setKecerahanLampu(kecerahan);
        }
        else {
            setKecerahanLampu(0);
        }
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
            
            <button onClick={() => saklar()}>Saklar</button>
            <button onClick={() => tambahKecerahan()}>Tambah Kecerahan</button>
            <button onClick={() => kurangiKecerahan()}>Kurangi Kecerahan</button>
        </div>
    )
}

export default Lampu;