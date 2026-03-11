import React from "react";

function CountriesTable({ countries, onSelect }) {
  if (countries.length === 0) {
    return (
      <div className="table-wrapper">
        <div className="empty-state">
          <div className="empty-icon">🌐</div>
          <p>No countries found. Try a different search.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Flag</th>
            <th>Name</th>
            <th>Capital</th>
            <th>Region</th>
            <th>Population</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((c, index) => (
            <tr key={index} onClick={() => onSelect(c)}>
              <td className="flag-cell">
                <img src={c.flag} alt={`${c.name} flag`} />
              </td>
              <td className="country-name">{c.name}</td>
              <td>{c.capital}</td>
              <td>
                <span className="region-badge">{c.region}</span>
              </td>
              <td className="population-num">{c.population.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CountriesTable;