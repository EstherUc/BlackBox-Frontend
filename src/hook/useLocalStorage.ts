import { useState, useEffect } from "react";


function useLocalStorage<T>(key: string, initialValue: T) {

    //Recuperamos el valor guardado en localStorage
    const [value, setValue] = useState<T>(() => {

        const saved = localStorage.getItem(key);

        return saved ? (JSON.parse(saved) as T) : initialValue;
    });


    //Guardamos el valor cada vez que cambia
    useEffect(() => {

        localStorage.setItem(key, JSON.stringify(value));

    }, [key, value]);


    return [value, setValue] as const;
}

export default useLocalStorage;