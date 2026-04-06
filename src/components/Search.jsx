import './Search.css'

function Search({ searchText, setSearchText }) {
  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search for a country..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
    />
  )
}

export default Search
