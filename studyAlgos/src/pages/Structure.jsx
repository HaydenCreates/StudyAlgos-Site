import { Link } from "react-router-dom";
export function DataStructuresPage() {
    return (
        <div className="data-structures-page">
            <h1>Data Structures Page</h1>
            <p>This is a placeholder for the data structures page.</p>
            <Link to="/" className="back-link">Back to Home</Link>
        </div>
    );
}