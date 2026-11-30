import Lampu from './component/lampu.tsx'

function App() {
  return (
    <>
      <Lampu nama="Ruang Tamu" kecerahan={50} />
      <Lampu nama="Kamar" kecerahan={25} />
      <Lampu nama="Dapur" kecerahan={75} />
    </>
  )
}

export default App
