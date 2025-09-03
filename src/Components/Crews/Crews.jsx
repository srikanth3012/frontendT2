import Image from "next/image";
import React from "react";
import crewImage from "../../../Assets/crew/image-douglas-hurley.webp";

const Crews = ({ meetcrew }) => {
  return (
    <div className="flex  gap-x-20">
      <div className="flex-1 flex flex-col justify-center  ">
        <h1 className="text-xl text-gray-600">{meetcrew?.title}</h1>
        <h1 className="text-4xl">{meetcrew?.name}</h1>
        <p>
          {" "}
          This appendix aims to give you some challenging and interesting
          exercises to test and solidify your understanding of the main topics
          from this book.
        </p>
      </div>
      <div className="flex-1 flex relative justify-center ">
        <Image
          alt="crewImage"
          src={meetcrew.imageSrc}
          width={300}
          height={300}
          className="border-b-8 border-blue  "
        />{" "}
      </div>
    </div>
  );
};

export default Crews;
