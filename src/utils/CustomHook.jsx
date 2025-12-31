 export function useCustomHook(min,max) {
        let data = Math.trunc(Math.random() *(max-min+1))+min;
        return data;
    }