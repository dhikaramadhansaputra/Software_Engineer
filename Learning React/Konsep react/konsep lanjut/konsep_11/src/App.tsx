import { useState } from "react"
import Pilihan_vote from "./component/pilihan_vote"
import Ringkasan from "./component/ringkasan"
import Reset from "./component/reset"

type calon = {
    nama: string,
    nomor_urut: number,
    suara: number
  }

function App() {

  const [voting, setvoting] = useState<calon[]>([
    {nama: "Prabowo Subianto", nomor_urut: 2, suara: 0},
    {nama: "Ganjar Pranowo", nomor_urut: 3, suara: 0},
    {nama: "Anies Baswedan", nomor_urut: 1, suara: 0}
  ])

  function vote(nomor_urut: number) {
    setvoting(voting.map((item) =>item.nomor_urut === nomor_urut ? {...item, suara: item.suara + 1} : item))
  }

  function reset() {
    setvoting(voting.map((item) => ({...item, suara: 0})))
  }

  return (
    <>
    <h2>Konsep 11 (Lifting state up)</h2>
    
    {voting.map((item) => (
      <div key={item.nomor_urut}>
        <Pilihan_vote nama={item.nama} nomor_urut={item.nomor_urut} suara={item.suara} onvote={() => vote(item.nomor_urut)} />
      </div>
    ))}

    <Ringkasan total_vote={voting.reduce((sum, item) => sum + item.suara, 0)} />
    <Reset onreset={reset} />
    </>
  )
}

export default App
