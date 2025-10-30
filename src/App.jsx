import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './Components/Header'
import Card from './Components/Card'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const [country, setCountry] = useState(null);
  const [countryList, setCountryList] = useState([]);
  useEffect(() => {
    fetchData();
  }, [])
  function fetchData() {
    fetch(`https://restcountries.com/v3.1/name/canada`)
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setCountryList(data);
      })
    setCountry(countryList.at(40))
    console.log(country);
    console.log("bruh");
  }
  return (
    <>
      <Header />
      <Card props={country} />
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  )
}

export default App
