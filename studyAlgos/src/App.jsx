import {HashRouter as Router, Routes, Route} from 'react-router-dom';
import { HomePage } from './pages/home.jsx';
import { AlgorithmPage } from './pages/AlgoPage.jsx';
import { IndividualAlgorithm } from './pages/IndividualAlgo.jsx';

//MAIN APPLICATION FILE (HTML)
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/algorithm" element={<AlgorithmPage />} />
        <Route path="/algorithm/:algoKey" element={<IndividualAlgorithm />} />
      </Routes>
    </Router>
  );
}

export default App;