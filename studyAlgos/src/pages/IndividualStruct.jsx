import {Link} from 'react-router-dom'; 

export function IndividualStruct() {
    return (
        <div className="individual-struct-page">
            <h1>Individual Data Structure Page</h1>
            <p>This is a placeholder for the individual data structure page.</p>
            <Link to="/data-structures" className="back-link">Back to Data Structures</Link>
        </div>
    );
}