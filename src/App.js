import React, { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://20.244.56.144/evaluation-service/logs")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (

    <div>
      <h1>Shortener Web App</h1>
      <fieldset>
      <legend>URLs List :</legend>
      <a  href="#url1">URL 1</a><br></br><br></br>
      <a href="#url2">URL 2</a><br></br><br></br>
      <a href="#url3">URL 3</a><br></br>
      </fieldset>
      <hr></hr>
    </div>
  );
}

export default App;
