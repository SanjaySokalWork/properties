"use client";
import React, { useState } from 'react'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useContextApi } from "@/Context/ContextApi";
import { useRouter } from "next/navigation";

const Login = () => {
    const [data, setData] = useState({
        email: "",
        password: "",
    });

    const { login, isLoading, user } = useContextApi();
    const router = useRouter();

    if (isLoading) {
        return <div>Loading...</div>
    }

    if (user) {
        router.push("/dashboard");
    }

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        login(data.email, data.password);
        router.push("/dashboard");
    }

    return (
        <div className="w-[350px] mt-10 mx-auto">
            <form onSubmit={handleSubmit}>
                <Card>
                    <CardHeader>
                        <CardTitle>Login</CardTitle>
                        <CardDescription>Login to your account</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Input type="email" className="mb-4" placeholder="Email" name="email" required onChange={handleChange} />
                        <Input type="password" placeholder="Password" name="password" required onChange={handleChange} />
                    </CardContent>
                    <CardFooter>
                        <Button className="cursor-pointer">Login</Button>
                    </CardFooter>
                </Card>
            </form>
        </div>
    )
}

export default Login