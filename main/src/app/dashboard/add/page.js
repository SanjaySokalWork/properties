"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Add() {
    const router = useRouter();
    const [data, setData] = useState({
        title: "",
        description: "",
        price: "",
        location: "",
        image: "",
    });

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("http://localhost:5000/api/properties/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(data),
        })
            .then(res => res.json())
            .then(data => {
                router.push("/dashboard");
                setData({
                    title: "",
                    description: "",
                    price: "",
                    location: "",
                    image: "",
                })
            })
            .catch(err => console.log(err));
    }


    return (
        <div className="w-full mt-10">
            <h1>Add</h1>
            <form className="flex flex-col gap-4 w-1/2 mx-auto" onSubmit={handleSubmit}>
                <input type="text" className="border-2 border-gray-300 rounded-md p-2" name="title" value={data.title} onChange={handleChange} placeholder="Title" />
                <input type="text" className="border-2 border-gray-300 rounded-md p-2" name="description" value={data.description} onChange={handleChange} placeholder="Description" />
                <input type="number" className="border-2 border-gray-300 rounded-md p-2" name="price" value={data.price} onChange={handleChange} placeholder="Price" />
                <input type="text" className="border-2 border-gray-300 rounded-md p-2" name="location" value={data.location} onChange={handleChange} placeholder="Location" />
                <input type="url" className="border-2 border-gray-300 rounded-md p-2" name="image" value={data.image} onChange={handleChange} placeholder="Image URL" />
                <Button className="cursor-pointer" type="submit">Add</Button>
            </form>
        </div>
    )
}