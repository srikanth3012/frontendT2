"use client";
import Image from "next/image";
import React, { useState } from "react";
import logo from "../../Assets/shared/logo.svg";
import Link from "next/link";

const Header = () => {
  const [activeNav, setActiveNav] = useState("00 Home");

  const handleActiveNav = (e) => {
    setActiveNav(e.target.textContent);
  };
  return (
    <div className="h-[5rem] container my-[2rem] ">
      <div className="h-full flex items-center text-white ">
        <div className="flex-1 flex relative ml-20">
          <Image alt="logo" src={logo} width={50} height={50} />
          <div className="w-[90%] border-b-[1px] border-b-gray-600 absolute top-6 left-26 z-10"></div>
        </div>
        <div
          onClick={handleActiveNav}
          className=" flex-1 list-none flex gap-12 bg-transparent backdrop-blur-[50px] h-full items-center justify-center  "
        >
          <Link
            href="/"
            className={`${
              activeNav == "00 Home"
                ? "h-full flex items-center border-b-3 border-white"
                : ""
            }`}
          >
            00 Home
          </Link>

          <Link
            href="/destination"
            className={`${
              activeNav == "01 Destination"
                ? "h-full flex items-center border-b-3 border-white"
                : ""
            }`}
          >
            01 Destination
          </Link>

          <Link
            href="/crew"
            className={`${
              activeNav == "02 Crew"
                ? "h-full flex items-center border-b-3 border-white"
                : ""
            }`}
          >
            02 Crew
          </Link>

          <Link
            href="/technology"
            className={`${
              activeNav == "03 Technology"
                ? "h-full flex items-center border-b-3 border-white"
                : ""
            }`}
          >
            03 Technology
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Header;
