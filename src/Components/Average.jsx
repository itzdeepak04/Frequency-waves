import React, { useEffect, useState } from 'react'
import { useFrequencyContext } from '../Context/Context';

function Average() {
    const [val,setVal]=useFrequencyContext();
    const [average,setAverage]=useState(null);
    function findAverage()
    {
        let value=0;
        for(let i=val?.data?.length-5;i<val?.data?.length;i++)
        {
            value+=val.data[i];
        }
        setAverage(value/5);
    }
    useEffect(()=>{
        findAverage();
    }, [val])
  return (
    <>
    <h4 className='text-center'>Average of last 5 frequency is:  {average ? average : 0}</h4>
    </>
  )
}

export default Average;