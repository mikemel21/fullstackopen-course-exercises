import ReactDOM from 'react-dom/client'
import App from './App.jsx'
const persons = [
  {  
    name: 'Arto Hellas',
    number: '123-456-7890'
  }
]

ReactDOM.createRoot(document.getElementById('root')).render(<App persons={persons}/>)
