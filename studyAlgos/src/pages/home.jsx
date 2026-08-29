import {Link} from 'react-router-dom'; 

export function HomePage() {
  return (
    <div>
      <h1>Studying Algorithms</h1>
      <Link to="/algorithm">Go to Algorithm Page</Link>
      <h2> In Progress </h2>
      <h1> Link to Data Structures</h1>
      <h1> Link to Data Patterns</h1>
    </div>
  );
}