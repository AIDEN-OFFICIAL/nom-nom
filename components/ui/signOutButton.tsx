"use client"
import { signOut } from 'next-auth/react'
import { Button } from './button'
export const SignoutButton = () => {
  return (
              <Button onClick={()=>signOut()} className='bg-amber-600'>SignOut</Button>
  )
}
