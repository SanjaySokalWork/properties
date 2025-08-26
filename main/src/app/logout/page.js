"use client";

import { useContextApi } from "@/Context/ContextApi";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Logout() {
    const { logout } = useContextApi();
    const router = useRouter();

    useEffect(() => {
        logout();
        router.push("/");
    }, []);

    return (
        <div>
            <h1>Logout</h1>
        </div>
    )
}