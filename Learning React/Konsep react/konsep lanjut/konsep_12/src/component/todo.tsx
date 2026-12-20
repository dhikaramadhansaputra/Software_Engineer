import useFetch from "../hooks/useFetch";

type todo = {
    id: number
    title: string,
    completed: boolean
}

function Todo() {

    const {data, loading, error} = useFetch<todo[]>("https://jsonplaceholder.typicode.com/todos")
    
    if (loading) {
        return (<h3>Loading...</h3>)
    } if (error) {
        return (<h3>{error}</h3>)
    } if (!data) {
        return null
    }

    return (
        <>
        {data.map((item) => (
            <p key={item.id}>{item.id} - {item.title} - {item.completed ? "Selesai" : "Belum Selesai"}</p>
        ))}
        </>
    )
}

export default Todo