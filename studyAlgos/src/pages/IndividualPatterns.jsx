import { Link, useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react'; //

export function IndividualPatterns() {
  
  return (
    <div>
     
      <Link to="/data-design-patterns" className="back-link">Back to Pattern List</Link>
    </div>
  );
}