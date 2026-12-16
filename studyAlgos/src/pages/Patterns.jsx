import { Link } from "react-router-dom";
import data from "../data/Patterns.json";
import "../css/AlgoPage.css";

export function DataPatternsPage() {
  return (
    <div className="algorithm-page">
      <div className="algorithm-page__header">
        <h1>Data Design Patterns</h1>
        <h2>Select a pattern:</h2>
      </div>

      <div className="algorithm-grid">
        {Object.keys(data).map((key) => (
          <Link to={`/data-design-patterns/${key}`} key={key} className="algo-card">
            <div className="algo-card__header">
              <span className="algo-card__name">{data[key].name}</span>
              <span className="algo-card__arrow">→</span>
            </div>
            <p className="algo-card__description">{data[key].description}</p>
            <div className="algo-card__meta">
              <div>
                <span className="label">Time</span>
                <strong>{data[key].timeComplexity || "Varies"}</strong>
              </div>
              <div>
                <span className="label">Space</span>
                <strong>{data[key].spaceComplexity || "Varies"}</strong>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Link to="/" className="back-link">Back to Home</Link>
    </div>
  );
}