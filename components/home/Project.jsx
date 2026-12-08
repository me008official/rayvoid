
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Unplug,
    BadgeCheck,
    Cog,
    PackageCheck,
} from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

// CONTROL THE EFFECT FROM HERE
const WIDTH = 320;
const HEIGHT = 450;
const STRIPS = 16;
const BEND = 70;

const cards = [
    {
        id: 1,
        label: "Tell What You Need",
        description: "One-to-one discussion about your requirements.",
        color: "#ef4444",
        Icon: Unplug,
    },
    {
        id: 2,
        label: "Proceed to Our Next Step",
        description: "We understand your needs and plan the next step.",
        color: "#22c55e",
        Icon: BadgeCheck,
    },
    {
        id: 3,
        label: "Build Your Solution",
        description: "We transform your ideas into practical solutions.",
        color: "#000000",
        Icon: Cog,
    },
    {
        id: 4,
        label: "Launch Successfully",
        description: "We deliver your project successfully.",
        color: "#4f46e5",
        Icon: PackageCheck,
    },
];

function CardFace({ item }) {
    const { Icon } = item;

    return (
        <div
            className="group relative flex h-full w-full flex-col justify-end overflow-hidden bg-white"
            style={{
                backgroundImage: `radial-gradient(circle at 15% 40%, ${item.color}55, transparent 55%)`,
            }}
        >
            <Image
                alt=""
                src="/maina.gif"
                fill
                unoptimized
                className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            <Icon className="absolute left-6 top-6 text-black group-hover:text-white" />

            <div className="relative p-6 group-hover:bg-black/40">
                <h3 className="text-3xl font-bold text-black group-hover:text-white">
                    {item.label}
                </h3>

                <p className="mt-4 text-lg text-gray-600 group-hover:text-white">
                    {item.description}
                </p>
            </div>
        </div>
    );
}

export default function Project() {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const track = trackRef.current;

            const slots = gsap.utils.toArray(".card-slot");

            const stripWidth = WIDTH / STRIPS;

            // FIRST CARD CENTER POSITION
            const getStartX = () => {
                return (
                    window.innerWidth / 2 -
                    slots[0].offsetWidth / 2
                );
            };

            // LAST CARD CENTER POSITION
            const getEndX = () => {
                const lastCard = slots[slots.length - 1];

                return (
                    window.innerWidth / 2 -
                    (lastCard.offsetLeft + lastCard.offsetWidth / 2)
                );
            };

            // CARD BEND EFFECT
            const bendCards = () => {
                const half = window.innerWidth / 2;
                const trackX = gsap.getProperty(track, "x");

                slots.forEach((slot) => {
                    const center =
                        trackX +
                        slot.offsetLeft +
                        WIDTH / 2;

                    const near = gsap.utils.clamp(
                        0,
                        1,
                        1 - Math.abs(center - half) / half
                    );

                    const strength =
                        near * near * (3 - 2 * near);

                    const angle =
                        (BEND * Math.PI / 180) * strength || 0.0001;

                    const radius = WIDTH / angle;

                    slot.querySelectorAll(".strip").forEach((strip, i) => {
                        const s =
                            (i + 0.5) * stripWidth - WIDTH / 2;

                        const phi = s / radius;

                        const x =
                            radius * Math.sin(phi) - s;

                        const z =
                            -radius * (1 - Math.cos(phi));

                        strip.style.transform = `
                            translate3d(${x}px, 0, ${z}px)
                            rotateY(${phi}rad)
                        `;
                    });
                });
            };

            // MAIN SCROLL ANIMATION
            gsap.fromTo(
                track,
                {
                    x: getStartX,
                },
                {
                    x: getEndX,
                    ease: "none",

                    onUpdate: bendCards,

                    scrollTrigger: {
                        trigger: sectionRef.current,

                        start: "top top",

                        end: () =>
                            `+=${Math.abs(getStartX() - getEndX())}`,

                        pin: true,

                        scrub: 1,

                        invalidateOnRefresh: true,

                        onRefresh: bendCards,
                    },
                }
            );

            bendCards();

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative flex h-screen w-full flex-col justify-center gap-12 overflow-hidden bg-white"
        >
            {/* HEADING */}
            <h2 className="text-center text-4xl font-bold md:text-6xl">
                See Our Latest Build
                <br />
                For you
            </h2>

            {/* CARD TRACK */}
            <div
                className="relative w-full"
                style={{ height: HEIGHT }}
            >
                <div
                    ref={trackRef}
                    className="absolute left-0 top-0 flex w-max gap-10"
                >
                    {cards.map((item) => (
                        <div
                            key={item.id}
                            className="card-slot shrink-0"
                            style={{
                                width: WIDTH,
                                height: HEIGHT,
                                perspective: 900,
                            }}
                        >
                            <div
                                className="group relative h-full w-full"
                                style={{
                                    transformStyle: "preserve-3d",
                                }}
                            >
                                {Array.from(
                                    { length: STRIPS },
                                    (_, i) => (
                                        <div
                                            key={i}
                                            className="strip absolute top-0 h-full overflow-hidden"
                                            style={{
                                                left: (i * WIDTH) / STRIPS,
                                                width:
                                                    WIDTH / STRIPS + 1,
                                            }}
                                        >
                                            <div
                                                className="absolute top-0 h-full"
                                                style={{
                                                    width: WIDTH,
                                                    left:
                                                        (-i * WIDTH) / STRIPS,
                                                }}
                                            >
                                                <CardFace item={item} />
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
