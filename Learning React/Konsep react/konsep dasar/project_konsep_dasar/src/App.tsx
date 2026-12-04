
import { useState } from 'react'

function App() {

  type riwayat = {
    id: number,
    angka: number
  }

  const [rahasia, setrahasia] = useState<number>(Math.floor(Math.random() * 20) + 1)

  return (
    <>
    
    <h1>Project konsep dasar</h1>
    <p></p>


    </>
  )
}

export default App
