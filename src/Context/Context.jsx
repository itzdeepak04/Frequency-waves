import { createContext, useContext, useState, useEffect } from "react";
import { CustomHook } from "../utils/CustomHook.jsx";
const frequencyContext = createContext();

export function FrequencyWrapper({ children }) {
    const [val, setVal] = useState({ data: [], running: false, second:0 });

    useEffect(() => {
        let timer;
        if (val.running) {
            timer = setInterval(() => {
                setVal(prev => {
                    const updatedSecond=prev.second+1;
                    const updatedData = [...prev.data, CustomHook()];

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