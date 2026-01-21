import React, { useEffect, useState, useMemo } from "react";

interface ResponsiveScaleProps {
    children: React.ReactNode;
    baseWidth?: number;
    baseHeight?: number;
}

export const ResponsiveScale: React.FC<ResponsiveScaleProps> = ({
    children,
    baseWidth = 1920,
    baseHeight = 1080,
}) => {
    const [aspectRatio, setAspectRatio] = useState(window.innerWidth / window.innerHeight);

    useEffect(() => {
        const handleResize = () => {
            setAspectRatio(window.innerWidth / window.innerHeight);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const scale = useMemo(() => {
        const scaleX = window.innerWidth / baseWidth;
        const scaleY = window.innerHeight / baseHeight;
        // We usually want to scale uniformly based on the smaller ratio to ensure fit
        return Math.min(scaleX, scaleY);
    }, [aspectRatio, baseWidth, baseHeight]);

    return (
        <div
            style={{
                transform: `scale(${scale})`,
                transformOrigin: "center center",
                width: `${baseWidth}px`,
                height: `${baseHeight}px`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "absolute",
                left: "50%",
                top: "50%",
                marginLeft: `-${baseWidth / 2}px`,
                marginTop: `-${baseHeight / 2}px`,
            }}
        >
            {children}
        </div>
    );
};
