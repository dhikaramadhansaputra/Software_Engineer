

type PetunjukProps = {
    tebakan : number
    rahasia : number
    percobaan : number
}

function Petunjuk ({tebakan, rahasia, percobaan} : PetunjukProps) {

    if (tebakan > rahasia) {
        return (
            <p>Tebakan Anda terlalu besar.</p>
        )
    } else if (tebakan < rahasia) {
        return (
            <p>Tebakan Anda terlalu kecil.</p>
        )
    } else{
        return (
            <p>Selamat Tebakan Anda Benar, butuh {percobaan} kali percobaan.</p>
        )
    }
}

export default Petunjuk