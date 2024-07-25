// // import { CreateMusicIcon } from '../ui/icons';

// // const CreateInput = () => {
// //   return (
// //     <div className="bg-gray-300 mt-[30px] rounded-lg shadow-md p-4 flex items-center">
// //       <input
// //         type="text"
// //         placeholder="An electronic ballad song about wanting to be with you"
// //         className="flex-1 p-2 border rounded"
// //       />
// //       <button className="ml-4 py-2 px-4 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-white rounded flex items-center">
// //         Create
// //         <CreateMusicIcon />
// //       </button>
// //     </div>
// //   );
// // };

// // export default CreateInput;


// // File: src/components/CreateInput.tsx
// "use client"
// import React, { useState } from 'react';
// import { CreateMusicIcon } from '../ui/icons';

// const CreateInput: React.FC = () => {
//   const [inputValue, setInputValue] = useState<string>('');

//   const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setInputValue(event.target.value);
//   };

//   const handleSubmit = (event: React.FormEvent) => {
//     event.preventDefault();
//     // Handle form submission logic here
//     console.log('Form submitted with value:', inputValue);
//   };

//   return (
    
//       <form onSubmit={handleSubmit} className="  bg-gray-300 mt-[30px] rounded-lg shadow-md p-4 flex items-center">
//       <input
//         type="text"
//         value={inputValue}
//         onChange={handleInputChange}
//         placeholder="An electronic ballad song about wanting to be with you"
//         className="flex-1 p-2 border rounded"
//       />
//       <button
//         type="submit"
//         className="ml-4 py-2 px-4 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-white rounded flex items-center"
//       >
//         Create
//         <CreateMusicIcon />
//       </button>
//     </form>
//   );
// };

// export default CreateInput;


// File: src/components/CreateInput.tsx
"use client"
import React, { useState } from 'react';
import { CreateMusicIcon } from '../ui/icons';

const CreateInput: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted with value:', inputValue);
  };

  return (
    
    <form
      onSubmit={handleSubmit}
      className="border-[1px] border-gray-300 mt-[30px] lg:flex-row 2xl:flex-row xl:flex-row rounded-lg p-2 flex items-center sticky top-0 z-10 sm:flex sm:flex-col sm:w-[100vw sm:justify-between] outline-none md:flex-row"
      style={{ top: '20px' }} // Adjust the value of `top` to position it as desired
    >
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="An electronic ballad song about wanting to be with you"
        className="flex-1 p-2 bg-gray-100 rounded sm:w-full lg:outline-none"
      />
      <button
        type="submit"
        className="ml-4 py-2 px-4 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-white rounded flex items-center"
      >
        Create
        <CreateMusicIcon />
      </button>
    </form>
  );
};

export default CreateInput;
