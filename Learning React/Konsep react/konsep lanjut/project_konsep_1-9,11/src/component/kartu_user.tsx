import { useEffect, useState } from "react"

type kartuuser = {
    name: string
    username: string
    email: string
}

function KartuUser() {

    const [user, setuser] = useState<kartuuser[]>([])
    const [error, seterror] = useState<string | null>(null)
    const [loading, setloading] = useState(true)

    useEffect(() => {
        async function ambildatauser() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users")

                if (!response.ok) {
                    throw new Error("Server gagal Ambil data")
                } else {
                    const data: kartuuser[] = await response.json()
                    setuser(data)
                }
            } catch {
                seterror("Gagal ambil data")
            } finally {
                setloading(false)
            }
        }

        ambildatauser()
    }, [])

    if (loading) {
      return (<h1>"Loading data...."</h1>)  
    }

    if (error) {
        return(<h1>{error}</h1>)
    }

    return (
        <>
        {user.map((item) => (
            <div key={item.name}>
                <h4>
                    {item.name} - {item.username} - {item.email}
                </h4>
            </div>
        ))}
        </>
    )

}

export default KartuUser