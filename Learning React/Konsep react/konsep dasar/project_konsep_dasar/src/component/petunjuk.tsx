

type PetunjukProops = {
    tebakan : number
    rahasia : number
    percobaan : number
}

function petunjuk({tebakan, rahasia, percobaan} : PetunjukProops) {

    if (tebakan > rahasia) {
        return (
            <p>Tebakan Anda terlalu besar.</p>
        )
    } else if (tebakan < rahasia) {
        return (
            <p>Tebakan Anda terlalu kecil.</p>
        )
    } else if (tebakan === rahasia) {
        return (
            <p>Selamat Tebakan Anda Benar.</p>
        )
    }



    return (
        <>



        </>
    )
}