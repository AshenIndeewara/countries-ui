import React from "react";

function CountryModal({ country, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>

        <button className="modal-close" onClick={onClose} title="Close">✕</button>

        <img
          className="modal-flag"
          src={country.flag}
          alt={`${country.name} flag`}
        />

        <h2 className="modal-country-name">{country.name}</h2>

        <div className="modal-details">
          <div className="detail-row">
            <span className="detail-label">Capital</span>
            <span className="detail-value">{country.capital || "—"}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Region</span>
            <span className="detail-value">{country.region || "—"}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Population</span>
            <span className="detail-value">{country.population.toLocaleString()}</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CountryModal;