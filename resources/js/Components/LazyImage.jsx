import React, { useState, useEffect, useRef } from 'react';

export default function LazyImage({ src, alt, className = '', placeholderColor = 'bg-gray-200', ...props }) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isInView, setIsInView] = useState(false);
    const imgRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsInView(true);
                        observer.disconnect();
                    }
                });
            },
            {
                rootMargin: '50px', // Start loading 50px before it enters the viewport
            }
        );

        if (imgRef.current) {
            observer.observe(imgRef.current);
        }

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <div 
            ref={imgRef} 
            className={`relative overflow-hidden ${placeholderColor} ${className}`}
        >
            {/* Blur placeholder or skeleton can go here */}
            {!isLoaded && (
                <div className="absolute inset-0 animate-pulse bg-gray-300"></div>
            )}
            
            {isInView && (
                <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    onLoad={() => setIsLoaded(true)}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${className}`}
                    {...props}
                />
            )}
        </div>
    );
}
