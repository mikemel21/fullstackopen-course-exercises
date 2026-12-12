import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { 
      id: 1, 
      name: 'Arto Hellas'
    }
  ])
  const [newName, setNewName] = useState('')

  const addName = (event) => {
    event.preventDefault()
    const nameObject = {
      id: persons.length + 1,
      name: newName
    }
    setPersons(persons.concat(nameObject))
    setNewName('')
    console.log('added person:', event.target)
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>

      <h2>Numbers</h2>
      {persons.map(person => 
        <div key={person.id}>
          <span>{person.name}</span>
        </div>
      )}
    </div>
  )
}

export default App
