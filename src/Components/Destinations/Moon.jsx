import Image from "next/image";
import React from "react";
import Moonlogo from "../../../Assets/destination/image-moon.webp";

const Moon = ({ item }) => {
  return (
    <div className="w-full h-full container flex gap-10 mt-10">
      <div className="flex-6 flex justify-end items-center ">
        {" "}
        <Image alt="moon" src={item?.imageSrc} width={400} height={300} />
      </div>
      <div className="flex-6">
        <div className="w-[450px] space-y-7 mt-20">
          <h1 className="text-7xl text-gray-200">{item?.name}</h1>
          <p className="text-sm text-gray-500 pb-5 border-b-1 border-gray-600 leading-[26px] ">
            {" "}
            This appendix aims to give you some challenging and interesting
            exercises to test and solidify your understanding of the main topics
            from this book.
          </p>

          <div className="flex gap-20">
            <div>
              <p className="text-[10px] text-gray-600">AVG. DISTANCE</p>
              <p className="text-2xl">{item?.distance}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-600">EST. TRAVEL TIME</p>
              <p className="text-2xl">{item?.time}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Moon;
