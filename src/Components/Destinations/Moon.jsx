import Image from "next/image";
import React from "react";
import Moonlogo from "../../../Assets/destination/image-moon.webp";

const Moon = ({ item }) => {
  return (
    <div className=" container flex gap-10 mt-[2.5rem]">
      <div className="flex-6 flex justify-center items-center ">
        {" "}
        <Image alt="moon" src={item?.imageSrc} width={400} height={300}  className="w-[20rem]" />
      </div>
      <div className="flex-6">
        <div className="w-[28rem] space-y-[1rem] mt-[2rem]">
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
