import { useEffect, useState } from 'react'
import KartuUser from './component/kartu_user'
import SearchBox from './component/search_box'

type User = {
  id: number
  name: string
  username: string
  email: string
}

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [kalimat, setkalimat] = useState<string>("")

  useEffect(() => {
    async function ambilUser() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")

        if (!response.ok) {
          throw new Error("Server menjawab dengan error")
        }

        const data: User[] = await response.json()
        setUsers(data)
      } catch {
        setError("Gagal mengambil data")
      } finally {
        setLoading(false)
      }
    }

    ambilUser()
  }, [])

  const hasil = users.filter((u) => u.name.toLowerCase().includes(kalimat.toLowerCase()))

  if (loading) {
    return <h1>Memuat data...</h1>
  }

  if (error) {
    return <h1>{error}</h1>
  }

  return (
    <>
      <SearchBox kata={kalimat} onubah={(teks) => setkalimat(teks)} />
      <p>kamu mengetik : {kalimat}</p>
      <p>menampilkan {hasil.length} hasil dari total {users.length} user</p>
      {hasil.length === 0 && <p>tidak ada user bernama {kalimat}</p>}

      {hasil.map((u) => (
        <KartuUser key={u.id} name={u.name} username={u.username} email={u.email} />
      ))}
    </>
  )
}

export default App