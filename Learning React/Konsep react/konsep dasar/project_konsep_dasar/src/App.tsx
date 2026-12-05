
import { useState } from 'react'
import Petunjuk from './component/petunjuk.tsx'


type Riwayat = {
  id: number,
  angka: number
}

function App() {

  const [rahasia, setrahasia] = useState<number>(Math.floor(Math.random() * 20) + 1)
  const [teks, setteks] = useState<string>("")
  const [riwayat, setriwayat] = useState<Riwayat[]>([])
  const [tebakanterakhir, settebakanterakhir] = useState<number | null>(null)

  function tebak() {
    const tebakan = parseInt(teks)
    if (isNaN(tebakan)) {
      alert("Masukkan angka yang valid")
      return
    }
    if (tebakan < 1 || tebakan > 20) {
      alert("Masukkan angka antara 1 dan 20")
      return
    }

    setriwayat([...riwayat, { id: Date.now(), angka: tebakan }])
    settebakanterakhir(tebakan)
    setteks("")


  }

  function mainlagi() {
    setrahasia(Math.floor(Math.random() * 20) + 1)
    setriwayat([])
    setteks("")
    settebakanterakhir(null)
  }

  return (
    <>

      <h1>Project konsep dasar</h1>

      <h3>Tebak Angka Rahasia Antara 1 hingga 20</h3>

      <input value={teks} onChange={(e) => setteks(e.target.value)}></input>
      <button onClick={() => tebak()}>Tebak Angka</button>
      <button onClick={() => mainlagi()}>Main Lagi</button>

      {tebakanterakhir !== null && (
        <>
        <Petunjuk tebakan={tebakanterakhir} rahasia={rahasia} percobaan={riwayat.length} />
        {riwayat.map((item, index) => (
          <p key={item.id}>Tebakan {index + 1}: {item.angka}</p>
        ))}
        </>
      )}
    </>
  )
}

export default App
