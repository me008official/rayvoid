"use client"
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/service", label: "Services" },
    { href: "/project", label: "Project" },
    { href: "/about", label: "About" },
    { href: "/#faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
]

export default function Header() {
    const [active, setActive] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const pathname = usePathname()
    const headerRef = useRef(null)
    const dropdownRef = useRef(null)

    // scroll detect
    useEffect(() => {
        const onScroll = () => {
            const isScrolled = window.scrollY > 20
            setScrolled(isScrolled)
            if (!isScrolled) setActive(false)
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    // header shrink animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(headerRef.current, {
                width: "30%",
                backgroundColor: "#ffffff",
                padding: "12px 24px",
                ease: "none",
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "300px top",
                    scrub: 1,
                },
            })
        })
        return () => ctx.revert()
    }, [])

    // dropdown animation
    useEffect(() => {
        const panel = dropdownRef.current

        gsap.to(panel, {
            height: active ? "auto" : 0,
            autoAlpha: active ? 1 : 0,
            duration: 0.6,
            ease: "power3.inOut",
            overwrite: true,
        })

        gsap.to(panel.querySelectorAll("a"), {
            y: active ? 0 : -10,
            opacity: active ? 1 : 0,
            duration: active ? 0.4 : 0.2,
            delay: active ? 0.15 : 0,
            stagger: active ? 0.05 : 0,
            ease: "power2.out",
            overwrite: true,
        })
    }, [active])

    return (
        <header className="w-full flex justify-center items-center py-6 fixed top-0 z-99">
            <div ref={headerRef} className="relative w-full min-w-fit max-w-[1500px] flex justify-between">
                {/* Logo */}
                <div className="w-full flex items-center">
                    <Image className="w-10" src="/apple-touch-icon.png" width={500} height={500} alt="Rayvoid Main Logo" />
                </div>

                {/* Desktop links */}
                <nav className={`w-full gap-4 hidden ${scrolled ? "" : "lg:flex"}`}>
                    {navLinks.map(({ href, label }) => {
                        const isActive = pathname === href
                        return (
                            <div
                                key={href}
                                className={`group relative w-[150px] h-fit overflow-hidden ${isActive ? "bg-primary" : "bg-white/10 backdrop-blur-3xl text-white"}`}
                            >
                                <span className={`absolute inset-x-0 bottom-0 h-0 transition-all duration-300 ease-out group-hover:h-full ${isActive ? "bg-white" : "bg-primary"}`} />
                                <Link
                                    href={href}
                                    className={`relative z-10 flex items-center gap-2 py-1 px-3 transition-colors duration-300 ${isActive ? "text-white group-hover:text-black" : "group-hover:text-white"}`}
                                >
                                    {isActive && <span className="h-3 w-3 bg-white group-hover:bg-primary" />}
                                    {label}
                                </Link>
                            </div>
                        )
                    })}
                </nav>

                {/* Menu button */}
                <button
                    type="button"
                    onClick={() => setActive(!active)}
                    aria-label="Toggle menu"
                    aria-expanded={active}
                    className={`shrink-0 self-center p-2 bg-primary text-white cursor-pointer ${scrolled ? "" : "lg:hidden"}`}
                >
                    {active ? <X size={20} /> : <Menu size={20} />}
                </button>

                {/* Dropdown menu */}
                <div
                    ref={dropdownRef}
                    className={`invisible h-0 opacity-0 overflow-hidden absolute left-0 top-full w-full bg-white text-black rounded-b-xl shadow-[0_15px_25px_rgba(0,0,0,0.08)] ${scrolled ? "" : "lg:hidden"}`}
                >
                    <nav className="flex flex-col gap-1 px-6 pt-2 pb-4">
                        {navLinks.map(({ href, label }) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setActive(false)}
                                className={`py-2 px-3 transition-colors ${pathname === href ? "bg-primary text-white" : "hover:bg-primary hover:text-white"}`}
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    )
}