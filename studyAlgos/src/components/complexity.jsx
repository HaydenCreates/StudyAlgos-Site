//template for all of the algorithms to display the time and space complexity of the algorithm
const complexity  = (props) => {
    return(
    <div>

        <h3>Time Complexity: {props.timeComplexity}</h3>
        <h3>Space Complexity: {props.spaceComplexity}</h3>
      
    </div>
    );
};

//have to export the component with a different name than the file name, otherwise it will throw an error
export { complexity as Complexity };