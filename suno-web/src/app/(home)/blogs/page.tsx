import Footer from '@/components/home/Footer';
import { HomeWrapper } from '@/components/wrapper';
import BlogCard from './card';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Blog`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

const blogs = [
  {
    title: 'The Future of Music: How AI is Revolutionizing Music Creation',
    url: '',
    image_url: '',
    summary:
      "In the last few years, artificial intelligence has made significant strides in various industries, and music is no exception. AI-based music generation is no longer just a concept from science fiction; it's a reality that's changing the way we create and experience music. In this blog, we explore how AI is transforming the music industry, making music creation more accessible, and opening up new possibilities for artists and listeners alike.",
    description: '',
  },
  {
    title: `Exploring the Creative Potential of AI in Music: What You Can Do with [Your App Name]`,
    url: '',
    image_url: '',
    summary:
      'Have you ever imagined composing a song without knowing how to play an instrument? With [Your App Name], you don’t have to imagine. Our AI-powered platform enables anyone to create unique and personalized music tracks effortlessly. In this blog, we’ll dive into the creative potential of our app and how you can use it to bring your musical ideas to life, whether you’re a seasoned musician or just getting started.',
    description: '',
  },
  {
    title: 'The Science Behind AI-Generated Music: How Does It Work?',
    url: '',
    image_url: '',
    summary:
      'Ever wondered how artificial intelligence can compose music that resonates with human emotions? The process involves complex algorithms, deep learning, and vast amounts of data. In this blog, we break down the science behind AI-generated music, explaining how our platform uses machine learning to understand and replicate musical patterns, and how it continues to learn and improve over time.',
    description: '',
  },
  {
    title:
      'From Idea to Melody: How AI Helps You Turn Musical Concepts into Reality',
    url: '',
    image_url: '',
    summary:
      'For many people, the gap between having a musical idea and turning it into a full-fledged song can be daunting. But with AI, this process is becoming increasingly seamless. In this blog, we’ll explore how [Your App Name] simplifies music creation, allowing you to focus on your ideas while the AI handles the technical aspects. Whether you’re looking to create a simple melody or a complex composition, our platform is designed to assist you every step of the way.',
    description: '',
  },
  {
    title:
      'Redefining Music Discovery: How AI-Powered Platforms Are Changing the Way We Listen',
    url: '',
    image_url: '',
    summary:
      'The way we discover new music is evolving, thanks to AI-powered platforms like [Your App Name]. Gone are the days of manually searching for new tracks; today, AI can curate personalized playlists that match your mood, preferences, and listening habits. In this blog, we discuss how AI is redefining music discovery, making it easier than ever to find the perfect soundtrack for any moment.',
    description: '',
  },
  {
    title:
      'The Ethical Implications of AI in Music: Balancing Innovation and Creativity',
    url: '',
    image_url: '',
    summary:
      ' As AI continues to play a larger role in music creation, questions about its ethical implications arise. What does it mean for the future of human creativity? Will AI-generated music replace human musicians? In this blog, we explore the ethical considerations surrounding AI in music, discussing how we can balance technological innovation with the preservation of human artistry.',
    description: '',
  },
  {
    title:
      'Getting Started with [Your App Name]: A Beginner’s Guide to AI Music Creation',
    url: '',
    image_url: '',
    summary:
      'New to AI-generated music? Don’t worry—getting started is easier than you think. In this beginner’s guide, we’ll walk you through the basics of [Your App Name], showing you how to create your first track in just a few steps. Whether you’re a hobbyist or aspiring musician, our platform is designed to make music creation accessible and fun for everyone.',
    description: '',
  },
];

export default function AboutPage() {
  let colorIndex = 0;
  return (
    <>
      <HomeWrapper className="z-30">
        <header className="container mx-auto flex w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 py-16 text-center text-white shadow-md">
          <h1 className="text-4xl font-bold">Blogs</h1>
          <p className="mt-2">
            {`We're here to help and answer any questions you might have about
            ${process.env.APP_DISPLAY_NAME}. Whether you have feedback, need
            support, or just want to say hello, feel free to reach out to us.
            Your thoughts and inquiries are important to us, and we strive to
            respond as quickly as possible.`}
          </p>
        </header>
        <section className="mx-auto grid w-full grid-cols-1 justify-between gap-8 py-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog, index) => {
            colorIndex = colorIndex > 5 ? (colorIndex = 1) : colorIndex + 1;
            return <BlogCard key={index} colorIndex={colorIndex} data={blog} />;
          })}
        </section>
      </HomeWrapper>
      <Footer />
    </>
  );
}
