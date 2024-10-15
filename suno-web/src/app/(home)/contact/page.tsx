import Footer from '@/components/home/Footer';
import { HomeWrapper } from '@/components/wrapper';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Contact`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

const CONTACT_EMAIL_ADDRESS = 'contact@riffroot.com';

export default function ContactPage() {
  return (
    <>
      <HomeWrapper className="z-30">
        <header className="container mx-auto flex w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 py-16 text-center text-white">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="mt-2">
            {`We're here to help and answer any questions you might have about
            ${process.env.APP_DISPLAY_NAME}. Whether you have feedback, need
            support, or just want to say hello, feel free to reach out to us.
            Your thoughts and inquiries are important to us, and we strive to
            respond as quickly as possible.`}
          </p>
        </header>

        <section className="container mx-auto flex w-full flex-col rounded-b-lg bg-white p-8 shadow-md">
          <h2 className="mb-4 text-3xl font-semibold">General Inquiries</h2>
          <p className="mb-6">
            For general questions about our app, features, or services, please
            email us at: <strong>{CONTACT_EMAIL_ADDRESS}</strong>
          </p>

          <h2 className="mb-4 text-3xl font-semibold">Technical Support</h2>
          <p className="mb-6">
            {`Experiencing an issue? Our support team is ready to assist you.
            Describe your problem in detail, and we'll do our best to resolve it
            quickly.`}{' '}
            <strong>{CONTACT_EMAIL_ADDRESS}</strong>
          </p>

          <h2 className="mb-4 text-3xl font-semibold">
            Partnerships & Collaborations
          </h2>
          <p className="mb-6">
            Interested in partnering with {process.env.APP_DISPLAY_NAME}? We’re
            always looking for innovative collaborators who share our passion
            for music and technology. <strong>{CONTACT_EMAIL_ADDRESS}</strong>
          </p>

          <h2 className="mb-4 text-3xl font-semibold">Connect With Us</h2>
          <p>
            Stay connected and follow us on social media to get the latest
            updates, news, and music insights:
          </p>
          <ul className="mb-6 list-inside list-disc">
            <li>
              <strong>Twitter:</strong> @{process.env.APP_DISPLAY_NAME}
            </li>
            <li>
              <strong>Instagram:</strong> @{process.env.APP_DISPLAY_NAME}
            </li>
            <li>
              <strong>Facebook:</strong> @{process.env.APP_DISPLAY_NAME}
            </li>
          </ul>

          <h2 className="mb-4 text-3xl font-semibold">Office Address</h2>
          <p className="mb-6">
            If you prefer to reach out via mail, our office is located at:{' '}
            {process.env.APP_DISPLAY_NAME}
          </p>
          <p></p>
        </section>
      </HomeWrapper>
      <Footer />
    </>
  );
}
