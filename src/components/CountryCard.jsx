import { Link } from 'react-router-dom'
import './CountryCard.css'

function CountryCard({ country }) {
  const name = country.name.common
  const population = country.population.toLocaleString()
  const region = country.region
  const capital = country.capital ? country.capital[0] : 'N/A'
  const flag = country.flags.svg

  return (
    <Link to={`/${name}`} className="card">
      <img className="card-flag" src={flag} alt={name} />
      <div className="card-info">
        <h2 className="card-name">{name}</h2>
        <p><strong>Population:</strong> {population}</p>
        <p><strong>Region:</strong> {region}</p>
        <p><strong>Capital:</strong> {capital}</p>
      </div>
    </Link>
  )
}

export default CountryCard
