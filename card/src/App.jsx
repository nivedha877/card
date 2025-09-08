// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'


// // function Card()
// // {
// // const[card,setCard]=useState();

// // return(
// //   <>
// //   <div className='card'>

// //   </div>

// //   </>

// // )
  
  
// // }
// // export default App
// // import { useState } from 'react';


// function TextCard({widget1,widget2}) 
// {
//   const [input, setInput] = useState('');
//   const [printedText, setPrintedText] = useState('');

//   const handleClick = () => {
//     setPrintedText(input);
//     setInput('');
//   };

//   return (
//     <div>
//       <h3>Type something:</h3>

//       {/* <input
//         type="text"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         placeholder="Enter text"
//       /> */}

//       <button onClick={handleClick}>Show Text</button>

//       <div>
//         <p>{printedText}</p>
//       </div>
//     </div>
//   );
// }

// export default TextCard;

import React from "react";
import App from "./TextCard";


function Widget({ text, buttonLabel, onClick }) {
  return (
    <div className="p-4 m-2 border rounded-lg shadow-lg flex flex-col items-center">
      
      <p className="text-lg font-semibold mb-2">{text}</p>

      <button
        onClick={onClick}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        {buttonLabel}
      </button>
    </div>
  );
}
export default Widget

