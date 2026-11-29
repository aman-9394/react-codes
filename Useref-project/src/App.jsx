import React from 'react'
import Card from './Components/Card'
import './App.css'
function App() {
  return (
    <div style={{display:"flex", gap:"20px"}}>
      <Card/>
      <Card title="Demon slayer" img="https://m.media-amazon.com/images/S/pv-target-images/bb2f31957565554a6824804fe73effa89fb8bbaeb0ba91fcdde2f35575709ff3._SX1080_FMjpg_.jpg" heading="this anime is very popular and famous"/>
      <Card title="Dragon Ball" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTduzzsPSWPRtoQOini80nVG7AvGi8mLUczUV4wBS026A&s=10" heading="dragon ball ka next season pta nhi kab aayega"/>
    </div>
  )
}

export default App