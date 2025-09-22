import React from "react";
import Link from "next/link";

const Contact = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-green-400 to-blue-500 text-white text-center p-6">
      <h1 className="text-4xl font-bold">Contact Me</h1>
      <p className="mt-4">Feel free to reach out via email:</p>

      <a
        href="mailto:alexdeveloper@example.com"
        className="mt-4 inline-block bg-white text-blue-600 px-5 py-2 rounded-lg shadow hover:bg-gray-200"
      >
        alexdeveloper@example.com
      </a>

      <Link href="/" className="mt-6 bg-white text-green-700 px-5 py-2 rounded-lg shadow hover:bg-gray-200">
        ⬅ Back to Home
      </Link>
    </div>
  );
};

export default Contact;
