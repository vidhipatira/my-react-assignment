import { useState } from 'react'

function App() {
  // 1. Create the state: 'count' starts at 0
  // 'setCount' is the function we use to update it
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'Arial' }}>
      <h1>My React Counter</h1>
      
      {/* 2. Display the current count */}
      <h2 style={{ fontSize: '3rem' }}>{count}</h2>

      {/* 3. The Buttons */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={() => {
    if (count > 0) {
      setCount(count - 1);
    }
  }} 
  style={{
    ...btnStyle, 
    opacity: count === 0 ? 0.5 : 1, // Make it look faded when it hits 0
    cursor: count === 0 ? 'not-allowed' : 'pointer' // Change the mouse cursor
  }}>
          Subtract -
        </button>
        
        <button onClick={() => setCount(0)} style={btnStyle}>
          Reset
        </button>

        <button onClick={() => setCount(count + 1)} style={btnStyle}>
          Add +
        </button>
      </div>
    </div>
  )
}

// A little bit of styling to make it look nice
const btnStyle = {
  padding: '10px 20px',
  fontSize: '1rem',
  cursor: 'pointer',
  borderRadius: '8px',
  border: '1px solid #ccc'
}

export default App
