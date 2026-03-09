import React from 'react'
import { BiSearch } from "react-icons/bi";

function Search({query,setQuery}) {
  return (
    <div className='flex items-center w-full max-w-md gap-3 px-4 py-4 bg-white rounded-lg shadow-md dark:text-gray-300 dark:bg-zinc-800'>
      <BiSearch size={20} style={{ color: '#6b7280' }} />
      <input
        className='w-full text-black placeholder-gray-400 bg-transparent dark:text-white focus:outline-none'
        type="text"
        placeholder='Search for a country...'
value={query}
onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  )
}

export default Search