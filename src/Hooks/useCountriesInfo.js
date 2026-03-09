import { useState, useEffect } from "react"

const useCountriesInfo = () => {
  const [country, setCountry] = useState([])
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState(null)

  useEffect(() => {
    setLoading(true)

    const getCountryApi = `https://restcountries.com/v3.1/all?fields=name,capital,currencies,population,region,flags,cca3`

    fetch(getCountryApi)
      .then((res) => res.json())
      .then((data) => {
        setCountry(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(`Error in fetching`, err)
        setErr(err)
        setLoading(false)
      })

  }, [])

  return { country, loading, err }
}

export default useCountriesInfo