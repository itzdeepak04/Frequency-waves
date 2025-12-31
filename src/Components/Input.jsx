import React, { useState } from 'react'
import { useFrequencyContext } from '../Context/Context';

function Input() {
    const [val, setVal] = useFrequencyContext();
    const [input, setInput] = useState({ minimum: '', maximum: '' });
    function handleData(e) {
        let name = e.target.name;
        let value = e.target.value;
        setInput({ ...input, [name]: value });
    }
    function handleSubmit(e) {
        if (!input.minimum || !input.maximum) {
            alert('Take minimum and maximum value')
        }
        else if (input.maximum <= input.minimum) {
            alert('Maximum value should be more than the minimum')
        }
        else {
            e.preventDefault();
            setVal(prev=>({ ...prev, min: Number(input.minimum), max: Number(input.maximum), data: [], running: false, second:0 }));
            setTimeout(()=>{
                setVal(prev=>({...prev,running:true}));
            })
            setInput({ minimum: '', maximum: '' });
        }
    }
    return (
        <>
                <div className='col-4 m-auto mt-3'>
                    <div className='card'>
                        <div className='card-body'>
                            <form onSubmit={handleSubmit}>
                                <input name='minimum' type="number" value={input.minimum} min={10} onChange={handleData} className='form-control mb-3' placeholder='Enter minimum value' />
                                <input name='maximum' type="number" value={input.maximum} max={100} onChange={handleData} className='form-control mb-3' placeholder='Enter maximum value' />
                                <button type='submit' className='btn btn-secondary'>Set</button>
                            </form>
                        </div>
                    </div>
                </div>
        </>
    )
}

export default Input;