import React, { useEffect, useState } from "react";

// importing images
import image_one from "../../images/image_one.jpg";
import image_two from "../../images/image_two.jpg";
import image_three from "../../images/image_three.jpg";

import "./ImageComponent.css";

interface ImageItem {
  id: number;
  url: string;
}

const ImageComponent = () => {
  // intializing the states
  const [selectedDot, setSelectedDot] = useState<number | null>(1);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // dots array
  const dots: number[] = [1, 2, 3];

  // click functionality
  const handleClick = (id: number): void => {
    setSelectedDot(id);
  };

  // images array
  const images: ImageItem[] = [
    { id: 1, url: image_one },
    { id: 2, url: image_two },
    { id: 3, url: image_three },
  ];


  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setSelectedDot((prev) => (prev === 3 ? 1 : prev! + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="p-0 m-0">
      {/* Image Display */}
      {/* {images
        .filter((img) => img.id === selectedDot)
        .map((img) => (
          <img
            key={img.id}
            src={img.url}
            alt="Login visual"
            className="w-[486px] h-[325px] object-cover block"
          />
        ))} */}
      {/* animation */}
      {/* <div
        className="relative w-[486px] h-[325px] overflow-hidden border-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {images
          .filter((img) => img.id === selectedDot)
          .map((img) => (
            <img
              key={img.id}
              src={img.url}
              alt="Login visual"
              className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                selectedDot === img.id
                  ? "opacity-100 z-10 animate-fade"
                  : "opacity-0 z-0"
              }`}
            />
          ))}
      </div> */}

      <div
        className="
    relative 
    w-full 
    max-w-xs
    sm:max-w-sm 
    md:max-w-md 
    lg:max-w-lg
    // aspect-[486/325]
    overflow-hidden 
    // mx-auto
  "
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {images
          .filter((img) => img.id === selectedDot)
          .map((img) => (
            <img
              key={img.id}
              src={img.url}
              alt="Login visual"
              className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                selectedDot === img.id
                  ? "opacity-100 z-10 animate-fade"
                  : "opacity-0 z-0"
              }`}
            />
          ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-4 space-x-2">
        {dots.map((ele) => (
          <span
            key={ele}
            onClick={() => handleClick(ele)}
            className={`w-3 h-3 rounded-full cursor-pointer transition ${
              selectedDot === ele
                ? "bg-green-600 scale-110"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Caption */}
      <div className="text-center px-4 mt-6">
        <p className="text-lg md:text-xl font-medium m-0">
          Keeping track – every step, every
        </p>
        <p className="text-lg md:text-xl font-medium m-0">
          drop, every bit of progress.
        </p>
      </div>
    </div>
  );
};

export default ImageComponent;

// <div className="p-0 m-0">
//       {
//         images
//           .filter((img) => img.id === selectedDot)
//           .map((img) => (
//             <img
//               key={img.id}
//               src={img.url}
//               alt="Login visual"
//               className="img-fluid w-100 d-block"
//             />
//           ))
//       }

//       <div className="">
//         {/* making the dots */}
//         {
//           dots.map((ele) => {
//             return (
//               <span
//                 className={`dot ${selectedDot === ele ? 'selected' : ''}`}
//                 onClick={() => handleClick(ele)}>

//               </span>
//             )
//           })
//         }
//       </div>

//       <div className="text-center px-3">
//         <p className="m-0 fs-4 fs-md-5">
//           Keeping track – every step, every
//         </p>
//         <p className="m-0 fs-4 fs-md-5">
//           drop, every bit of progress.
//         </p>
//       </div>
//     </div>
