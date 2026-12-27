const Notification = ({ message, isError }) => {
  if (message === null) {
    return null
  }

  if (isError) {
    return (
      <div className="error-notification">
        {message}
      </div>
    )
  }

  return (
    <div className="success-notification">
      {message}
    </div>
  )
}

export default Notification
