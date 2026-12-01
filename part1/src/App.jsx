import { useState } from 'react'

const Button = (props) => {
  return (
    <button onClick={props.OnClick}>{props.text}</button>
  )
}

const StatisticLine = (props) => {
  return (
    <tr>
      <td>{props.text}</td> 
      <td>{props.value}</td>
    </tr>
  )
}

const Statistics = (props) => {
  const allFeedback = props.good + props.neutral + props.bad
  const statAvg = (props.good - props.bad) / allFeedback
  const statPos = (props.good / allFeedback)*100

  if (!allFeedback) {
    return (
      <p>No Feedback given</p>
    )
  }

  return (
    <div>
      <table>
        <tbody>
          <StatisticLine text="Good" value={props.good} />
          <StatisticLine text="Neutral" value={props.neutral} />
          <StatisticLine text="Bad" value={props.bad} />
          <StatisticLine text="All" value={allFeedback} />
          <StatisticLine text="Average" value={statAvg} />
          <StatisticLine text="Positive" value={statPos + "%"} />
        </tbody>
      </table>
    </div>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  

  const handleGood = () => {
    const newGood = good+1
    setGood(newGood)
  }

  const handleNeutral = () => {
    const newNeutral = neutral+1
    setNeutral(newNeutral)
  }

  const handleBad = () => {
    const newBad = bad+1
    setBad(newBad)
  }


  return (
    <div>
      <h1>Give Feedback</h1>
      <Button OnClick={handleGood} text="Good" />
      <Button OnClick={handleNeutral} text="Neutral" />
      <Button OnClick={handleBad} text="Bad" />
      <h2>Statistics</h2>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App
