import React, { useEffect, useState } from "react";
import databiz from "../assets/client-databiz.svg";
import audiophile from "../assets/client-audiophile.svg";
import meet from "../assets/client-meet.svg";
import maker from "../assets/client-maker.svg";

const logos = [databiz, audiophile, meet, maker];

export default function Carousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % logos.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden w-full py-12 bg-gray-50">
      <div className="flex transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${index * 100}%)`,
          width: `${logos.length * 100}%`,
        }}
      >
        {logos.map((logo, i) => (
          <div key={i}
            className="flex-shrink-0 flex justify-center items-center w-full">
            <img src={logo} alt={`Slide ${i}`} className="h-10 md:h-12" />
          </div>
        ))}
      </div>
    </div>
  );
}
