"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ContextApi = createContext();
const localstorage = "localstorage";

const ContextProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        const token = localStorage.getItem(localstorage);
        fetch("http://localhost:5000/api/user/verify", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        }).then(res => res.json()).then(data => {
            if (data.message === "Unauthorized") {
                setUser(null);
            } else {
                setUser(data);
            }
        }).finally(() => {
            setIsLoading(false);
        });
    }, []);

    const login = async (email, password) => {
        setIsLoading(true);
        const response = await fetch("http://localhost:5000/api/user/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem(localstorage, data.token);
            setUser(data);
        } else {
            setUser(null);
        }
        setIsLoading(false);
    }

    const logout = async () => {
        setIsLoading(true);
        const response = await fetch("http://localhost:5000/api/user/logout", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem(localstorage)}`
            }
        });
        if (response.ok) {
            localStorage.removeItem(localstorage);
            setUser(null);
        } else {
            setUser(null);
        }
        setIsLoading(false);
    }

    return (
        <ContextApi.Provider value={{ user, isLoading, login, logout }}>
            {children}
        </ContextApi.Provider>
    )
}

const useContextApi = () => {
    return useContext(ContextApi);
}

export { ContextProvider, useContextApi };