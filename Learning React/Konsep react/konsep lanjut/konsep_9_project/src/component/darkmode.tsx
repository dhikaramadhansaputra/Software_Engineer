import {useEffect, useState} from 'react'

function Darkmode() {
    
    const [dark, setDark] = useState(() => localStorage.getItem('tema') === 'gelap')

    useEffect(() => {
        document.body.style.backgroundColor = dark ? 'black' : 'white'
        document.body.style.color = dark ? 'white' : 'black'
    }, [dark])

    useEffect(() => {
        localStorage.setItem('tema', dark ? 'gelap' : 'terang')
    }, [dark])

    return (
        <div>
            <p>mode : {dark ? 'gelap' : 'terang'}</p>
            <button onClick={() => setDark(!dark)}>Toggle Dark Mode</button>
        </div>
    )
}

export default Darkmode