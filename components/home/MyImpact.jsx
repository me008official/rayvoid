
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Unplug, BadgeCheck, Cog, PackageCheck } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function StackCardssvg() {
    const sectionRef = useRef(null);

    // CONTROL EACH CARD FROM HERE
    const cards = [
        {
            id: 1,
            label: "Tell What You Need",
            description: "One-to-one discussion about your requirements.",
            color: "bg-red-500",
            icon: <Unplug />,
            // question: "Lead",

            // Animation settings
            animation: {
                from: { y: "100%", x: "0", scale: 0.8, rotation: 0 },
                to: { y: "0%", x: 0, scale: 1, rotation: 0 },
                duration: 1,
                ease: "power2.out",
            },
        },

        {
            id: 2,
            label: "Proceed to Our Next Step",
            description: "We understand your needs and plan the next step.",
            color: "bg-green-500",
            question: "",
            icon: <BadgeCheck />,

            animation: {
                from: { y: "100%", x: "25%", scale: 0.8, rotation: 0 },
                to: { y: "0%", x: "25%", scale: 1, rotation: 0 },
                duration: 1,
                ease: "power3.out",
            },
        },

        {
            id: 3,
            label: "Build Your Solution",
            description: "We transform your ideas into practical solutions.",
            color: "bg-black",
            icon: <Cog />,

            animation: {
                from: { y: "100%", x: "50%", scale: 1, rotation: 5 },
                to: { y: "0%", x: "50%", scale: 1, rotation: 0 },
                duration: 1,
                ease: "power2.out",
            },
        },

        {
            id: 4,
            label: "Launch Successfully",
            description: "We deliver your project successfully.",
            color: "bg-indigo-600",
            icon: <PackageCheck />,

            animation: {
                from: { y: "100%", x: "75%", scale: 1, rotation: -5 },
                to: { y: "0%", x: "75%", scale: 1, rotation: 0 },
                duration: 1,
                ease: "power3.out",
            },
        },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cardElements = gsap.utils.toArray(".stack-card");

            if (!cardElements.length) return;

            // Initial positions from individual card settings
            cardElements.forEach((card, index) => {
                const animation = cards[index].animation;

                gsap.set(card, {
                    ...animation.from,
                    opacity: 1,
                });
            });

            // First card starts visible
            // Set all cards to their initial positions
            cardElements.forEach((card, index) => {
                const animation = cards[index].animation;

                gsap.set(card, {
                    ...animation.from,
                    opacity: 1,
                });
            });
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: `+=${cardElements.length * 800}`,
                    pin: true,
                    scrub: 1,
                    markers: false,
                },
            });

            // Animate first card
            tl.to(cardElements[0], {
                ...cards[0].animation.to,
                duration: cards[0].animation.duration,
                ease: cards[0].animation.ease,
            });

            // Animate remaining cards
            cardElements.slice(1).forEach((card, index) => {
                const settings = cards[index + 1].animation;

                tl.to(card, {
                    ...settings.to,
                    duration: settings.duration,
                    ease: settings.ease,
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative h-[140vh] w-full overflow-hidden bg-white "
        >
            <div className="tag-line w-full flex items-center justify-center mt-20 text-center">
                <div className="center text-6xl">
                    <h2>What We Offer For Your Better Exprience <br /> And More Intresting Techniqe For Your Business</h2>

                </div>



            </div>
            {cards.map((item, index) => (
                <div
                    key={item.id}
                    className="stack-card absolute inset-0 flex items-center justify-start p-4"
                    style={{
                        zIndex: index + 1,
                    }}
                >
                    <div
                        className="bg-white outline-none overflow-hidden"
                    >

                        <div
                            className="flex group relative h-[450px] w-full max-w-[380px] flex-col justify-end  border backdrop-blur-sm border-gray-200"
                            style={{
                                // backgroundColor: item.color,
                                opacity: 1,
                            }}
                        >
                            <Image alt="service-image" src={"/maina.gif"} width={500} height={500} className="absolute left-0 top-0 -z-10 h-full w-full object-cover opacity-0 scale-105        transition-all        duration-500        ease-out group-hover:opacity-100 group-hover:scale-100" />
                            <div className={`ab absolute ${item.color} blur-[70px] w-20 h-20`}></div>
                            <div className={`ab absolute ${item.color} blur-[100px] w-20 h-20 top-20 right-2`}></div>


                            <div className="h-fit w-fit flex absolute top-3 left-3 px-3 py-3  items-center justify-start" >
                                <span className="text-sm font-semibold tracking-widest text-black group-hover:text-white ">
                                    {item.icon}
                                </span>
                            </div>

                            <div className=" group-hover:bg-white/5 group-hover:backdrop-blur-[50px] w-full border-none p-6">
                                <h2 className="text-4xl font-bold text-black group-hover:text-white">
                                    {item.label}
                                </h2>

                                <p className="mt-5 text-lg text-gray-600 group-hover:text-white">
                                    {item.description}
                                </p>
                            </div>

                        </div>

                    </div>

                </div>
            ))}
        </section>
    );
}
