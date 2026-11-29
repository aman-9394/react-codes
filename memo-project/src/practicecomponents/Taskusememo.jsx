import React, { memo, useMemo, useState } from 'react'

function Taskusememo() {
    console.log("fir se mt chlna")
    let [count,setcount] = useState(1)
    let [value,setvalue] = useState(0)

    let sum = function (t) {
        for (let i = 1; i < 1078578950; i++) {
            t = t + i
        }
        return t
    }

    let calculation = useMemo(()=> sum(count),[count])

  return (
    <div> <p>{value}</p>
            <button onClick={() => setvalue(value + 1)}>click me</button>
            <p>{count}</p>
            <button onClick={() => setcount(count + 1)}>click</button>
            <p>calculation : {calculation}</p>
            TaskUseMemo</div>
  )
}

export default memo(Taskusememo)