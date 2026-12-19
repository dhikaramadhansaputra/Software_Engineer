type KartuUserProps = {
    name: string
    username: string
    email: string
}

function KartuUser({ name, username, email }: KartuUserProps) {
    return (
        <div>
            <h4>{name} - {username} - {email}</h4>
        </div>
    )
}

export default KartuUser