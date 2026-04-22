import React, { useEffect, useRef } from "react";
import "./Hero.css";
import Navbar from "./Navbar";
import { gsap } from "gsap";

const HeroSection = () => {
    const contentRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Entrance animations
            const tlHero = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });

            // Check if elements exist before animating
            if (contentRef.current) {
                gsap.set(contentRef.current.querySelectorAll("h1, p, button"), { opacity: 0, y: 80 });

                tlHero.to(".main-cake", { scale: 1, opacity: 1, rotation: 0, duration: 1.2, ease: "back.out(1.7)" })
                    .to(contentRef.current.querySelector("h1"), { y: 0, opacity: 1 }, "-=0.8")
                    .to(contentRef.current.querySelector("p"), { y: 0, opacity: 1 }, "-=0.6")
                    .to(contentRef.current.querySelector("button"), { y: 0, opacity: 1 }, "-=0.6");
            }

            gsap.set(".main-cake", { scale: 0.8, opacity: 0, rotation: -10 });
            gsap.set(".decoration", { scale: 0, opacity: 0 });

            // Smooth Floating Animation (Sine Wave)
            const decorations = document.querySelectorAll(".decoration");
            decorations.forEach((el, index) => {
                // Entrance
                gsap.to(el, { scale: 1, opacity: 1, duration: 0.5, delay: index * 0.1 });

                // Continuous Float
                gsap.to(el, {
                    y: "-=15",
                    duration: 2 + Math.random(),
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: Math.random() * 2
                });
            });

            // Mouse Parallax Animation
            const handleMouseMove = (e) => {
                const { clientX, clientY } = e;
                const centerX = window.innerWidth / 2;
                const centerY = window.innerHeight / 2;

                const moveX = (clientX - centerX) / 50;
                const moveY = (clientY - centerY) / 50;

                gsap.to(".decoration", {
                    x: (i) => moveX * (i % 2 === 0 ? 1 : -1) * 2,
                    y: (i) => moveY * (i % 3 === 0 ? 1 : -1) * 2 - 15,
                    duration: 1,
                    ease: "power2.out",
                    overwrite: "auto" // Prevent conflict with float
                });

                gsap.to(".main-cake", {
                    x: moveX * -0.5,
                    y: moveY * -0.5,
                    duration: 1,
                    ease: "power2.out"
                });
            };

            window.addEventListener("mousemove", handleMouseMove);

            return () => {
                window.removeEventListener("mousemove", handleMouseMove);
            };
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="hero">
            <Navbar />
            <div className="hero-container">
                <div className="hero-left">
                    <img src="/images/whole_birthday_cake.png" alt="Birthday Cake" className="main-cake" />
                    <img src="/images/candle.png" alt="Candle" className="decoration decoration1" />
                    <img src="/images/balloon.png" alt="Balloon" className="decoration decoration2" />
                    <img src="/images/strawberry.png" alt="Strawberry" className="decoration decoration3" />
                    <img src="/images/sprinkle.png" alt="Sprinkle" className="decoration decoration4" />
                    <img src="/images/candle.png" alt="Candle" className="decoration decoration5" />
                    <img src="/images/balloon.png" alt="Balloon" className="decoration decoration6" />
                    <img src="/images/strawberry.png" alt="Strawberry" className="decoration decoration7" />
                    <img src="/images/sprinkle.png" alt="Sprinkle" className="decoration decoration8" />
                    <img src="/images/candle.png" alt="Candle" className="decoration decoration9" />
                    <img src="/images/balloon.png" alt="Balloon" className="decoration decoration10" />
                    <img src="/images/strawberry.png" alt="Strawberry" className="decoration decoration11" />
                    <img src="/images/sprinkle.png" alt="Sprinkle" className="decoration decoration12" />
                </div>

                <div className="hero-content" ref={contentRef}>
                    <h1>HAPPY BIRTHDAY</h1>
                    <p>Make every wish come true with our handcrafted birthday cakes.</p>
                    <button className="hero-btn">Order Now</button>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
