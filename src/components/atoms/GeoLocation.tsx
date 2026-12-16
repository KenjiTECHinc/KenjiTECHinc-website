// src/components/atoms/GeoLocation.tsx
import { useState, useEffect } from 'react';

interface GeoLocationData {
    city: string;
    country: string;
}

export function GeoLocation() {
    const [location, setLocation] = useState<GeoLocationData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Call the Vercel serverless function we just created
        fetch('../../api/geolocation')
            .then((response) => response.json())
            .then((data: GeoLocationData) => {
                setLocation(data);
                setIsLoading(false);
            })
            .catch((error) => {
                console.error("Failed to fetch location data", error);
                setIsLoading(false);
            });
    }, []);

    // Show a tiny loading state or nothing at all while it fetches
    if (isLoading) {
        return <span className="opacity-0 transition-opacity">Loading...</span>;
    }

    return (
        <div className="mt-4 inline-flex h-[26px] items-center rounded-xs bg-primary-100 px-2 text-[12px] font-medium tracking-[0.02em] text-primary-650">
            Hi user from {location.city}, {location.country}! 🌍
        </div>
    );
}
