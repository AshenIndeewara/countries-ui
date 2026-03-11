import React, { useEffect, useState } from "react";
import CountriesTable from "./components/CountriesTable";
import CountryModal from "./components/CountryModal";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [query, setQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);

  useEffect(() => {
    fetchCountries();
  }, []);

  function fetchCountries() {
    fetch("http://localhost:8080/countries")
      .then(res => res.json())
      .then(data => setCountries(data));
  }

  function handleSearch(e) {
    const value = e.target.value;
    setQuery(value);

    if (value === "") {
      fetchCountries();
      return;
    }

    fetch(`http://localhost:8080/countries/search?q=${value}`)
      .then(res => res.json())
      .then(data => setCountries(data));
  }

  return (
    <div className="app-bg">
      <div className="container">

        {/* Header */}
        <div className="header">
          <div className="header-top">
            <div className="header-icon">🌍</div>
            <h1 className="app-title">Countries Explorer</h1>
          </div>
          <p className="app-subtitle">Browse and explore countries around the world</p>
        </div>

        {/* Search */}
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            className="search"
            placeholder="Search country..."
            value={query}
            onChange={handleSearch}
          />
        </div>

        {/* Results count */}
        <div className="results-count">
          <span className="count-pill">{countries.length}</span>
          <span>countries found</span>
        </div>

        {/* Table */}
        <CountriesTable
          countries={countries}
          onSelect={setSelectedCountry}
        />

        {/* Modal */}
        {selectedCountry &&
          <CountryModal
            country={selectedCountry}
            onClose={() => setSelectedCountry(null)}
          />
        }

      </div>
    </div>
  );
}

export default App;