import { useEffect, useState } from 'react'
import Header from './Components/Header'
import Search from './Components/Search'
import './App.css'
import SelectMenu from './Components/SelectMenu'
import CountriesInfo from './Components/CountriesList'

function App() {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState("")
  const [darkMode,setDarkMode] = useState(()=>{
    const save = localStorage.getItem('darkMode');
    return save === 'true' ? true : false;
  })

  useEffect(() => {
    localStorage.setItem('darkMode' , darkMode)
    if(darkMode) document.documentElement.classList.add('dark');
  else{
    document.documentElement.classList.remove('dark')
  }

  }, [darkMode])
  
  return (
    <>
   
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <div className='flex items-center justify-between px-8 py-6'>
        <Search query={query} setQuery={setQuery} />
        <SelectMenu selected={selected} setSelected={setSelected} />
      </div>
      <div className='w-full mt-2'>
        <CountriesInfo query={query} selected={selected} />
      </div>
    </>
  )
}

export default App