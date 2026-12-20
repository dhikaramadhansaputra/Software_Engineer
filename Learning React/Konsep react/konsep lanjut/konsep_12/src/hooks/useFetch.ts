import { useState, useEffect } from "react"

function useFetch<T>(alamat: string) {
    const [data, setdata] = useState<T | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function ambildata() {
            try {
                const response = await fetch(alamat)

                if (!response.ok) {
                    throw new Error("Server menjawab dengan error")
                }

                const hasil: T = await response.json()
                setdata(hasil)
            } catch {
                setError("Gagal mengambil data")
            } finally {
                setLoading(false)
            }
        }
        ambildata()
    }, [alamat])
    
    return { data, loading, error }
}

export default useFetch