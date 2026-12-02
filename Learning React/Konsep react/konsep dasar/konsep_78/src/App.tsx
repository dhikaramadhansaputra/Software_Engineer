import { useState } from "react"

type tugas = {
    id: number,
    nama: string,
    selesai: boolean
  }

function App() {

  const [tugas, settugas] = useState<tugas[]>([
    { id: 1, nama: 'Mengerjakan tugas', selesai: true },
    { id: 2, nama: 'Membaca buku', selesai: false },
    { id: 3, nama: 'Belajar React', selesai: true },
    { id: 4, nama: 'Berolahraga', selesai: false },
  ])

  function hapus(idhapus: number) {
    settugas(tugas.filter((t) => t.id !== idhapus))
  }

  function tambah() {
    if (teks.trim() === "") {
    return
  }
    const tugasbaru: tugas = {
      id: Date.now(),
      nama: teks,
      selesai: false,
    }
    settugas([...tugas, tugasbaru])
    setteks("")
  }

  function ubahselesai(idubah: number) {
    settugas(tugas.map((t) => t.id === idubah ? { ...t, selesai: !t.selesai } : t))
  }

  const [teks, setteks] = useState("")

  return (
    <>

      <input value={teks} onChange={(e) => setteks(e.target.value)} />
      <p>Kamu mengetik : {teks}</p>
      <button onClick={tambah}>Tambah</button>

      {tugas.map((t) => (
        <div key={t.id}>
          <p>{t.nama} {t.selesai ? "✅" : "❌"}</p>
          <button onClick={() => hapus(t.id)}>Hapus</button>
          <button onClick={() => ubahselesai(t.id)}>Ubah Status</button>
        </div>
      ))}

    </>
  )
}

export default App
