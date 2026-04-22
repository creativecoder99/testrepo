import React, { useEffect, useRef } from "react";
import "./CakeAssemblySection.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CakeAssemblySection = () => {
    const sectionRef = useRef(null);
    const cakeContainerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=500%", // Increased from 300% to make it slower/smoother
                    scrub: 1.5, // Increased scrub smoothing
                    pin: true,
                },
            });

            // Step 1: Base enters
            tl.from(".layer-base", { y: 200, opacity: 0, scale: 0.8, duration: 1.5 })
                .to(".text-1", { opacity: 1, duration: 1 }, "<+=0.5") // Text comes in slightly after layer starts

                // Step 2: Frosting appears
                .to(".text-1", { opacity: 0, duration: 0.5 }, "+=0.5") // Hold text briefly
                .from(".layer-frosting", { y: -100, opacity: 0, scale: 1.1, duration: 1.5 })
                .to(".text-2", { opacity: 1, duration: 1 }, "<+=0.5")

                // Step 3: Drip flows down
                .to(".text-2", { opacity: 0, duration: 0.5 }, "+=0.5")
                .from(".layer-drip", { y: -100, opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)", duration: 1.5 })
                .to(".layer-drip", { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", duration: 1.5 }, "<")
                .to(".text-3", { opacity: 1, duration: 1 }, "<+=0.5")

                // Step 4: Toppings rain down
                .to(".text-3", { opacity: 0, duration: 0.5 }, "+=0.5")
                .from(".layer-toppings", { y: -300, opacity: 0, stagger: 0.1, duration: 2, ease: "bounce.out" })
                .to(".text-4", { opacity: 1, duration: 1 }, "<+=0.5");

        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="cake-assembly-section" ref={sectionRef}>
            <h2 className="assembly-title">Build Your Dream Cake</h2>
            <div className="text-container">
                <p className="assembly-text text-1">Start with a fluffy sponge base and beautiful sunflower</p>
                <p className="assembly-text text-2">Add a layer of rich pink buttercream...</p>
                <p className="assembly-text text-3">Drizzle with decadent chocolate ganache...</p>
                <p className="assembly-text text-4">Top with fresh berries and joy!</p>
            </div>

            <div className="cake-stage" ref={cakeContainerRef}>
                <img src="/images/cake_layer_base.png" alt="Base" className="cake-layer layer-base" />
                <img src="/images/cake_layer_frosting.png" alt="Frosting" className="cake-layer layer-frosting" />
                <img src="/images/cake_layer_drip.png" alt="Drip" className="cake-layer layer-drip" />

                {/* Reusing existing assets for toppings */}
                <div className="layer-toppings">
                    <img src="/images/strawberry.png" alt="Berry" className="topping t1" />
                    <img src="/images/sprinkle.png" alt="Sprinkle" className="topping t2" />
                    <img src="/images/strawberry.png" alt="Berry" className="topping t3" />
                    <img src="/images/candle.png" alt="Candle" className="topping t4" />
                </div>
            </div>
        </div>
    );
};

export default CakeAssemblySection;
