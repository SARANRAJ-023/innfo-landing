'use client';

import React, { useState, useEffect, useRef } from 'react';

interface CounterItem {
    number: number;
    suffix: string;
    title: string;
}

export const CounterSection: React.FC = () => {
    const [animatedValues, setAnimatedValues] = useState<number[]>([0, 0, 0, 0]);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    // Counter data with four items
    const counterItems: CounterItem[] = [
        { number: 50, suffix: "+", title: "Properties Using" },
        { number: 5000, suffix: "+", title: "Bookings Tracked" },
        { number: 1500, suffix: "+", title: "Guests Onboarded" },
        { number: 3000, suffix: "+", title: "Service Requests Handled" }
    ];


    // Intersection Observer for viewport detection
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    // Reset counters to 0 and start animation
                    setAnimatedValues([0, 0, 0, 0]);
                    setIsVisible(true);
                } else {
                    // Stop animation when out of viewport
                    setIsVisible(false);
                }
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0.3 // Trigger when 30% of section is visible
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []); // Removed hasAnimated dependency

    // Counter animation logic
    useEffect(() => {
        if (!isVisible) return;

        const animationDuration = 2000; // 2 seconds
        const frameRate = 60; // 60 FPS
        const totalFrames = Math.ceil(animationDuration / (1000 / frameRate));

        const intervals = counterItems.map((item, index) => {
            let currentFrame = 0;

            const interval = setInterval(() => {
                const progress = currentFrame / totalFrames;
                // Easing function for smooth animation (ease-out)
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.ceil(easedProgress * item.number);

                setAnimatedValues(prev => {
                    const newValues = [...prev];
                    newValues[index] = currentValue;
                    return newValues;
                });

                currentFrame++;

                if (currentFrame > totalFrames) {
                    clearInterval(interval);
                }
            }, 1000 / frameRate);

            return interval;
        });

        // Cleanup function
        return () => {
            intervals.forEach(interval => clearInterval(interval));
        };
    }, [isVisible]); // Animation restarts whenever isVisible changes

    return (
        <section
            ref={sectionRef}
            className="py-16 bg-[#5c0c99]"
        >
            <div className="container mx-auto px-4">
                <div className="relative flex flex-col sm:flex-row sm:flex-wrap xl:flex-nowrap items-center justify-center gap-8 sm:gap-12 xl:gap-0">
                    {counterItems.map((item, index) => (
                        <div
                            key={index}
                            className="relative flex-1 text-center min-w-0 max-w-xs xl:max-w-none"
                        >
                            {/* Connecting lines - properly centered between counters */}
                            {index < counterItems.length - 1 && (
                                <div className="hidden xl:block absolute top-1/2 -right-12 w-24 h-px bg-white bg-opacity-30 transform -translate-y-1/2 z-0" />
                            )}

                            {/* Counter content */}
                            <div className="relative z-10 px-4">
                                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-none mb-2">
                                    {animatedValues[index]}{item.suffix}
                                </div>
                                <div className="text-white text-opacity-80 text-sm sm:text-base lg:text-lg">
                                    {item.title}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CounterSection;
