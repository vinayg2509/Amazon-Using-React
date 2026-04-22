import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600">Hello Tailwind!</h1>
      <button className="mt-4 px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
        Click Me
      </button>
    </div>
  )
}


export default App
