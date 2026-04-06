import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import './CountryPage.css'

function CountryPage() {
  const { name } = useParams()
  const navigate = useNavigate()

  const [country, setCountry] = useState(null)
  const [borderCountries, setBorderCountries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCountry()
  }, [name])

  async function fetchCountry() {
    setLoading(true)
    setCountry(null)
    setBorderCountries([])

    // Fetch the country by name
    const response = await fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
    const data = await response.json()
    const countryData = data[0]
    setCountry(countryData)

    // If the country has borders, fetch their names
    if (countryData.borders && countryData.borders.length > 0) {
      const codes = countryData.borders.join(',')
      const borderResponse = await fetch(`https://restcountries.com/v3.1/alpha?codes=${codes}`)
      const borderData = await borderResponse.json()
      setBorderCountries(borderData)
    }

    setLoading(false)
  }

  if (loading) {
    return (
      <div className="countrypage">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <p className="loading-text">Loading...</p>
      </div>
    )
  }

  if (!country) {
    return (
      <div className="countrypage">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <p>Country not found.</p>
      </div>
    )
  }

  // Get data from the country object
  const countryName = country.name.common
  const nativeName = country.name.nativeName
    ? Object.values(country.name.nativeName)[0].common
    : countryName
  const population = country.population.toLocaleString()
  const region = country.region
  const subregion = country.subregion || 'N/A'
  const capital = country.capital ? country.capital[0] : 'N/A'
  const flag = country.flags.svg
  const tld = country.tld ? country.tld[0] : 'N/A'
  const currencies = country.currencies
    ? Object.values(country.currencies).map((c) => c.name).join(', ')
    : 'N/A'
  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : 'N/A'

  return (
    <div className="countrypage">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

      <div className="countrypage-content">
        {/* Flag */}
        <img className="countrypage-flag" src={flag} alt={countryName} />

        {/* Info */}
        <div className="countrypage-info">
          <h1 className="countrypage-name">{countryName}</h1>

          <div className="countrypage-details">
            <div>
              <p><strong>Native Name:</strong> {nativeName}</p>
              <p><strong>Population:</strong> {population}</p>
              <p><strong>Region:</strong> {region}</p>
              <p><strong>Sub Region:</strong> {subregion}</p>
              <p><strong>Capital:</strong> {capital}</p>
            </div>
            <div>
              <p><strong>Top Level Domain:</strong> {tld}</p>
              <p><strong>Currencies:</strong> {currencies}</p>
              <p><strong>Languages:</strong> {languages}</p>
            </div>
          </div>

          {/* Border countries */}
          {borderCountries.length > 0 && (
            <div className="countrypage-borders">
              <strong>Border Countries:</strong>
              <div className="border-list">
                {borderCountries.map((bc) => (
                  <Link key={bc.cca3} to={`/${bc.name.common}`} className="border-tag">
                    {bc.name.common}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CountryPage
