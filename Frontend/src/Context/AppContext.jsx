
import { createContext, useContext, useCallback,useState,useEffect } from "react";
import api from "../Services/api.js";
import { initialData } from "./appState.js";

const AppContext = createContext();
export const useApp = () =>useContext(AppContext);
const text = (e) => {
   return e.response?.data?.message || "Server error not reaching to server";
}

export function AppProvider({children}){
    const [data, setData] = useState(initialData);
    const [error, setError] = useState('');

    const load = useCallback(async(key,url,params)=>{
        try{
            const res = await api.get(url, {params});
            setData((d) =>({
                ...d, [key]:res.data
            }) )
        }catch(e){
            setError(text(e));
        }
    },[]);

    const send = useCallback(async (method,url,body)=>{
        setError('');
        try{
            return (
                await api ({
                    method, url, data:body
                })
            ).data;
        }catch(e) {
            setError(text(e));
            return null;
        }
    }, [])
    return <AppContext.Provider value={{
        ...data,
        error,
        setError,
        load,
        send
    }}>{children}</AppContext.Provider>
}

export function useLoad(key, url){
    const app  = useApp();
    useEffect(()=>{
        app.load(key,url);
    }, [app.load, key, url]);
    return app;
}