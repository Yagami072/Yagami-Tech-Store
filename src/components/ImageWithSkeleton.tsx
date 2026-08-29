import React, { useState } from "react";
import { ImageOff } from "lucide-react";

interface ImageWithSkeletonProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  skeletonClassName?: string;
}

export function ImageWithSkeleton({ fallbackSrc, skeletonClassName = "", className = "", onError, ...props }: ImageWithSkeletonProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative w-full h-full overflow-hidden ${skeletonClassName}`}>
      {/* Skeleton (shown until image loads or error) */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
           {/* Optional: Add a subtle icon or shimmer effect here */}
        </div>
      )}

      {/* Error State */}
      {hasError && (
        <div className="absolute inset-0 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <ImageOff className="w-8 h-8 text-gray-400 dark:text-gray-500 opacity-50" />
        </div>
      )}

      {/* Actual Image */}
      <img
        {...props}
        className={`${className} transition-opacity duration-200 ${
          isLoaded && !hasError ? "opacity-100" : "opacity-0"
        }`}
        onLoad={(e) => {
          setIsLoaded(true);
          if (props.onLoad) props.onLoad(e);
        }}
        onError={(e) => {
          if (fallbackSrc && !hasError) {
             e.currentTarget.src = fallbackSrc;
             setHasError(true); // Treat fallback as loaded, but just track error for fallback usage if needed
          } else {
             setHasError(true);
             setIsLoaded(true); // Stop skeleton
          }
          if (onError) onError(e);
        }}
      />
    </div>
  );
}
