import Link from 'next/link';

export default function SignUp() {
  return (
    <div className="bg-gray-100 flex items-center justify-center h-screen">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 text-center">
          Sign Up
        </h2>
        <div className="text-red-700 text-center pb-5">
          Email/Password is wrong
        </div>
        <form className="space-y-6">
          <div>
            <label
              for="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email address
            </label>
            <input
              type="email"
              id="email"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
            />
            <span className="text-xs text-red-700">Error here</span>
          </div>
          <div>
            <label
              for="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
            />
            <span className="text-xs text-red-700">Error here</span>
          </div>
          <div>
            <label
              for="password"
              className="block text-sm font-medium text-gray-700"
            >
              Re-type Password
            </label>
            <input
              type="password"
              id="password"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
            />
            <span className="text-xs text-red-700">Error here</span>
          </div>
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign Up
            </button>
          </div>
        </form>
        <div className="mt-6">
          <div className="mb-5 flex">
            <hr className="border-gray-300 flex-auto mt-2" />
            <p className="text-center text-sm text-gray-600 flex-1">
              Or continue with
            </p>
            <hr className="border-gray-300 flex-auto mt-2" />
          </div>
          <div className="mt-1 grid grid-cols-2 gap-3">
            <div>
              <a
                href="#"
                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                <span className="sr-only">Sign in with Google</span>
                <svg className="w-5 h-5" viewBox="0 0 48 48">
                  <path
                    fill="#4285F4"
                    d="M24 9.5c3.3 0 5.9 1.1 8.1 3.1l6-6C34.8 3.6 29.7 1.5 24 1.5 14.7 1.5 6.8 6.8 3.4 14.1l7.1 5.5C12.7 13.5 17.8 9.5 24 9.5z"
                  ></path>
                  <path
                    fill="#34A853"
                    d="M46.1 24.5c0-1.3-.1-2.5-.4-3.7H24v7.4h12.8c-.6 3.2-2.5 5.9-5.1 7.7l7.6 5.9C42.9 38 46.1 31.8 46.1 24.5z"
                  ></path>
                  <path
                    fill="#FBBC05"
                    d="M10.5 29.1c-1.4-3.2-1.4-6.8 0-10.1l-7.1-5.5C0 17.7 0 22.3 0 24s.9 6.3 3.4 9.6l7.1-5.5z"
                  ></path>
                  <path
                    fill="#EA4335"
                    d="M24 46.5c6.5 0 11.9-2.2 15.9-5.8l-7.6-5.9c-2.2 1.5-4.9 2.4-8.3 2.4-6.2 0-11.5-4.2-13.3-9.8l-7.1 5.5C6.8 41.2 14.7 46.5 24 46.5z"
                  ></path>
                  <path fill="none" d="M0 0h48v48H0z"></path>
                </svg>
              </a>
            </div>
            <div>
              <a
                href="#"
                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                <span className="sr-only">Sign in with Apple</span>
                <svg className="w-5 h-5" viewBox="0 0 48 48">
                  <path
                    fill="#000000"
                    d="M38.1 28.6c-.3-2.9 1.6-4.4 3.3-5.3-1.8-2.7-4.5-3.1-5.5-3.2-2.3-.2-4.4 1.3-5.5 1.3-1.2 0-3.2-1.2-5.2-1.2-2.7 0-5.3 1.5-6.7 3.8-2.9 4.7-.8 11.7 2.1 15.5 1.4 1.8 3.1 3.8 5.3 3.8 2.1 0 2.9-1.3 5.5-1.3 2.6 0 3.3 1.3 5.4 1.3 2.3 0 3.9-2.2 5.3-4 .8-1.1 1.2-2.2 1.8-3.4-1.7-.6-3.1-2.2-3.6-4.3zM28.3 15.8c1.1-1.3 1.8-3.1 1.6-4.9-1.6.1-3.5 1.1-4.6 2.4-1 1.2-1.8 3-1.6 4.8 1.7.1 3.4-.8 4.6-2.3z"
                  ></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            {`Already have an account? `}
            <Link
              href="/auth/signin"
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
