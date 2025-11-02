import React from "react";

export default function TravelCard({ item }) {
  return (
    <div className="card">
      <img className="card-img" src={item.img} alt={item.title} />
      <div className="card-content">
        <div className="card-meta">
          <span className="pin">📍</span>
          <span className="country">{item.country}</span>
          <a className="maps" href={item.mapsLink} target="_blank" rel="noreferrer">View on Google Maps</a>
        </div>

        <h2 className="title">{item.title}</h2>
        <p className="dates">{item.dates}</p>
        <p className="desc">{item.description}</p>
      </div>
    </div>
  );
}
