import ProfileCard from './ProfileCard'

function CardGrid({ lions }) {
  return (
    <div className="card-container">
      {lions.map((lion) => (
        <ProfileCard
          key={lion.id}
          name={lion.name}
          badge={lion.badge}
          part={lion.part}
          intro={lion.intro}
          profile={lion.profile}
          isMe={lion.isMe}
        />
      ))}
    </div>
  )
}

export default CardGrid