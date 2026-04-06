import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import CountryCard from '../components/CountryCard'
import Search from '../components/Search'
import Dropdown from '../components/Dropdown'
import './HomePage.css'

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchText, setSearchText] = useState('')
  const [selectedRegion, setSelectedRegion] = useState(searchParams.get('region') || '')

  // Läs region från URL när man går bakåt/framåt i browsern
  useEffect(() => {
    const regionFromUrl = searchParams.get('region') || ''
    setSelectedRegion(regionFromUrl)
  }, [searchParams])

  // Spara vald region i URL
  useEffect(() => {
    const currentRegionInUrl = searchParams.get('region') || ''

    if (selectedRegion === currentRegionInUrl) return

    if (selectedRegion) {
      setSearchParams({ region: selectedRegion })
    } else {
      setSearchParams({})
    }
  }, [selectedRegion, searchParams, setSearchParams])

  useEffect(() => {
    fetchCountries()
  }, [selectedRegion, searchText])

  async function fetchCountries() {
    setLoading(true)

    const trimmedSearch = searchText.trim()
    let url = 'https://restcountries.com/v3.1/all'

    if (selectedRegion !== '') {
      url = `https://restcountries.com/v3.1/region/${selectedRegion}`
    } else if (trimmedSearch !== '') {
      url = `https://restcountries.com/v3.1/name/${trimmedSearch}`
    }

    const response = await fetch(url)
    const data = await response.json()

    if (Array.isArray(data)) {
      setCountries(data)
    } else {
      setCountries([])
    }

    setLoading(false)
  }

  const filteredCountries = countries.filter((country) => {
    return country.name.common.toLowerCase().includes(searchText.toLowerCase())
  })

  return (
    <div className="homepage">
      <div className="homepage-controls">
        <Search searchText={searchText} setSearchText={setSearchText} />
        <Dropdown
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
        />
      </div>

      {loading && <p className="loading-text">Loading countries...</p>}

      {!loading && (
        <div className="homepage-grid">
          {filteredCountries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}
    </div>
  )
}

export default HomePage