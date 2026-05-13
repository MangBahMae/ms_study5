function InfoCard({ name, part, club, description, contacts, skills, resolution }) {
    return (
      <article className="info-list">
        <h3 className="info-name">{name}</h3>
        <p className="info-part">{part}</p>
        <p className="info-club">{club}</p>
  
        <h4>자기소개</h4>
        <p className="info-intro">{description}</p>
  
        <h4>연락처</h4>
        <ul>
          {contacts.map((contact, index) => (
            <li key={index}>{contact}</li>
          ))}
        </ul>
  
        <h4>관심 기술</h4>
        <ul>
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
  
        <h4>각오 한 마디</h4>
        <p className="resolution">{resolution}</p>
      </article>
    )
  }
  
  export default InfoCard