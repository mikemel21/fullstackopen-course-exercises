import { useState, useEffect } from 'react'
import personService from './services/persons'
import Person from './Components/Person.jsx'
import Form from './Components/Form.jsx'
import Filter from './Components/Filter.jsx'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    personService.getAll().then(inititalPersons => {
      setPersons(inititalPersons)
    })
  }, [])

  const searchFilter = filter.length === 0 ? persons : persons.filter(person => person.name === filter)

  const addPerson = (event) => {
    event.preventDefault()
   
    const isDupe = persons.some((person) => person.name === newName) 
    if (isDupe) {
      // Give option to overwrite number if existing
      const replaceNumber = window.confirm(`${newName} is already in the phonebook. Would you like to replace the old number with the new one?`)
      if (replaceNumber) {
        const person = persons.find(n => n.name === newName)
        const changedPersons = { ...person, number : newNumber }
        console.log("Overwriting Number")
        personService.update(person.id,changedPersons).then(returnedPerson => {
          setPersons(persons.concat(returnedPerson))
        })
      }

      setNewName('')
      setNewNumber('')
      return;
    }

    const personObject = {
      name: newName,
      number: newNumber
    }

    personService.create(personObject).then(returnedPerson => {
      setPersons(persons.concat(returnedPerson))
      setNewName('')
      setNewNumber('')
      console.log('added person:', event.target)
    })
  }

  const deletePerson = (personToDelete) => {
    const confirmDelete = window.confirm(`Delete ${personToDelete.name}?`)
    
    if (confirmDelete) {
      personService.remove(personToDelete.id).then(returnedPerson => {
        setPersons(persons.filter(person => person.id !== personToDelete.id))
      })
    }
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
      <br />
      <Form newName={newName} newNumber={newNumber} handleNameChange={handleNameChange} handleNumberChange={handleNumberChange} addPerson={addPerson}/>
      <h2>Numbers</h2>
      {searchFilter.map(person => 
        <div key={person.name}>
          <Person person={person} deletePerson={() => deletePerson(person)} />
        </div>
      )}
    </div>
  )
}

export default App
