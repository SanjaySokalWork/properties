"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default function Property() {
    const { id } = useParams();
    const [property, setProperty] = useState(null);

    useEffect(() => {
        const getProperty = async () => {
            const response = await fetch(`http://localhost:5000/api/properties/${id}/`)
            const data = await response.json();
            console.log(data);
            setProperty(data)
        }
        getProperty();
    }, [id])

    if (!property) {
        return <div>Loading...</div>
    }

    return (
        <div className="w-full mt-10">
            <Card className="w-full">
                <img src={property.image} alt={property.name} className="w-full h-40 object-cover" />
                <CardHeader>
                    <CardTitle>{property.name}</CardTitle>
                    <CardDescription>{property.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-gray-500">Price: {property.price}</p>
                    <p className="text-sm text-gray-500">Location: {property.location}</p>
                </CardContent>
            </Card>
        </div>
    )
}