import { Link, useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import data from '../data/Patterns.json';
import '../css/AlgoPage.css';

export function IndividualPatterns() {
  const { patternKey } = useParams();
  const pattern = data[patternKey];

  if (!pattern) {
    return (
      <div className="algorithm-page detail-page">
        <h1>Pattern Not Found</h1>
        <Link to="/data-design-patterns" className="back-link">Back to Patterns</Link>
      </div>
    );
  }

  return (
    <div className="algorithm-page detail-page">
      <div className="detail-card">
        <p className="detail-label">Data Design Pattern</p>
        <h1>{pattern.name}</h1>
        <p className="detail-description">{pattern.description}</p>

        <div className="detail-metrics">
          <div>
            <span className="label">Time Complexity</span>
            <strong>{pattern.timeComplexity || 'Varies'}</strong>
          </div>
          <div>
            <span className="label">Space Complexity</span>
            <strong>{pattern.spaceComplexity || 'Varies'}</strong>
          </div>
        </div>

        <div className="detail-code-editor">
          <p className="detail-label">Example Code</p>
          <Editor
            height="320px"
            defaultLanguage="javascript"
            defaultValue={pattern.code || ''}
            theme="vs-dark"
            options={{ readOnly: true, fontSize: 14, minimap: { enabled: false }, automaticLayout: true }}
          />
        </div>

        <div className="detailed-metrics">
          <p className="detail-label">Written Explanation</p>
          <p className="detail-description">{pattern.written}</p>
        </div>

        <div className="adv-dis">
          <p className="detail-label">Advantages</p>
          <ul>{pattern.advantages?.map((item, index) => <li key={index}>{item}</li>)}</ul>
          <p className="detail-label">Disadvantages</p>
          <ul>{pattern.disadvantages?.map((item, index) => <li key={index}>{item}</li>)}</ul>
        </div>

        <div className="applications">
          <p className="detail-label">Applications</p>
          <ul>{pattern.applications?.map((item, index) => <li key={index}>{item}</li>)}</ul>
        </div>
      </div>

      <Link to="/data-design-patterns" className="back-link">Back to Pattern List</Link>
    </div>
  );
}