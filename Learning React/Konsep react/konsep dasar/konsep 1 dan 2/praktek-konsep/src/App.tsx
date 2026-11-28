import './App.css'
import Greeting from './component/greeting.tsx'
import Kartu from './component/kartu.tsx'
import {useState} from 'react'


function App() {

  const nama = "Dhika Ramadhan Saputra"
  const [counter, setCounter] = useState(0)

  function plus() {
    setCounter(counter + 1)
  }

  function minus() {
    setCounter(counter - 1)
  }

  return (
    <>
      <h1>Nama Kamu = {nama}</h1>

      <div className="kotak">
        <p>1 + 2 = {1 + 2} </p>
      </div>

      <Greeting nama = "Dhika" umur = {23} Menikah = {false}/>


      <div className="kotak-kartu">
        <Kartu judul="Skripsi" isi="Ini laporan resmi untuk lulus sarjana"/>
        <Kartu judul="Typescript" isi="Ini adalah bahasa pemrograman yang merupakan turunan dari JavaScript"/>
      </div>

      <div>
        <h2>{counter}</h2>
        <button onClick={plus}>Tambah</button>
        <button onClick={minus}>Kurang</button>
      </div>

    </>

  )
}

export default App
