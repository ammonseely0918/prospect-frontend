"use client";

import React, { useRef, useState } from 'react';
import AnimatedIcon from '../ui/animated-icon';
import AnimatedArrow from '../ui/animated-arrow';

export default function InstallationSection() {

    const steps = [
        {
          number: "01",
          title: "Order Online",
          description: "Choose your POST size and color (5' or 6', Natural or White).",
        },
        {
          number: "02",
          title: "Processing",
          description: "Review and approve your design.",
        },
        {
          number: "03",
          title: "Installation",
          description:
            "Posts installed in compliance with Texas 811 laws, ensuring safety and efficiency.",
        },
        {
          number: "04",
          title: "Completion",
          description:
            "Receive notifications and photos of the finished installation.",
        },
      ];

  return (
    <div className='bg-blue-400'>
        <section className="max-w-7xl mx-auto px-6 py-16 pb-20 gap-6">
                <div className="w-full md:w-2/5 flex flex-col items-start">
                    <div className="flex items-center gap-3 mb-4">
                        <AnimatedIcon startColor="#ffffff" endColor="#f3f3f3" />
                        <div>
                            <h2 className="text-2xl font-semibold text-white">Installation Process</h2>
                            <AnimatedArrow fromColor="#ffffff" toColor="#f3f3f3" />
                        </div>              
                    </div>
                </div>

                <div className="bg-blue-400 py-10 px-4 sm:px-6 lg:px-8 text-white">

                    <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-0 relative">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center text-center relative w-[240px]"
                            >
                                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white border-[6px] border-[#c1c8d1] text-black font-bold text-lg mb-4 z-10">
                                    {step.number}
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                                <p className="text-sm leading-snug text-center text-gray-100 max-w-[15rem] h-[20px]">
                                    {step.description}
                                </p>
                                {index !== steps.length - 1 && (
                                <div className="hidden lg:block absolute left-[calc(100%-2.8rem)] top-8 w-[120px] h-[2px] bg-white">
                                    <div className="absolute right-0 top-[-4px] w-2.5 h-2.5 border-t-2 border-r-2 border-white rotate-45"></div>
                                </div>
                                )}
                            </div>
                        ))}
                    </div>

                </div>
        </section>
    </div>
  );
}
