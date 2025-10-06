export default function UserProfile ({avatar = "https://avatar.iran.liara.run/public/15", username="Tanpa nama", email = "Tanpa email"}) {
    return <div className="flex items-center space-x-3">
        <div>
            <img src={avatar} alt={username} className="rounded-full size-10"/>
        </div>
        <div>
            <div className="font-bold capitalize">{username}</div>
            <div className="text-xs italic">{email}</div>
        </div>
        
    </div>
}
