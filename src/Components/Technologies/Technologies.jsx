import React from "react";
import techImage from "../../../Assets/technology/image-launch-vehicle-landscape.jpg";
import Image from "next/image";

const Technologies = ({ tech }) => {
  return (
    <div className="">
      <div className="flex">
        <div className="flex-6 flex flex-col justify-center gap-y-[1rem] text-gray-400">
          <h3 className="text-2xl">THE TERMINOLOGY...</h3>
          <h1 className="text-[3rem] text-white">{tech?.name}</h1>
          <p className="leading-7">
            {" "}
            This appendix aims to give you some challenging and interesting
            exercises to test and solidify your understanding of the main topics
            from this book. This appendix aims to give you some challenging and
            interesting exercises to test and solidify your understanding of the
            main topics from this book.
          </p>
        </div>
        <div className="flex-6 flex justify-end ">
          <Image
            alt="techImage"
            src={tech?.imageSrc}
            width={300}
            height={300}
            className="w-[22rem] h-[22rem] "
          />
        </div>
      </div>
    </div>
  );
};

export default Technologies;
