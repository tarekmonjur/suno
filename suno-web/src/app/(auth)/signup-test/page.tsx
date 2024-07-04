import React from 'react';
import Link from 'next/link';
export default function () {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      {/* */}
      <div className="flex w-full max-w-4xl mx-auto shadow-lg rounded-lg bg-white">
        {/* */}
        <div
          className="w-1/2 p-8 flex flex-col items-center justify-between bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white
         rounded-lg"
        >
          <div className="min-h-[80%] min-w-[100%] flex flex-col justify-center items-center">
            <div className="text-3xl font-bold mb-4 bg-red-200 w-30 h-30 mt-60">
              Logo Name
            </div>
          </div>
          <p className="text-center font-light text-xs mb-5">
            Discover, stream, and create music. Join our community, explore new
            tracks, and download our app for seamless, on-the-go enjoyment!
          </p>
        </div>
        {/* */}

        {/* */}
        <div className="w-1/2 p-8 ">
          <h2 className="text-2xl text-neutral-950 mb-6 font-bold">Sign Up</h2>
          <form className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Username"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"
              >
                {/* Add your eye icon here */}
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold rounded-lg hover:bg-gradient-to-br focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Sign Up
            </button>
          </form>
          <div className="mt-6 flex items-center justify-center">
            <button className="flex items-center px-4 py-3 border border-gray-300 rounded-lg">
              <span className="text-gray-700 font-medium">
                Sign up with Google
              </span>
              <img
                src="https://res.cloudinary.com/eitlo-ali/image/upload/v1719760927/khdiqbwznoqew3wgth6c.webp"
                alt="Google Logo"
                className="h-6 w-6 mr-3"
              />
            </button>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/auth/signin"
              className="text-sm text-indigo-600 hover:underline"
            >
              Already havea an Account? Login in
            </Link>
          </div>
        </div>
        {/* */}
      </div>
      {/* */}
    </div>
  );
}
