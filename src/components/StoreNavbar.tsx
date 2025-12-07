"use client"

import { useUser } from '@clerk/nextjs';
import Image from 'next/image';
import Link from 'next/link'
import React from 'react'

const StoreNavbar = () => {
  const { user } = useUser();

  return (
    <div className='flex items-center justify-between px-12 py-3 border-b border-slate-200 transition-all'>
      <Link href={'/'}>
        <h1 className='text-4xl font-semibold text-slate-700'>
          gocart<span className='text-green-600 text-5xl leading-0'>.</span>
        </h1>
      </Link>

      <div className="flex items-center gap-3">
        <p>Hi {user?.firstName}</p>

        {user?.imageUrl && (
          <Image
            className='rounded-full'
            width={28}
            height={28}
            src={user.imageUrl}
            alt={`${user.firstName}'s avatar`}
          />
        )}
      </div>
    </div>
  )
}

export default StoreNavbar;
