import React from 'react'
import { memo } from 'react';

function CallbackTask(props) {
    console.log("i am callback");
    
  return (
    <div>
        i am usecallback
        {props.cart}
        <button onClick={props.cartchanger}>change cart</button>
    </div>

  )
}

export default memo(CallbackTask)