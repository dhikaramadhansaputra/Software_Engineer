import { useState } from "react";

type searchProps = {
    kata: string
    onubah: (teks: string) => void
}

function SearchBox({ kata, onubah }: searchProps) {

    return (
        <>
            <input
                type="text"
                value={kata}
                onChange={(x) => onubah(x.target.value)}
            />
        </>
    )
}

export default SearchBox

