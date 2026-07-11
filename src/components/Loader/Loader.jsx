import "./Loader.css";

function Loader() {
  return (
    <div className="loader">
      <div className="loader-content">
        <h1 className="loader-title">Web Dev🕸️</h1>

        <p className="loader-subtitle">
          Code • Chart • Crypto
        </p>

        <span className="loader-status">Initializing Portfolio...</span>
      </div>
    </div>
  );
}

export default Loader;
