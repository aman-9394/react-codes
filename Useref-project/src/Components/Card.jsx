import React, { useRef } from 'react'

function Card({title="National Birds",heading="this bird is very beautiful rare and gandi",img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkOL1AnplpBdsTi8FwuB9XygcAg5E6Og8JBCREBTg8cUggh10gEqM3o-Y_&s=10" }) {
    let cardchange= useRef()
    function colorchanger(){
        let color = Math.round(Math.random()*1000000)
        cardchange.current.style.background = `#${color}`

    }
  return (
    <div ref={cardchange} style={{width:"280px",border:"2px solid black",padding:"12px"}}>
        <div>
        <img src={img} alt=""  style={{width:"250px",height:"150px"}}/>
        </div>

        <div style={{color:"white"}}>
            <h1>{title}</h1>
            <h2>{heading}</h2>
            <p>Nostrum magni nihil voluptatum obcaecati doloremque vero provident delectus autem praesentium explicabo.</p>
            <button>buy now</button>
            <button onClick={colorchanger}>color</button>

        </div>
    </div>
  )
}

export default Card