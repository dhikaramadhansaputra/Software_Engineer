import User from './component/user.tsx'
import Post from './component/post.tsx'
import Todo from './component/todo.tsx'

function App() {

  return (
    <>
    {/* Static, hanya user 1 */}
    {/* DONE - Nama, username. email */}
    {/* DONE - judul post, dari daftar post */}
    {/* DONE - daftar to do (judul + selesai/blm) */}

    <User />
    <Post />
    <Todo />

    </>
  )
}

export default App
