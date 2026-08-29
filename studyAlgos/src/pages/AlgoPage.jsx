import data from "../data/basicAlgo.json";
import { Link } from "react-router-dom";
import "../css/AlgoPage.css";

export function AlgorithmPage() {
  return (
    <div className="algorithm-page">
      <div className="algorithm-page__header">
        <h1>Algorithm Page</h1>
        <h2>Select your algorithm:</h2>
      </div>

      <div className="algorithm-grid">
        {/* Render algorithm cards dynamically based on the data from basicAlgo.json */}
        {Object.keys(data).map((key) => (
          // Render a card for each algorithm with a link to its individual page, key is 
          <Link to={`/algorithm/${key}`} key={key} className="algo-card">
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