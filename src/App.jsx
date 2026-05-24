import Stopwatch from"./components/Stopwatch";
import Timer from "./components/Timer";

import './App.css'

function App() {
  

  return (
    <>
    <div className="app">
      <h1>Stopwatch and Timer</h1>
      <div className="container">
        <Stopwatch/>
        <Timer/>
      </div>
    </div>
     
    </>
  )
}

export default App
