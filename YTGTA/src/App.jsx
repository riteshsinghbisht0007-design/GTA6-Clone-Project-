import React, { useState } from 'react'

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import 'remixicon/fonts/remixicon.css'



function App() {

  let [showContent, setShowContent] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to("vi-mask-group", {

      rotate: 10,
      duration: 2,
      ease: "power4.inOut",
      transformOrigin: "50% 50%",
    })
      .to(".vi-mask-group", {
        scale: 10,
        duration: 2,
        delay: -1.8,
        ease: "Expo.easeInOut",
        transformOrigin: "50% 50%",
        opacity: 0,
        onUpdate: function () {
          if (this.progress() >= 0.9) {
            document.querySelector(".svg").remove();
            setShowContent(true);
            this.kill();
          }
        }
      });
  }, [showContent]);



  useGSAP(() => {
    if (!showContent) return;
    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-1",
      ease: "Expo.easeInOut"

    });
    gsap.to(".sky", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut"

    });
    gsap.to(".bg", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut"

    });
    gsap.to(".character", {
      scale: 1.4,
      x: "-50%",
      bottom: "-25%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut"

    });
    gsap.to(".text", {
      scale: 1,

      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut"

    });

    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".main .text", {
        x: `${xMove * 0.4}%`,
      });
      gsap.to(".sky", {
        x: xMove,
      });
      gsap.to(".bg", {
        x: xMove * 1.7,
      });

    });
  }, [showContent]);



  return (
    <>

      <div className="svg flex items-center justify-center fixed top-0 left-0 w-full h-screen overflow-hidden bg-black">
        <svg
          viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="vimask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text x="50%" y="50%" textAnchor="middle" fill="white" fontSize="250" fontFamily="Arial Black">
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#vimask)"
          />
        </svg>
      </div>

      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7]">
          <div className='landing overflow-hidden relative w-full h-screen bg-black '>

            <div className="navbar absolute top-0 left-0 z-[10] w-full py-10 px-10 ">
              <div className='logo flex gap-7'>
                <div className="lines flex flex-col gap-[5px]">
                  <div className="line w-10 h-2 bg-white" ></div>
                  <div className="line w-8 h-2 bg-white" ></div>
                  <div className="line w-5 h-2 bg-white" ></div>
                </div>
                <h1 className="text-4xl  -mt-[11px] leading-none text-white">Rockstar</h1>
              </div>
            </div >


            <div className='imagesdiv relative overflow-hidden w-full h-screen'>

              <img className='sky scale-[1.7] rotate-[-20deg] absolute top-0  left-0 w-full h-full object-cover' src="./sky.png" alt="Sky" />
              <img className='bg scale-[1.8] rotate-[-3deg] absolute top-0 left-0 w-full h-full object-cover'
                src="./bg.png" alt="Background" />

              <div className="text text-white flex flex-col gap-4 absolute top-20 left-1/2 -translate-x-1/2 scale-[1.4] rotate-[-10deg]">
                <h1 className="text-[12rem] leading-none -ml-40">Grand</h1>
                <h1 className="text-[12rem] leading-none  ml-20">theft</h1>
                <h1 className="text-[12rem] leading-none -ml-40">auto</h1>
              </div>

              <img className='character absolute -bottom-[150%] left-1/2 -translate-x-1/2 scale-[3] rotate-[-20deg]'
                src="./girlbg.png"
                alt="Girl Background"
              />

            </div>
            <div className="btmbar text-white  absolute bottom-0 left-0 w-full py-15 px-10 bg-gradient-to-t from-black to-transparent">

              <div className="flex gap-4 items-center" >
                <i className="ri-arrow-down-line text-4xl ">
                  <h3 className="text-xl  font-[Helvetica_Now_Display]">Scroll Down</h3>
                </i>
              </div>
              <img className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[175px] h-[55px]"
                src="./ps5.png"
                alt="" />
            </div>
          </div >
          <div className="w-full h-screen px-10 flex items-center justify-center   bg-black">
            <div className="cntnr flex text-white w-full h-[80%]  ">
              <div className="limg relative w-1/2 h-full ">
                <img className="absolute scale-[1.3] top-1/2
              left-1/2 -translate-x-1/2 -translate-y-1/2" src="./imag.png" alt="" />
              </div>
              <div className="rg w-[30%] py-30">
                <h1 className="text-8xl">Still Running</h1>
                <h1 className="text-8xl">Not Hunting</h1>
                <p className="mt-10 font-[Helvetica_Now_Display] text-xl">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tenetur voluptatum nisi corrupti temporibus pariatur unde aperiam maxime, beatae illum labore error, sint rerum. Ipsum totam amet quia ipsam quae quo.
                  Voluptate esse ipsa quo? Beatae quos aperiam deleniti doloremque tempora, et, est necessitatibus quas praesentium ad laborum perspiciatis minima aspernatur reprehenderit earum optio at repudiandae corporis aliquam! Velit, nobis impedit?
                </p>
                <p className="mt-3 text-xl font-[Helvetica_Now_Display] ">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tenetur voluptatum nisi corrupti temporibus pariatur unde aperiam maxime, beatae illum labore error, sint rerum. Ipsum totam amet quia ipsam quae quo.

                </p>

                <p className="mt-10 text-xl font-[Helvetica_Now_Display] ">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tenetur voluptatum nisi corrupti temporibus pariatur unde aperiam maxime, beatae illum labore error, sint rerum. Ipsum totam amet quia ipsam quae quo.

                </p>
                <button className="bg-yellow-500 px-10 py-10 text-4xl mt-10 text-black">Download Now</button>
              </div>
            </div>
          </div>
        </div >
      )
      }
    </>
  )
}

export default App
