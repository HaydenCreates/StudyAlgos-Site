import { Link, useParams } from 'react-router-dom';
import data from '../data/Algos.json';
import '../css/AlgoPage.css';
import React, { useState, useRef } from 'react';
import Editor from '@monaco-editor/react'; //

export function IndividualAlgorithm() {
  const { algoKey } = useParams();
  const algorithm = data[algoKey];
  const [code, setCode] = useState(algorithm?.code || ''); //for non-user code editor
  const [userCode, setUserCode] = useState(''); // State to hold user code
  const [clickValue, setClickValue] = useState('hidden'); // State to track button click value

  // Check if the algorithm exists
  if (!algorithm) {
    return (
      <div className="algorithm-page detail-page">
        <h1>Algorithm Not Found</h1>
        <Link to="/algorithm" className="back-link">Back to Algorithms</Link>
      </div>
    );
  }

  //handle button click
  function handleClick(value) {
    setClickValue(value);
  }

  // Function to conditionally render the code editor or hidden message
  function hideCode() {
    if(clickValue !== 'hidden') {
      return (
        // Code Editor Section
        <div className="detail-code-editor">
          <p className="detail-label">Code</p>
          <button className="show-btn" onClick={() => handleClick('hidden')}>Hide Code</button>
          <Editor
            height="400px"
            width="100%"
            defaultLanguage="java"
            defaultValue={code}
            theme="vs-dark" 
            options={{
              fontSize: 14,
              minimap: { enabled: false }, 
              automaticLayout: true,
            }}
          />
        </div>
      )
    }else {
      return (
        <div className="detail-code-editor">
          <p className="detail-label">Code</p>
          <p>Code is hidden. Click the button to show it.</p>
          <button className="hidden-button" onClick={() => handleClick('show')}>Show Code</button>
        </div>
      )
    }
  
  }
  
  // Define structural test cases
  const [testCases, setTestCases] = useState([
    { id: 1, input: "[7, 2, 15, 11]", expected: "[2, 7, 11, 15]" },
    { id: 2, input: "[3, 2, 4]", expected: "[2, 3, 4]" }
  ]);
  const [results, setResults] = useState({});

 function handleUserCodeChange(value) {
    setUserCode(value || '');
  }

  const runTestCases = async () => {
    const updatedResults = {};

    for (const tc of testCases) {
      try {
        let code = userCode; // Use the user's code for execution
        //setOutput(''); // Clear previous output2
        JSON.stringify(tc.input); // Ensure input is a string representation of the array

        const input = JSON.parse(tc.input); // Get the input part of the array at each index
        code += `\n ${algorithm.className}(${JSON.stringify(input)});`; // Append the function call with the input to the user's code
        // ^ need to ensure the function name matches the user's implementation
        
        const outputs = new Function(code)(); // Execute the user's code

        //check if the output is undefined or matches the expected output
        if(outputs === undefined) {
          updatedResults[tc.id] = { passed: false, actual: 'No output returned' };
          continue;
        }else if (outputs.toString() === JSON.parse(tc.expected).toString()) {
          updatedResults[tc.id] = { passed: true, actual: outputs };
        } else {
          updatedResults[tc.id] = { passed: false, actual: outputs };
        }

      } catch (error) {
        updatedResults[tc.id] = { passed: false, actual: error.message };
      }
    }
    setResults(updatedResults);
  };

  //function for the tip - max of 3 hints
  const [tipVisible, setVisibility] = useState([{tip1: false, message: "Try to think about how you can compare adjacent elements in the array."}, {tip2: false, message: "Remember to swap elements if they are in the wrong order."}, {tip3: false, message: "Make sure your loop conditions are correct to avoid infinite loops."}]); 
  
  //gets the index through the preset paramemeter and toggles the visibility of the tip at that index
  function handleTipClick(index) {
    if(index >= 0 && index < tipVisible.length) {
      setVisibility(prevState => {
        const newState = [...prevState]; // gets
        newState[index] = { [`tip${index + 1}`]: !newState[index][`tip${index + 1}`], message: newState[index].message }; //need to have the message preserved when toggling visibility
        console.log(`Tip ${index + 1} visibility:`, newState[index][`tip${index + 1}`]);
        return newState;
      })
    }
  }

  return (
    <div className="algorithm-page detail-page">
      <div className="detail-card">
        <p className="detail-label">Algorithm</p>
        <h1>{algorithm.name}</h1>
        <p className="detail-description">{algorithm.description}</p>

        <div className="detail-metrics">
          <div>
            <span className="label">Time Complexity</span>
            <strong>{algorithm.timeComplexity || 'Varies'}</strong>
          </div>
          <div>
            <span className="label">Space Complexity</span>
            <strong>{algorithm.spaceComplexity || 'Varies'}</strong>
          </div>
          <div>
            <span className="label">Auxiliary Space</span>
            <strong>{algorithm.auxiliarySpace || 'Varies'}</strong>
          </div>
        </div>
        
        <div className="editor-layout">
          {hideCode()} {/* Render the code editor or hidden message based on clickValue */}

          {/*Main editor for userto write code*/}
          <div className="detail-code-editor">
              <p className="detail-label">Your Solution</p>
              <p>Write your solution here:</p>
              <Editor
                height="400px"
                width="100%"
                defaultLanguage="java"
                defaultValue=""
                theme="vs-dark"
                onChange={handleUserCodeChange} 
                options={{
                  fontSize: 14,
                  minimap: { enabled: false }, 
                  automaticLayout: true,
                }}
              />
              <button className="run-button" onClick={runTestCases}>Run Tests</button>
          </div>
        </div>

        <div className="test-cases">
                <h3>Test Cases</h3>
                {testCases.map((tc) => (
                  <div key={tc.id} className="test-case">
                    <p><strong>Input:</strong> {tc.input}</p>
                    <p><strong>Expected:</strong> {tc.expected}</p>
                    {results[tc.id] && (
                      <p style={{ color: results[tc.id].passed ? "green" : "red" }}>
                        {results[tc.id].passed ? "✅ Passed" : `❌ Failed (Got: ${results[tc.id].actual})`}
                      </p>
                    )}
                  </div>
                ))}
              </div>

        <div className= "tips">
          <p className="detail-label">Tips</p>
          {tipVisible.map((tip, index) => (
            <div key={index}>
              <button className="tip-button" onClick={() => handleTipClick(index)}>Tip {index + 1}</button>
              {tipVisible[index][`tip${index + 1}`] && (
                <p className="tip-message">{tipVisible[index].message}</p>
              )}
            </div>
          ))}
        </div>
        
        <div className= "detailed-metrics">
          <div className="written-exp">
            <p className="detail-label">Written Explanation</p>
            <p className="detail-description">{algorithm.written || "No written explanation available."}</p>
          </div>
        </div>
        
        <div className= "adv-dis">
          <p className="detail-label">Advantages and Disadvantages</p>
          <ul>
            {algorithm.advantages && algorithm.advantages.map((advantage, index) => (
              <li key={index}>{advantage}</li>
            ))}
            {algorithm.disadvantages && algorithm.disadvantages.map((disadvantage, index) => (
              <li key={index}>{disadvantage}</li>
            ))}
          </ul>
        </div>
        
        <div className= "applications">
          <p className="detail-label">Applications</p>
          <ul>
            {algorithm.applications && algorithm.applications.map((application, index) => (
              <li key={index}>{application}</li>
            ))}
          </ul>
        </div>

      </div>

      <Link to="/algorithm" className="back-link">Back to Algorithms</Link>
    </div>
  );
}