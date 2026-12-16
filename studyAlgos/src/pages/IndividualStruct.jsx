import { Link, useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import data from '../data/Structs.json';
import '../css/AlgoPage.css';

export function IndividualStruct() {
  const { structKey } = useParams();
  const structure = data[structKey];

  if (!structure) {
    return (
      <div className="algorithm-page detail-page">
        <h1>Data Structure Not Found</h1>
        <Link to="/data-structures" className="back-link">Back to Data Structures</Link>
      </div>
    );
  }

  return (
    <div className="algorithm-page detail-page">
      <div className="detail-card">
        <p className="detail-label">Data Structure</p>
        <h1>{structure.name}</h1>
        <p className="detail-description">{structure.description}</p>

        <div className="detail-metrics">
          <div>
            <span className="label">Time Complexity</span>
            <strong>{structure.timeComplexity || 'Varies'}</strong>
          </div>
          <div>
            <span className="label">Space Complexity</span>
            <strong>{structure.spaceComplexity || 'Varies'}</strong>
          </div>
        </div>

        <div className="detail-code-editor">
          <p className="detail-label">Example Code</p>
          <Editor
            height="320px"
            defaultLanguage="javascript"
            defaultValue={structure.code || ''}
            theme="vs-dark"
            options={{ readOnly: true, fontSize: 14, minimap: { enabled: false }, automaticLayout: true }}
          />
        </div>

        <div className="detailed-metrics">
          <p className="detail-label">Written Explanation</p>
          <p className="detail-description">{structure.written}</p>
        </div>

        <div className="adv-dis">
          <p className="detail-label">Advantages</p>
          <ul>{structure.advantages?.map((item, index) => <li key={index}>{item}</li>)}</ul>
          <p className="detail-label">Disadvantages</p>
          <ul>{structure.disadvantages?.map((item, index) => <li key={index}>{item}</li>)}</ul>
        </div>

        <div className="applications">
          <p className="detail-label">Applications</p>
          <ul>{structure.applications?.map((item, index) => <li key={index}>{item}</li>)}</ul>
        </div>
      </div>

      <Link to="/data-structures" className="back-link">Back to Data Structures</Link>
    </div>
  );
}