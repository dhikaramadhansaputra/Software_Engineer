import { useEffect, useState } from "react";

type User = {
    id: number;
    name: string;
};

function DaftarUser() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function Ambil() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/userzz")

                if (!response.ok) {
                    throw new Error("Server menjawab error")
                } else {
                    const data: User[] = await response.json()
                    setUsers(data)
                }
            } catch {
                setError("gagal ambil data")
            } finally {
                setLoading(false)
            }
        }

        Ambil()
    }, []);

    if (loading) {
        return <h1>Loading...</h1>;
    }

    if (error) {
        return <h1>{error}</h1>;
    }

    return (
        <>
            {users.map((user) => (
                <div key={user.id}>
                    <h3>
                        {user.id} {user.name}
                    </h3>
                </div>
            ))}
        </>
    );
}

export default DaftarUser;
