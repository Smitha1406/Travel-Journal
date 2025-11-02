import React from "react";
import TravelCard from "./TravelCard";
import { travels } from "./data";

export default function App() {
  return (
    <div className="page">
      {/* Header */}
      <header className="topbar" style={{ textAlign: "center" }}>
        <div className="topbar-inner">
          <div className="logo" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
            <span className="logo-icon">🌍</span>
            <span className="logo-text">my travel journal.</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container">
        {travels.map((t) => (
          <TravelCard key={t.id} item={t} />
        ))}
      </main>
    </div>
  );
}
