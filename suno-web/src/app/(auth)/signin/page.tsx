import AuthCard from '@/components/compo-ali/AuthCard';
import Input from '@/components/compo-ali/Input';
import Link from 'next/link';
import { IoEyeSharp } from 'react-icons/io5';

export default function SignIn() {
  
  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
<div
        className="flex w-auto lg:w-full h-full lg:max-w-[980px] lg:max-h-[602px] lg:mx-[12.5%] lg:my-[6.25%] shadow-lg  lg:flex-row
       rounded-lg mx-4 md:flex-row flex-col max-w-[490px] md:min-w-full justify-center
      "
      >
        {/* Auth Card 1 */}
        <AuthCard />
        {/* above*/}

        <div className="md:w-1/2 p-10 md:max-h-[602px] md:max-w-[490px] 
        
        md:mt-0
        rounded-lg bg-white
        ">
          <h2 className="text-4xl text-neutral-950 font-medium mt-12 mb-2">
            Login
          </h2>
          
          <form className="space-y-6">
            <div className="">
              <p className="text-red-400">Incorrect username or password. Please try again</p>
              <Input
                type="text"
                name="username"
                placeholder="Username"
              />
            </div>

            <div className="">
            <Input
                type="password"
                placeholder="Password"
              >
              <button className="bg-red-200 h-0 absolute"><IoEyeSharp 
                className="relative right-[40px] top-[10px]"
                 color="black"
                 size={30}
                 /></button>
                 </Input>
            </div>

            <button className="w-full py-3 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-white font-bold rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 checked:bg">
              Login
            </button>
                <div className='flex justify-between'>
                    <span className=''>
                      <input
                      id='remember-me'
                     type="checkbox"
                      className="h-4 w-4 accent-black border-gray-300 rounded"
                     />
                     <label htmlFor='remember-me' className="relative top-[-3px] text-[18px] text-sm text-gray-900">
                     Remember me
                     </label>
                     </span>
                    <Link href={"/forgot-password"}
                      className='text-black text-sm'
                      >
                        Forget Password ?
                    </Link>

                </div>

          </form>
          <div className="border-2 hover:border-indigo-500 rounded-lg mt-6 w-full flex justify-center font-medium max-w-[400px] max-h-12 min-w-full text-[#232323]">
            <button className='flex  items-center'>
              <p>Login with Google</p> 
              
              <img 
              className='w-9 h-9'
              src="https://res.cloudinary.com/eitlo-ali/image/upload/v1719760927/khdiqbwznoqew3wgth6c.webp"
               alt="Google login" />
            </button>
          </div>
          <div className="mt-6 text-black text-s flex">
          {`Don’t have an account? `}
            <Link
              href="/signup"
              className="text-black text-lg text-s"
            >
              <p className='ml-2 hover:underline font-medium'>Sign Up</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
