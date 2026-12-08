
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StackCardssvg() {
  const sectionRef = useRef(null);

  const cards = [
    {
      id: 1,
      label: "Tell What You Need",
      description: "One-to-one discussion about your requirements.",
      color: "#ffffff",
    },
    {
      id: 2,
      label: "Proceed to Our Next Step",
      description: "We understand your needs and plan the next step.",
      color: "#f3f3f3",
    },
    {
      id: 3,
      label: "Build Your Solution",
      description: "We transform your ideas into practical solutions.",
      color: "#e8e8e8",
    },
    {
      id: 4,
      label: "Launch Successfully",
      description: "We deliver your project successfully.",
      color: "#dddddd",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cardElements = gsap.utils.toArray(".stack-card");

      gsap.set(cardElements, {
        y: "100%",
        opacity: 1,
        scale: 1,
      });

      gsap.set(cardElements[0], {
        y: "0%",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${(cardElements.length - 1) * 800}`,
          pin: true,
          scrub: 1,
          markers: false,
        },
      });

      cardElements.slice(1).forEach((card) => {
        tl.to(card, {
          y: "0%",
          duration: 1,
          ease: "none",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {cards.map((item, index) => (
        <div
          key={item.id}
          className="stack-card absolute inset-0 flex items-center justify-center p-5"
          style={{
            zIndex: index + 1,
          }}
        >
          <div
            className="flex h-[450px] w-full max-w-[600px] flex-col justify-end rounded-3xl p-8 shadow-2xl md:p-12"
            style={{
              backgroundColor: item.color,
              opacity: 1,
            }}
          >
            <span className="mb-5 text-sm font-semibold tracking-widest text-gray-500">
              STEP 0{item.id}
            </span>

            <h2 className="text-4xl font-bold text-black md:text-6xl">
              {item.label}
            </h2>

            <p className="mt-5 text-lg text-gray-600">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
