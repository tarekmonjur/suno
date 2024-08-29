'use client';
import { MainContainerWrapper } from '@/components/wrapper';
import React from 'react';

const PrivacyPage: React.FC = () => {
  return (
    <MainContainerWrapper>
      <div>
        <h1>Change Password</h1>
        
        <form>
          <div>
            <label>Current Password</label>
            <input type="text" />
          </div>

          <div>
            <label>New Password</label>
            <input type="text" />
          </div>

          <div>
            <button type="submit">Change Password</button>
          </div>
        </form>

        <div>
            <h1>Delete my account</h1>

            <div>
                <p>If you delete your account, your data will be done forever</p>

                <button>Delete account</button>
            </div>
        </div>
      </div>
    </MainContainerWrapper>
  );
};

export default PrivacyPage;
