import {HashRouter as Router, Routes, Route} from 'react-router-dom';
import { HomePage } from './pages/home.jsx';
import { AlgorithmPage } from './pages/AlgoPage.jsx';
import { IndividualAlgorithm } from './pages/IndividualAlgo.jsx';
import { DataStructuresPage } from './pages/Structure.jsx';
import { IndividualStruct } from './pages/IndividualStruct.jsx';
import {DataPatternsPage} from './pages/Patterns.jsx';
import {IndividualPatterns} from './pages/IndividualPatterns.jsx';

//MAIN APPLICATION FILE (HTML)
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/algorithm" element={<AlgorithmPage />} />
        <Route path="/algorithm/:algoKey" element={<IndividualAlgorithm />} />
        <Route path="/data-structures" element={<DataStructuresPage />} />
        <Route path="/data-structures/:structKey" element={<IndividualStruct />} />
        <Route path="/data-design-patterns" element={<DataPatternsPage />} />
        <Route path="/data-design-patterns/:patternKey" element={<IndividualPatterns />} />
      </Routes>
    </Router>
  );
}

export default App;