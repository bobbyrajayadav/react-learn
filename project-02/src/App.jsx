import React, { useCallback, useEffect, useRef, useState } from 'react'

const App = () => {

  const [length, setLength] = useState(1)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [symbolAllowed, setSymbolAllowed] = useState(false)
  const [password, setPassword] = useState('')

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(()=>{

    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    if(numberAllowed) str += '0123456789'
    if(symbolAllowed) str += '~!@#$%^&*(){}[]|/?;:",.<>-='

    for(let i = 1; i<=length; i++){
      let char = Math.floor(Math.random() * str.length)
      console.log(char);
      
      pass += str.charAt(char)
    }
    setPassword(pass)
  },[length, numberAllowed, symbolAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select() // this line is used to show the copied password in the input box
    //passwordRef.current?.setSelectionRange(0,5) // this decide the range of selected password
    window.navigator.clipboard.writeText(password)
  },[password])
  
  useEffect(()=>{
    passwordGenerator()
  },[length, numberAllowed, symbolAllowed, passwordGenerator])
  
  console.log(numberAllowed);
  console.log(symbolAllowed);
  
  
  return (
    <div className='flex justify-center items-center h-screen bg-black'>
      <div className='bg-gray-700 w-[50%] px-6 py-4 rounded-2xl'>
        <h1 className='bg-blue-400  px-6 py-4 rounded mb-5'>Password Generator</h1>
        <div >
          <div className='flex items-center justify-center mb-5'>
            <input
            placeholder='Password' 
            value={password}
            className='bg-white rounded-l w-full py-2 px-2 outline-none' 
            type="text" 
            readOnly 
            ref={passwordRef}
            />
            <button 
            onClick={copyPasswordToClipboard}
            className='bg-blue-600  px-2 py-2 rounded-r cursor-pointer active:scale-95'>Copy</button>
          </div>

          <div className='flex gap-10 justify-center text-orange-500  items-center'>

            <div className='flex items-center '>
              <input 
              onChange={(e)=>setLength(e.target.value)} 
              value={length} 
              className='cursor-pointer accent-blue-600'
              type="range" 
              min="4" 
              max="40" />
              <label>Length {length}</label>
            </div>
            <div>
              <input 
              defaultChecked={numberAllowed}
              className='cursor-pointer accent-blue-600'
              onChange={() => setNumberAllowed((prev) => !prev)}
              type="checkbox" />
              <label>Numbers</label>
            </div>
            <div>
              <input 
              defaultChecked={symbolAllowed}
              className='cursor-pointer accent-blue-600'
              onChange={() => setSymbolAllowed((prev) => !prev)}
              type="checkbox" />
              <label>Symbols</label>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  )
}

export default App;