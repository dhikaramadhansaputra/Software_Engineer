type greetingProps = {
    nama: string,
    umur: number,
    Menikah? : boolean  
}

function Greeting({nama, umur, Menikah}: greetingProps) {
    return <h2>Nama aku adalah {nama}, umur aku {umur}, dan aku {Menikah ? "sudah menikah" : "belum menikah"}</h2>
}

export default Greeting