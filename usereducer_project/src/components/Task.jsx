import React, { useReducer } from 'react'


function Task() {


    let reducer = (state, action) => {
        console.log(state, action);


        if (action.type == "add") {
            return state.map((player) => {
                if (player.id == action.id) {
                    return { ...player, score: player.score + 1 };
                } else {
                    return player
                }
            });
        }
        if (action.type == "sub") {
            return state.map((player) => {

                if (player.id == action.id && player.score > 0) {
                    return { ...player, score: player.score - 1 };
                }
                else {
                    return player
                }

            });

        }
        return state
    }
    let [player, dispatcher] = useReducer(reducer, [
        {
            id: 1,
            score: 0,
            name: "aman"

        },
        {
            id: 2,
            score: 0,
            name: "ainul"
        }
    ])

    return (
        <>
            {
                player.map((v, k) => {
                    // console.log(v, k)
                    return <div key={k} style={{ display: "flex", gap: "10px" }}>
                        <p>{v.name}</p>
                        <button onClick={() => dispatcher({ type: "add", id: v.id })}>+</button>
                        <p>{v.score}</p>
                        <button onClick={() => dispatcher({ type: "sub", id: v.id })}>-</button>
                    </div>


                })

            }

        </>
    )
}

export default Task