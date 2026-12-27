
const Person = ({ person, deletePerson }) => {
  return (
    <div>{person.name} {person.number} <button onClick={deletePerson}>Delete Person</button></div>
  )
}

export default Person
