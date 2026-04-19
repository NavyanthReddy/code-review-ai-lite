import { useState } from 'react'

function App() {
  const [health, setHealth] = useState(null)

  const checkHealth = async () => {
    const response = await fetch('http://localhost:3000/health')
    const data = await response.json()
    setHealth(data)
  }

  return (
    <div>
      <h1>Code Review AI Lite</h1>
      <button onClick={checkHealth}>Check AppPI Health</button>
      {health && <pre>{JSON.stringify(health, null, 2)}</pre>}
    </div>
  )
}

export default App