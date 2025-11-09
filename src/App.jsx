
import { Suspense } from 'react'
import './App.css'
import Dashboard from './Components/Dashboard'
import Navbar from './Components/Navbar'


const gettingData = fetch("Data.json").then(res => res.json())
                    

function App() {
  

  return (
    <>
      <Navbar />

      <Suspense fallback={<h2 className="text-center text-[#111111] font-['Exo_2'] font-bold mt-2.5">Data is Loading...</h2>}>
        <Dashboard gettingData={gettingData}/>
      </Suspense>
      
      
    </>
  )
}

export default App
