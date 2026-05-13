import InfoCard from './InfoCard'

function InfoList({ lions }) {
  return (
    <div>
      {lions.map((lion) => (
        <InfoCard
          key={lion.id}
          name={lion.name}
          part={lion.part}
          club={lion.club}
          description={lion.description}
          contacts={lion.contacts}
          skills={lion.skills}
          resolution={lion.resolution}
        />
      ))}
    </div>
  )
}

export default InfoList