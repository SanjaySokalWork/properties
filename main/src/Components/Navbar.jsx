"use client";
import React from 'react'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'

const Navbar = () => {
    const router = useRouter();
    return (
        <div className='flex justify-between items-center p-4 border-b border-gray-200'>
            <h1 onClick={() => router.push('/')} className='text-2xl font-bold cursor-pointer'>Property</h1>
            <div className='flex items-center gap-4'>
                <Button variant='outline' className={"cursor-pointer"} onClick={() => router.push('/dashboard/add')}>Add Property</Button>
            </div>
        </div>
    )
}

export default Navbar