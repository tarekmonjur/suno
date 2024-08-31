import Footer from '@/components/home/Footer';
import { HomeWrapper } from '@/components/wrapper';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | About`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

export default function AboutPage() {
  return (
    <>
      <HomeWrapper className="z-30">
        <header className="container mx-auto flex w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 py-16 text-center text-white">
          <h1 className="text-4xl font-bold">About AI Music App</h1>
          <p className="mt-2">
            At AI Music App, our mission is to revolutionize the way you
            experience music. We leverage cutting-edge AI technology to create
            personalized music experiences that resonate with your unique tastes
            and preferences.
          </p>
        </header>

        <section className="container mx-auto flex w-full flex-col rounded-b-lg bg-white p-8 shadow-md">
          <h2 className="mb-4 text-3xl font-semibold">Our Mission</h2>
          <p className="mb-6">
            At AI Music App, our mission is to revolutionize the way you
            experience music. We leverage cutting-edge AI technology to create
            personalized music experiences that resonate with your unique tastes
            and preferences.
          </p>

          <h2 className="mb-4 text-3xl font-semibold">What We Do</h2>
          <p className="mb-6">
            {`Our platform generates and curates music using advanced AI
            algorithms, offering you a seamless and innovative listening
            experience. Whether you're looking for new music based on your mood
            or genre preferences, AI Music App has you covered.`}
          </p>

          <h2 className="mb-4 text-3xl font-semibold">Why Choose Us?</h2>
          <ul className="mb-6 list-inside list-disc">
            <li>State-of-the-art AI music generation</li>
            <li>Personalized music recommendations</li>
            <li>User-friendly interface and seamless integration</li>
          </ul>

          <h2 className="mb-4 text-3xl font-semibold">
            Join Us on This Journey
          </h2>
          <p>
            We invite you to explore the future of music with AI Music App.
            Discover, create, and share music like never before.
          </p>
        </section>
      </HomeWrapper>
      <Footer />
    </>
  );
}
