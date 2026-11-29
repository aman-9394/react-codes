import React from 'react'
import { memo } from 'react';
import { useMemo } from 'react';
import { useState } from 'react';

function UseMemoTask() {
    console.log("i am use memo");
    
    let [count, setcount] = useState(1);
    let [c, setc] = useState(0)
    let calculate = function (n) {
        for (let i = 1; i < 100000000; i++) {
            n = n + i
        }
        return n
    }
    // let expensivecalculation = calculate(count)
    let expensivecalculation = useMemo(() => calculate(count), [count])
    return (
        <div>
            <p>{c}</p>
            <button onClick={() => setc(c + 1)}>click me</button>
            <p>{count}</p>
            <button onClick={() => setcount(count + 1)}>click</button>
            <p>expensivecalculation : {expensivecalculation}</p>
            UseMemoTask</div>
    )
}

export default memo(UseMemoTask)