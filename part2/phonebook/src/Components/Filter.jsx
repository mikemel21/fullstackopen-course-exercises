const Filter = (props) => {
  return (
    <div>Filter Name: <input value={props.filter} onChange={props.handleFilterChange} /></div>
  )
}

export default Filter
