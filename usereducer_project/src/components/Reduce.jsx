import React, { useReducer, useState } from 'react'

function Reduce() {
    let [add, setadd] = useState("")
    let reduce = (state, action) => {

        if (action.type == "inc") {
            // if (add) {
            //     return state + parseInt(add)
            // }
            return state + parseInt(add || "1")
        }
        else if (action.type == "dec") {
            // if (add) {
            //     return state - parseInt(add)
            // }
            return state - parseInt(add || "1")
        }
        else if (action.type == "res") {
            return 0
        }
        else {
            return state
        }
    }
    let [aman, dispatch] = useReducer(reduce, 1)

    return (
        <div>
            <p>{aman}</p>
            <input
                type="text"
                value={add}
                 onChange={(e) => {
                    if (/^\d*$/.test(e.target.value)) {
                        setadd(e.target.value)
                    }
                }}
            />
            <button onClick={() => dispatch({ type: "inc" })}>increase</button>
            <button onClick={() => dispatch({ type: "dec" })}>decrease</button>
            <button onClick={() => dispatch({ type: "res" })}>reset</button>
        </div>
    )
}

export default Reduce