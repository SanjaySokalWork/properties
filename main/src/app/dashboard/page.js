"use client";

import { Button } from "@/Components/ui/button";
import { useContextApi } from "@/Context/ContextApi";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Dashboard() {
    const { user, isLoading } = useContextApi();
    const [properties, setProperties] = useState([]);
    const router = useRouter();
    if (isLoading) {
        return <div>Loading...</div>
    }

    fetch("http://localhost:5000/api/properties/").then(res => res.json()).then(data => setProperties(data));

    return (
        <div className="my-10 mb-20">
            <h1 className="text-2xl font-bold text-center mb-10">Properties</h1>

            <div className="grid grid-cols-12 gap-4">
                {properties.map((property, index) => (
                    <Card key={index} className="col-span-12 md:col-span-6 lg:col-span-4">
                        <img src={property.image} alt="Property" width={0} height={0} className="w-full h-40 object-cover" />
                        <CardHeader>
                            <CardTitle>{property.name}</CardTitle>
                            <CardDescription>{property.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-gray-500">Price: {property.price}</p>
                            <p className="text-sm text-gray-500">Location: {property.location}</p>
                        </CardContent>
                        <CardFooter>
                            <Button className="cursor-pointer" onClick={() => router.push(`/dashboard/${property._id}`)}>View</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}