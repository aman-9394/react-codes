import React, { memo } from 'react'

function Taskmemo(props) {
    console.log("dubara chl ra h kya")
  return (
    
    <div>Taskmemo
        <p>{props.value}</p>
    </div>
  )
}

export default memo(Taskmemo)