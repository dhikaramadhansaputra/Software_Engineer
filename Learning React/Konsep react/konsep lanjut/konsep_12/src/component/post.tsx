import useFetch from "../hooks/useFetch";

type post = {
    title: string
}

function Post() {

    const {data, loading, error} = useFetch<post>('https://jsonplaceholder.typicode.com/posts/1')

    if (loading) {
        return (<h3>Loading...</h3>)
    } if (error) {
        return (<h3>{error}</h3>)
    } if (!data) {
        return null
    }

    return (
        <>
        <h3>Judul Post = {data.title}</h3>
        </>
    )
}

export default Post