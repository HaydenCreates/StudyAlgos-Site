//template component for all of the algorithms

const algoStateless = (props) => {
    return(
    <div>
        <h1>{props.name}</h1>

        <strong>{props.description}</strong>
        //code section component
    </div>
    );
};

//have to export the component with a different name than the file name, otherwise it will throw an error
export { algoStateless as Algo };