function ProfileCard({ name, part, badge, profile, intro, isMe }) {
    return (
        <article className={isMe ? "card my-card" : "card"}>
            <div className="img-move">  
            <img src={profile} />
            <span className="badge">{badge}</span>
            </div>
            <div className="card-body"> 
            <h3 className="name">{name}</h3>
            <p className="part">{part}</p>
            <p className="intro">{intro}</p>
            </div>
        </article>
    )
}

export default ProfileCard;