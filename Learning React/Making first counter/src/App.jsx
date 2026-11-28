import { useState } from 'react'

import './App.css'

function App() {

  const [angka, hitungan] = useState(0)
  
  function tambah() {
    hitungan(angka + 1)
  }

  function kurang() {
    hitungan(angka-1)
  }

  return (
   <div>
    <h1>{angka}</h1>
    <button onClick={(tambah) => hitungan(angka + 1)}>Tambah</button>
    <button onClick={(kurang) => hitungan(angka - 1)}>Kurang</button>
    
   </div>
  )
}

export default App
