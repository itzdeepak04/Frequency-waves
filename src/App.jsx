import React, { useEffect } from 'react'
import Body from './Components/Body.jsx';

function App() {
  function newFreq()
{
  let data= Math.trunc(Math.random()*(20-10+1))+10;
  return data;
}
  useEffect(()=>{
    setInterval(()=>{
      // console.log(newFreq());
    },1000)
  },[])
  return (
    <>
    <Body/>
    </>
  )
}

export default App;