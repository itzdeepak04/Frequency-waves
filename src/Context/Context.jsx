import { createContext, useContext, useState, useEffect } from "react";
import { useCustomHook } from "../utils/CustomHook.jsx";
const frequencyContext = createContext();

export function FrequencyWrapper({ children }) {
    const [val, setVal] = useState({ data: [], running: false, second:0, min:20, max:50 });

    useEffect(() => {
        let timer;
        if (val.running) {
            timer = setInterval(() => {
                setVal(prev => {
                    const updatedSecond=prev.second+1;
                    const updatedData = [...prev.data, useCustomHook(val.min,val.max)];

                    return {
                        ...prev,
                        second:updatedSecond,
                        data: updatedData.length > 50 ? updatedData.slice(updatedData.length - 50): updatedData
                    };
                });

            }, 1000);
        }
        return () => {
            clearInterval(timer);
        }
    }, [val.running]);
    return (
        <>
            <frequencyContext.Provider value={[val, setVal]}>
                {children}
            </frequencyContext.Provider>
        </>
    )
}

export function useFrequencyContext() {
    return useContext(frequencyContext);
}