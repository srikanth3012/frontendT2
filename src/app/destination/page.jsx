"use client";
import Image from "next/image";
import React, { useState } from "react";
import destinationImage from "../../../Assets/destination/background-destination-desktop.jpg";
import Moon from "@/Components/Destinations/Moon";
import Moonlogo from "../../../Assets/destination/image-moon.webp";
import Marslogo from "../../../Assets/destination/image-mars.webp";
import Europelogo from "../../../Assets/destination/image-europa.webp";
import Titanlogo from "../../../Assets/destination/image-titan.webp";

const data = {
  MOON: {
    id: 1,
    name: "MOON",
    imageSrc: Moonlogo,
    distance: "384,400 KM",
    time: "3 DAYS",
  },
  MARS: {
    id: 2,
    name: "MARS",
    imageSrc: Marslogo,
    distance: "225 MIL. KM",
    time: "9 MONTHS",
  },
  EUROPE: {
    id: 3,
    name: "EUROPE",
    imageSrc: Europelogo,
    distance: "628 MIL. KM",
    time: "3 YEARS",
  },
  TITAN: {
    id: 4,
    name: "TITAN",
    imageSrc: Titanlogo,
    distance: "1.6 BIL. KM",
    time: "7 YEARS",
  },
};

const Destination = () => {
  const [destination, setDestination] = useState(data["MOON"]);
  const handleDestination = (e) => {
    console.log(e);
    setDestination(data[e?.target?.textContent]);
  };
  return (
    <div className="w-[100vw] container ">
      <div className="fixed top-0 -z-10">
        <Image
          alt="destinationImage"
          src={destinationImage}
          width={300}
          height={300}
          className="w-screen h-[800px]"
        />
      </div>
      <div className="h-[500px] flex mx-32">
        <div className="flex flex-col w-full gap-x-20 relative">
          <div className="flex">
            <div className="flex-1 ">
              <p className="text-2xl">
                {" "}
                <span className="text-gray-600">01 </span> PICK YOUR DESTINATION
              </p>
            </div>

            <div
              className="flex-1 list-none flex gap-6 absolute top-24 right-[340px] hover:cursor-pointer"
              onClick={handleDestination}
            >
              {" "}
              <li
                className={`${
                  destination?.name === "MOON" && "border-b-2 border-white"
                } hover:border-b-2 hover:border-gray-600`}
              >
                MOON
              </li>
              <li
                className={`${
                  destination?.name === "MARS" && "border-b-2 border-white"
                } hover:border-b-2 hover:border-gray-600`}
              >
                MARS
              </li>
              <li
                className={`${
                  destination?.name === "EUROPE" && "border-b-2 border-white"
                } hover:border-b-2 hover:border-gray-600`}
              >
                EUROPE
              </li>
              <li
                className={`${
                  destination?.name === "TITAN" && "border-b-2 border-white"
                } hover:border-b-2 hover:border-gray-600`}
              >
                TITAN
              </li>
            </div>
          </div>
          <div>
            <Moon item={destination} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Destination;
