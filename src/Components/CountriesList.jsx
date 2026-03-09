import React from "react"
import CountryCard from "../Components/CountryCard"
import useCountriesInfo from "../Hooks/useCountriesInfo"

function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#1e2535] shadow-md animate-pulse">
      <div className="bg-gray-200 h-44 dark:bg-white/5" />
      <div className="p-5 space-y-3">
        <div className="w-3/4 h-4 bg-gray-200 rounded-lg dark:bg-white/10" />
        <div className="w-1/2 h-3 bg-gray-100 rounded-lg dark:bg-white/5" />
        <div className="w-2/3 h-3 bg-gray-100 rounded-lg dark:bg-white/5" />
        <div className="w-2/5 h-3 bg-gray-100 rounded-lg dark:bg-white/5" />
      </div>
    </div>
  )
}

function CountriesInfo({ query, selected }) {
  const { country, loading, err } = useCountriesInfo()


  if (loading) return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#18181B] px-6 py-8">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-xs font-semibold tracking-widest text-gray-400 uppercase dark:text-gray-500">
          Fetching countries...
        </p>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
          {Array(12).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    </div>
  )

 
  if (err) return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-gray-50 dark:bg-[#18181B]">
      <div className="text-5xl">⚠️</div>
      <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
        Failed to load countries
      </h2>
      <p className="text-sm text-gray-400 dark:text-gray-500">
        Check your internet connection and try again.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="px-5 py-2 mt-2 text-sm font-medium text-white transition-colors duration-200 bg-indigo-500 rounded-xl hover:bg-indigo-600"
      >
        Retry
      </button>
    </div>
  )

  if (!country) return null

 
  const filtered = country.filter((coun) =>
    coun?.name?.common?.toLowerCase().includes(query.toLowerCase())
  )

  const regionFiltered = selected
    ? filtered.filter((coun) => coun?.region === selected)
    : filtered


  if (regionFiltered.length === 0) return (
    <div className="flex flex-col items-center justify-center py-32 gap-4 bg-gray-50 dark:bg-[#18181B] min-h-screen">
      <div className="text-6xl">🔍</div>
      <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
        No countries found
      </h2>
      <p className="max-w-xs text-sm text-center text-gray-400 dark:text-gray-500">
        {selected && query
          ? `No results for "${query}" in ${selected}`
          : selected
          ? `No countries found in ${selected}`
          : `No results for "${query}"`
        }
      </p>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#18181B] px-6 py-8 transition-colors duration-300">
      <div className="mx-auto max-w-7xl">

      
        <p className="mb-6 text-xs font-semibold tracking-widest text-gray-400 uppercase dark:text-gray-500">
          {regionFiltered.length} {regionFiltered.length === 1 ? "country" : "countries"} found
          {selected ? ` in ${selected}` : ""}
          {query ? ` for "${query}"` : ""}
        </p>

       
        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
          {regionFiltered.map((coun) => (
            <CountryCard key={coun.cca3} country={coun} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default CountriesInfo