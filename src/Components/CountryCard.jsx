import React from "react"

function CountryCard({ country }) {
  if (!country) return null

  return (
    <div className="group bg-white dark:bg-[#1e2535] rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden border border-gray-100 dark:border-white/5">

      <div className="overflow-hidden h-44">
        <img
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          src={country.flags?.svg || country.flags?.png}
          alt={country.flags?.alt || `${country.name?.common} flag`}
        />
      </div>

   
      <div className="p-5">
        <h2 className="mb-3 text-base font-bold text-gray-900 truncate dark:text-white">
          {country.name?.common}
        </h2>

        <div className="space-y-1.5">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold text-gray-800 dark:text-gray-200">Population: </span>
            {country.population?.toLocaleString()}
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold text-gray-800 dark:text-gray-200">Region: </span>
            {country?.region}
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold text-gray-800 dark:text-gray-200">Capital: </span>
            {country?.capital?.[0] ?? "N/A"}
          </p>
        </div>

     
        <div className="mt-4">
          <span className="inline-block px-2.5 py-0.5 text-xs font-medium rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
            {country?.region}
          </span>
        </div>
      </div>
    </div>
  )
}

export default CountryCard