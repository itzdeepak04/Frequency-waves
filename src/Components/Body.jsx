import { useFrequencyContext } from '../Context/Context';
import Average from './Average.jsx';
import Chart from './Chart.jsx';
import Input from './Input.jsx';
function Body() {
    const [val, setVal] = useFrequencyContext();
    function handleStart() {
        setVal({ ...val, running: true });
    }

    function handleStop() {
        setVal({ ...val, running: false });
    }

    function handleReset() {
        setVal({ ...val, data: [], running: false });
    }
    return (
        <>
            
                    <Input />
                    <div className='container-fluid border border-black p-3 w-25 d-flex justify-content-around align-items-center my-3'>
                    <button className="btn btn-success" disabled={val.running} onClick={handleStart}>Start</button>
                    <button className="btn btn-danger" disabled={!val.running} onClick={handleStop}>Stop</button>
                    <button className="btn btn-primary" onClick={handleReset}>Reset</button>
                </div>
                <Average/>
            <Chart />
        </>
    )
}
export default Body;