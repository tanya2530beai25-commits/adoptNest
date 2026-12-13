// spinner shown while data is loading
function Loader(props) {
    return (
        <div className="loader-box">
            <div className="spinner"></div>
            <p>{props.text}</p>
        </div>
    );
}

export default Loader;
