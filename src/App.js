import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search,setsearch]=useState("")

  useEffect(() => {
    fetch("https://countries-search-data-prod-812920491762.asia-south1.run.app/countries")
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredCountries = countries.filter((country) =>
    country.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <input type = "text" placeholder="Search for Countries..." value={search} onChange={(e)=>setsearch(e.target.value)}></input>
      <div className="countriesContainer">
        {filteredCountries.map((country) => (
          <div className="countryCard">
            <img
              src={country.png}
              alt={country.common}
              className="flagImage"
            />
            <p className="countryName">{country.common}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
