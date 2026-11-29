import React from 'react'

function Taskcallback(props) {
  return (
    <div>
        i am usecallback
        {props.cart}
        <button onClick={props.cartchanger}>change cart</button>
    </div>
  )
}

export default Taskcallback