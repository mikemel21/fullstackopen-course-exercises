import { useState } from 'react'
import Person from './Components/Person.jsx'
import Form from './Components/Form.jsx'
import Filter from './Components/Filter.jsx'

const App = (props) => {
  const [persons, setPersons] = useState(props.persons)
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  const searchFilter = filter.length === 0 ? persons : persons.filter(person => person.name === filter)

  const addPerson = (event) => {
    event.preventDefault()
   
    const isDupe = persons.some((person) => person.name === newName) 
    if (isDupe) {
      alert(`${newName} is already added to the phonebook.`)
      setNewName('')
      setNewNumber('')
      return;
    }

    const nameObject = {
      name: newName,
      number: newNumber
    }

    setPersons(persons.concat(nameObject))
    setNewName('')
    setNewNumber('')
    console.log('added person:', event.target)
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter filter={filter} handleFilterChange={handleFilterChange}/>
      <Form newName={newName} newNumber={newNumber} handleNameChange={handleNameChange} handleNumberChange={handleNumberChange} addPerson={addPerson}/>
      <h2>Numbers</h2>
      {searchFilter.map(person => 
        <div key={person.name}>
          <Person person={person} />
        </div>
      )}
    </div>
  )
}

export default App
