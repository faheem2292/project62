import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className="bg-black text-white flex justify-end items-center h-16 w-full px-4 mt-0 flex gap-4 mr-10 ">
        <Link href="/about"  px-5 py-2 rounded-lg>
          About Me
        </Link>
        <Link href="/contact" px-5 py-2 rounded-lg>
          Contact
        </Link>
      </div>
  )
}

export default Navbar