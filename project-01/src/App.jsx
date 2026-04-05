import React from 'react'
import { useState } from 'react'

const App = () => {

  const [color, setColor] = useState("blue")
  return (
    <div 
    style={{backgroundColor: color}}
    className='flex justify-center items-end h-screen duration-1000'>
      <div className='flex bg-white rounded-xl p-3 gap-1 mb-5'>
        <button
        onMouseOver={() => setColor("red")}
         className='outline-none  bg-red-500 text-white px-4 py-2 rounded-md'>Red</button>
        <button
        onMouseOver={() => setColor("blue")}
         className='outline-none  bg-blue-500 text-white px-4 py-2 rounded-md'>Blue</button>
        <button
        onMouseOver={() => setColor("green")}
         className='outline-none  bg-green-500 text-white px-4 py-2 rounded-md'>Green</button>
      </div>
    </div>
  )
}

export default App