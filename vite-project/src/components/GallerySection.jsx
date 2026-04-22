import React, { useEffect, useRef } from "react";
import "./GallerySection.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GallerySection = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(sectionRef.current.querySelectorAll(".gallery-item"), {
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                }
            });
        });
        return () => ctx.revert();
    }, []);

    return (
        <div className="gallery-section" ref={sectionRef}>
            <h2>Our Masterpieces</h2>
            <div className="gallery-grid">
                <div className="gallery-item">
                    <img src="/images/cake_1.png" alt="Chocolate Bliss" />
                    <p>Chocolate Bliss</p>
                </div>
                <div className="gallery-item">
                    <img src="/images/cake_2.png" alt="Floral Fantasy" />
                    <p>Floral Fantasy</p>
                </div>
                <div className="gallery-item">
                    <img src="/images/cake_3.png" alt="Unicorn Dream" />
                    <p>Unicorn Dream</p>
                </div>
            </div>
        </div>
    );
};

export default GallerySection;
