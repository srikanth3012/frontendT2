import Image from "next/image";
import homebg from "../../Assets/home/background-home-desktop.jpg";

export default function Home() {
  return (
    <div className="w-[100vw]   ">
      <div className="fixed -z-10 top-0">
        <Image
          alt="homeBg"
          src={homebg}
          width={1000}
          height={700}
          className="w-[100vw]"
        />{" "}
      </div>
      <div className="flex text-gray-400 h-full items-end mx-32">
        <div className="flex-1 space-y-6">
          <p>SO, YOU WANT TO TRAVEL TO</p>
          <h1 className="text-8xl text-white">SPACE</h1>
          <p>
            This appendix aims to give you some challenging and interesting
            exercises to test and solidify your understanding of the main topics
            from this book. Its a good idea to try out the exercises yourself—in
            an actual code editor!—instead of skipping straight to the solutions
            at the end. No cheating!
          </p>
        </div>
        <div className="flex-1 flex justify-end mr-20">
          <div className="h-[20rem] w-[20rem] bg-white/10 rounded-full flex items-center justify-center">
            <div className="h-[14rem] w-[14rem] rounded-full bg-white relative z-10 text-2xl text-gray-500 flex items-center justify-center">
              <p>EXPLORE</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
