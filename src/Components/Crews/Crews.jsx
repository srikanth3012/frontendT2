import Image from "next/image";
import React from "react";

const Crews = ({ meetcrew }) => {
  return (
    <div className="flex gap-x-[2rem] text-white">
      <div className="flex-1 flex flex-col justify-center space-y-[1rem] ">
        <h1 className="text-xl text-gray-300">{meetcrew?.title}</h1>
        <h1 className="text-4xl">{meetcrew?.name}</h1>
        <p className="leading-7">
          {" "}
          This appendix aims to give you some challenging and interesting
          exercises to test and solidify your understanding of the main topics
          from this book.
        </p>
      </div>
      <div className="flex-1 flex relative justify-center blur-[0.5px]">
        <Image
          alt="crewImage"
          src={meetcrew.imageSrc}
          width={300}
          height={300}
          className="border-b-8  w-[18rem] h-[20rem]   "
        />{" "}
        <div className="w-[10rem] h-[5rem] left-[7rem] -bottom-1 absolute -z-10 bg-gradient-to-b from-white/80 to-transparent"></div>
      </div>
    </div>
  );
};

export default Crews;
