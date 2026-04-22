import React, { useEffect, useRef } from "react";
import "./Hero.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const StorySection = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tlText = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 20%",
                },
            });

            tlText.from(sectionRef.current.querySelector("h2"), {
                x: 100,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
            })
                .from(sectionRef.current.querySelector(".cake-desc"), {
                    x: 100,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                }, "-=0.3");

            const decorations = [
                { cls: ".decoration1", x: 100, y: 300 },
                { cls: ".decoration2", x: -790, y: 850 },
                { cls: ".decoration3", x: -300, y: 950 },
                { cls: ".decoration4", x: -380, y: 800 },
                { cls: ".decoration5", x: -720, y: 580 },
                { cls: ".decoration6", x: -1230, y: 530 },
                { cls: ".decoration7", x: -80, y: 500 },
                { cls: ".decoration8", x: -90, y: 360 },
            ];

            decorations.forEach(decoration => {
                gsap.to(decoration.cls, {
                    x: decoration.x,
                    y: decoration.y,
                    opacity: 0,
                    ease: "power2.inOut",
                    scrollTrigger: {
                        trigger: '.section1',
                        start: "top 80%",
                        end: "top 30%",
                        scrub: true,
                    }
                });
            });

            gsap.fromTo(
                ".paper",
                { x: 0, y: 0, scale: 1 },
                {
                    x: -10,
                    y: 300,
                    scale: 0.7,
                    ease: "power1.out",
                    scrollTrigger: {
                        trigger: ".section1",
                        start: "top 30%",
                        end: "top -20%",
                        scrub: true,
                    },
                }
            );

            gsap.fromTo(
                ".confetti",
                { y: -3, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: ".paper",
                        start: "top 10%",
                        end: "top 20%",
                        scrub: true,
                    },
                }
            );

            gsap.to(".slice", {
                x: 1400,
                y: 1310,
                scale: 4.1,
                ease: "power1.inOut",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top -10%",
                    end: "bottom 10%",
                    scrub: true,
                    onUpdate: (self) => {
                        if (self.progress > 0) {
                            gsap.set(".confetti", { opacity: 0 });
                        } else {
                            gsap.set(".confetti", { opacity: 1 });
                        }
                    },
                },
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="section1" ref={sectionRef}>
            <div className="one">
                <div className="section1-bg"></div>

                <div className="text">
                    <h2>The Art of Celebration</h2>
                    <p className="cake-desc">
                        From the moment the first egg is cracked and the flour is sifted, a magical journey begins.
                        Our bakers pour love and creativity into every batter, mixing rich flavors and premium ingredients
                        to perfection. As the cakes bake to golden fluffiness, the kitchen fills with the scent of vanilla
                        and joy. Then comes the artistry—smooth layers of buttercream, vibrant drizzles of icing, and
                        delicate placements of fruits and sprinkles. Each cake is not just a dessert but a masterpiece,
                        crafted to be the centerpiece of your most cherished memories. A slice of happiness, ready to be shared.
                    </p>
                </div>

                <h1 className="birthday-title">HAPPY BIRTHDAY</h1>
                <img src="/images/paper1.png" alt="Texture" className="paper" />
                <img src="/images/mixer.png" alt="Mixer" className="mixer" />
                <img src="/images/cake_slice_candle.png" alt="Cake Slice" className="slice" />
                <img src="/images/confetti_stream.png" alt="Confetti" className="confetti" />
            </div>
            <div className="two">
                <h1>Your Perfect Celebration Awaits!</h1>
            </div>
        </div>
    );
};

export default StorySection;
