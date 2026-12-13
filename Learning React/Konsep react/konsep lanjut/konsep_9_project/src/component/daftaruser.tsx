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
        fetch("https://jsonplaceholder.typicode.com/user")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Gagal mengambil data dari server");
                }
                return response.json();
            })
            .then((data) => setUsers(data))
            .catch(() => setError("Gagal memuat data"))
            .finally(() => setLoading(false));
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
