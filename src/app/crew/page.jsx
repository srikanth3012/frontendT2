"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import crewImage from "../../../Assets/crew/background-crew-desktop.jpg";
import Crews from "@/Components/Crews/Crews";
import commanderImage from "../../../Assets/crew/image-douglas-hurley.webp";
import pilotImage from "../../../Assets/crew/image-victor-glover.webp";
import missionSpecialistImage from "../../../Assets/crew/image-mark-shuttleworth.webp";
import flightEngineerImage from "../../../Assets/crew/image-anousheh-ansari.webp";

const data = {
  1: {
    id: 1,
    name: "DOUGLAYS HURLEY",
    title: "COMMANDER",
    imageSrc: commanderImage,
  },
  3: {
    id: 3,
    name: "VICTOR GLOVER",
    title: "PILOT",
    imageSrc: pilotImage,
  },
  2: {
    id: 2,
    name: "MARK SHUTTLEWORTH",
    title: "MISSION SPECIALIST",
    imageSrc: missionSpecialistImage,
  },
  4: {
    id: 4,
    name: "FLIGHT ENGINEER",
    title: "ANOUSHEH ANSARI",
    imageSrc: flightEngineerImage,
  },
};

const Crew = () => {
  let crew = 1;
  const [meetcrew, setMeetCrew] = useState(data[1]);

  useEffect(()=>{
    const timer=setInterval(()=>{
      crew=crew !==4 ? crew+1 : 1
      setMeetCrew(data[crew])
    },2000)

     return ()=>clearInterval(timer)
  })

  const handleMeetCrew = (e) => {
    setMeetCrew(data[e.target.value]);
  };

  return (
    <div className="container w-[100vw] ">
      <div className="fixed top-0 -z-10 h-screen w-[100vw]">
        <Image
          alt="crewImage"
          src={crewImage}
          width={1000}
          height={1200}
          className="object-cover rounded-lg w-full h-[750px]"
        />
      </div>
      <div className="flex flex-col mx-44">
        <div className="flex-1 flex">
          <h1 className="text-2xl text-white">02 MEET YOUR CREW</h1>
        </div>
        <div className="flex-1">
          <Crews meetcrew={meetcrew} />
        </div>
        <div onClick={handleMeetCrew} className="flex-1 flex gap-4 list-none">
          <li
            value="1"
            className={` w-4 h-4 bg-gray-500 rounded-full hover:bg-white/60 ${
              meetcrew?.id === 1 ? "bg-white" : ""
            }`}
          ></li>
          <li
            value="2"
            className={` w-4 h-4 bg-gray-500 rounded-full hover:bg-white/60 ${
              meetcrew?.id === 2 ? "bg-white" : ""
            }`}
          ></li>
          <li
            value="3"
            className={` w-4 h-4 bg-gray-500 rounded-full hover:bg-white/60 ${
              meetcrew?.id === 3 ? "bg-white" : ""
            }`}
          ></li>
          <li
            value="4"
            className={` w-4 h-4 bg-gray-500 rounded-full hover:bg-white/60 ${
              meetcrew?.id === 4 ? "bg-white" : ""
            }`}
          ></li>
        </div>
      </div>
    </div>
  );
};

export default Crew;
