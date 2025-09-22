import React from "react";
import Link from "next/link";

const About = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center p-6">
      <h1 className="text-4xl font-bold">About Me</h1>
      <p className="mt-4 max-w-xl">
        I'm a web developer with experience in Next.js, React, and Tailwind CSS. 
        I enjoy creating user-friendly and efficient websites.
      </p>

      <Link href="/" className="mt-6 bg-white text-purple-700 px-5 py-2 rounded-lg shadow hover:bg-gray-200">
        ⬅ Back to Home
      </Link>
    </div>
  );
};

export default About;
