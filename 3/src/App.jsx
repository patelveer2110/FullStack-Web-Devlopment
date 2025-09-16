import { useState,useEffect } from 'react'

import './App.css'

function DateTime() {
  const [date, setDate] = useState(new Date())

useEffect(() => {
  setInterval(setDate(new Date()),1000)
  return () => {
    clearInterval(setDate(new Date()))
  }
},[date])
  return (
    <>
      <div className='App' >
        <h1>Welcome to Charusat !!!</h1>
        <div className='date-time'>
          <p> {date.toLocaleDateString()}</p>
          <p> {date.toLocaleTimeString()}</p>
        </div>
      </div>
    </>
  )
}

export default DateTime
