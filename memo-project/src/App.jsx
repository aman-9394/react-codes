import React from 'react'
import Memotask from './components/Memotask'
import UseMemoTask from './components/UseMemoTask';
import CallbackTask from './components/CallbackTask';
import { useState } from 'react';
import { useCallback } from 'react';
import Taskmemo from './practicecomponents/Taskmemo';
import Taskusememo from './practicecomponents/Taskusememo';
import Taskcallback from './practicecomponents/Taskcallback';

function App() {
  console.log("hi app");
  let [cart, setcart] = useState(1)
  let [todo, settodo] = useState(["sum"])
  let [inp, addinp] = useState("")
  // function cartchanger() {
  //   setcart(cart + 1)
  // }
  let cartchanger = useCallback(function () {
    setcart(cart + 1)
  }, [cart])
  return (
    <>
    <Taskmemo value="hii memo"/>
    <Taskusememo/>
      {/* /* <Memotask value="hello" /> */}
      {/* <UseMemoTask />  */}
      <br />
      <Taskcallback cart={cart} cartchanger={cartchanger} />
      <br />
      <button onClick={() => { settodo([...todo, inp]) }}>add todo</button>
      <input type="text" value={inp} onChange={(e) => { addinp ( e.target.value) }}/>
      {
        todo.map((v, k) => {
          // console.log("i am  todo");

          return <p key={k}>{v}</p>
        })
      }
    </>
  )
}

export default App