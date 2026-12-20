import useFetch from "../hooks/useFetch";

type user = {
    name: string,
    username: string,
    email: string
}

function User() {

    const { data, loading, error } = useFetch <user> ("https://jsonplaceholder.typicode.com/users/1")


    if (loading) {
        return (<h3>Loading...</h3>)
    }

    if (error) {
        return (<h3>{error}</h3>)
    }

    if (!data) {
        return null
    }

    return (
        <>
            <h3>Nama user: {data.name}</h3>
            <p>Username: {data.username}</p>
            <p>Email: {data.email}</p>
        </>
    )
}

export default User