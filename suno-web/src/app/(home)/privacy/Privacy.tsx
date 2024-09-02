'use client';
import { MainContainerWrapper, ScrollWrapper } from '@/components/wrapper';
import React from 'react';

const PrivacyPage: React.FC = () => {
  return (
    <MainContainerWrapper>
      <ScrollWrapper className="min-h-[100%]">
        <div className="p-4 md:p-6">
          {/* Container for Change Password and Change Username */}
          <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Change Password Section */}
            <section className="md:border-r md:border-gray-300 md:pr-8">
              <h1 className="mb-4 text-xl font-bold text-gray-800 md:text-2xl">
                Change Password
              </h1>
              <form className="space-y-4">
                <div className="flex flex-col">
                  <label
                    htmlFor="current-password"
                    className="mb-2 text-gray-600"
                  >
                    Current Password
                  </label>
                  <input
                    id="current-password"
                    type="password"
                    className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your current password"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="new-password" className="mb-2 text-gray-600">
                    New Password
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your new password"
                    required
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full rounded-md bg-blue-500 px-4 py-2 text-white transition duration-300 hover:bg-blue-600 md:w-auto"
                  >
                    Change Password
                  </button>
                </div>
              </form>
            </section>

            {/* Change Username Section */}
            <section className="md:pl-8">
              <h1 className="mb-4 text-xl font-bold text-gray-800 md:text-2xl">
                Change Username
              </h1>
              <form className="space-y-4">
                <div className="flex flex-col">
                  <label htmlFor="username" className="mb-2 text-gray-600">
                    New Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your new username"
                    required
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full rounded-md bg-blue-500 px-4 py-2 text-white transition duration-300 hover:bg-blue-600 md:w-auto"
                  >
                    Change Username
                  </button>
                </div>
              </form>
            </section>
          </div>

          {/* Delete Account Section */}
          <section>
            <h1 className="mb-4 text-xl font-bold text-red-600 md:text-2xl">
              Delete My Account
            </h1>
            <div className="max-w-sm rounded-md bg-red-100 p-4">
              <p className="mb-4 text-gray-700">
                If you delete your account, your data will be permanently
                removed and cannot be recovered.
              </p>
              <button className="w-full rounded-md bg-red-500 px-4 py-2 text-white transition duration-300 hover:bg-red-600 md:w-auto">
                Delete Account
              </button>
            </div>
          </section>
        </div>
      </ScrollWrapper>
    </MainContainerWrapper>
  );
};

export default PrivacyPage;
