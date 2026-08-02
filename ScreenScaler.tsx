import React, { useEffect, useState, useRef } from "react";

interface ScreenScalerProps {
  children: React.ReactNode;
}

export const ScreenScaler: React.FC<ScreenScalerProps> = ({ children }) => {
  const [scale, setScale] = useState<number>(1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      const targetWidth = 1920;
      const targetHeight = 1080;
      
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      // Calculate the scale based on the smaller ratio
      const scaleX = windowWidth / targetWidth;
      const scaleY = windowHeight / targetHeight;
      const scaleValue = Math.min(scaleX, scaleY);
      
      // Prevent scaling from going to extreme extremes or negative
      setScale(Math.max(scaleValue, 0.15));
    };

    // Initial scale calculation
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-[#0a0a0c] select-none">
      <div
        ref={containerRef}
        style={{
          width: "1920px",
          height: "1080px",
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          transition: "transform 0.1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        className="relative flex flex-col overflow-hidden bg-black text-white shadow-2xl shrink-0"
        id="xbox-viewport-container"
      >
        {children}
      </div>
    </div>
  );
};
