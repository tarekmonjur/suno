'use client';

import Link from 'next/link';

export default function SignIn() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div className="flex w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg">
        <div className="w-1/2 p-8 flex flex-col items-center justify-center bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white">
          <div className="text-3xl font-bold mb-4">Logo Name</div>
          <div className="text-center text-lg">
            Discover, stream, and create music. Join our community, explore new
            tracks, and download our app for seamless, on-the-go enjoyment!
          </div>
        </div>
        <div className="w-1/2 p-8">
          <h2 className="text-2xl font-bold mb-6">Login</h2>
          <form className="space-y-6">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Username
              </label>
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"
                >
                  {/* Add your eye icon here */}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-900">
                  Remember me
                </label>
              </div>
              <div>
                <a href="#" className="text-sm text-indigo-600 hover:underline">
                  Forgot Password?
                </a>
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold rounded-lg hover:bg-gradient-to-br focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Login
            </button>
          </form>
          <div className="mt-6 flex items-center justify-center">
            <button className="flex items-center px-4 py-3 border border-gray-300 rounded-lg">
              <img
                src="/google-logo.png"
                alt="Google Logo"
                className="h-6 w-6 mr-3"
              />
              <span className="text-gray-700 font-medium">
                Login with Google
              </span>
            </button>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/auth/signin"
              className="text-sm text-indigo-600 hover:underline"
            >
              {`Don’t have an account? `}
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
