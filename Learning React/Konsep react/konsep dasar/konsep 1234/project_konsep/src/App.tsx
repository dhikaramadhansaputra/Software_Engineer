
import './App.css'
import Kartu from './component/Kartu.tsx'

function App() {

  return (
    <>
    
    <div>
      <h1>Project Konsep 1234</h1>
      <h4>jsx, component, props, state</h4>
    </div>

    <div>
      <Kartu nama_barang="Laptop" harga_barang={10000000} stok_barang={10} />
      <Kartu nama_barang="Mouse" harga_barang={100000} stok_barang={50} />
      <Kartu nama_barang="Keyboard" harga_barang={200000} stok_barang={30} />
    </div>

    </>
  )
}

export default App
