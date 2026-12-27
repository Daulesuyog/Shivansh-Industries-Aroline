import { createContext, useContext, useState } from "react";
import api from "../Services/api.js";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({children}){
    const [user, setUser] = useState(() => {
        return JSON.parse(localStorage.getItem('user') || 'null')
    });

    async function login(email, password) {
        const {data} = await api.post('/auth/login', {email, password});
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
    }
    const logout = () =>{
        localStorage.clear();
        setUser(null);
    };

    return(
    <AuthContext.Provider value={{
        user,
        login,
        logout
    }}>
        {children}
    </AuthContext.Provider>
    );
}