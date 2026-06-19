import React, { useState, useEffect } from 'react';

export const OptimizedImage = React.memo(function OptimizedImage({
  src,
  alt = '',
  className = '',
  skeletonClass = 'w-full h-full',
  loading = 'lazy'
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Reset state on src change
    setLoaded(false);
    setError(false);
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Skeleton / Placeholder */}
      {(!loaded || error) && (
        <div className={`absolute inset-0 bg-slate-200 dark:bg-slate-800 animate-pulse ${skeletonClass}`} />
      )}

      {src && !error ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        // Fallback icon/placeholder if no source or error occurs
        <div className="absolute inset-0 bg-slate-300 dark:bg-slate-800 flex items-center justify-center text-slate-500">
          <svg className="w-8 h-8 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
          </svg>
        </div>
      )}
    </div>
  );
});

export default OptimizedImage;
