import { useEffect, useState } from 'react';

function App() {
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/health")
      .then(res => res.json())
      .then(data => setStatus(data.status));
  }, []);

  return (
    <div className="App">
      <h1>Backend Status: {status}</h1>
    </div>
  );
}

export default App;
