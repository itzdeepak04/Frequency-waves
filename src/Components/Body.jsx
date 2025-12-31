import { useFrequencyContext } from '../Context/Context';
import Chart from './Chart.jsx';
function Body() {
    const [val,setVal]=useFrequencyContext(); 
    function handleStart()
    {
        setVal({...val,running:true});
    }

    function handleStop()
    {
        setVal({...val,running:false});
    }

    function handleReset()
    {
        setVal({...val,data:[],running:false});
    }
  return (
    <>
    <div className='border border-black w-25 p-3 d-flex justify-content-around m-auto mt-4'>
        <button className="btn btn-success" disabled={val.running} onClick={handleStart}>Start</button>
        <button className="btn btn-danger" disabled={!val.running} onClick={handleStop}>Stop</button>
        <button className="btn btn-primary" onClick={handleReset}>Reset</button>
    </div>
        <Chart/>
    </>
  )
}
export default Body;