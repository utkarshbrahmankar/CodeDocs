/* eslint-disable no-unused-vars */
import { useState } from 'react'
import CodeUploader from './components/CodeUploader.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CodeUploader />
    </>
  )
}

export default App
