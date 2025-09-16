import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserForm from './components/UserForm.jsx'
import { useSelector } from 'react-redux'

function App() {
  const user = useSelector(state => state.user)
  return (
    <>
     <div style={{ padding: '30px' }}>
      <h2>React Redux Form Example</h2>
      <UserForm />
      <h3>Form Data:</h3>
      <p>Name : {user.name}</p>
      <p>Email : {user.email}</p>
    </div>
    </>
  )
}

export default App
