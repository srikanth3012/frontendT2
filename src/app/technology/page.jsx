"use client";
import Image from "next/image";
import React, { useState } from "react";
import technologyImage from "../../../Assets/technology/background-technology-desktop.jpg";
import Technologies from "../../Components/Technologies/Technologies";
import launchVehicleImage from "../../../Assets/technology/image-launch-vehicle-landscape.jpg";
import spaceportImage from "../../../Assets/technology/image-spaceport-landscape.jpg";
import spaceCapsuleImage from "../../../Assets/technology/image-space-capsule-landscape.jpg";

const data = {
  1: {
    id: 1,
    name: "LAUNCH VEHICLE",
    imageSrc: launchVehicleImage,
  },
  2: {
    id: 2,
    name: "SPACEPORT",
    imageSrc: spaceportImage,
  },
  3: {
    id: 3,
    name: "SPACE CAPSULE",
    imageSrc: spaceCapsuleImage,
  },
};

const Technology = () => {
  const [tech, setTech] = useState(data[1]);

  const handleTech = (e) => {
    setTech(data[e.target.textContent]);
  };

  return (
    <div className="w-[100vw] container">
      <div className="fixed -z-10 top-0 ">
        <Image
          alt="technologyImage"
          src={technologyImage}
          width={300}
          height={300}
          className="w-screen h-[750px]"
        />
      </div>
      <div className="flex flex-col ml-44">
        <div>
          <h1 className="text-[1.5rem] text-white">
            <span className="text-gray-500">03</span> SPACE LAUNCH 101
          </h1>
        </div>
        <div className="flex">
          <div
            onClick={handleTech}
            className="flex flex-col flex-1 gap-6 list-none justify-center text-white"
          >
            <li
              className={`border-2 px-3 py-1 w-max rounded-full hover:bg-white/70 hover:text-black ${
                tech?.id === 1 ? "bg-white text-black" : ""
              }`}
            >
              1
            </li>
            <li
              className={`border-2 px-3 py-1 w-max rounded-full hover:bg-white/80 hover:text-black ${
                tech?.id === 2 ? "bg-white text-black" : ""
              }`}
            >
              2
            </li>
            <li
              className={`border-2 px-3 py-1 w-max rounded-full hover:bg-white/80 hover:text-black ${
                tech?.id === 3 ? "bg-white text-black" : ""
              }`}
            >
              3
            </li>
          </div>
          <div className="flex-11">
            <Technologies tech={tech} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Technology;
