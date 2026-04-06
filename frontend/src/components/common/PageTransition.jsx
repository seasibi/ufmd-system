import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const PageTransition = ({ children }) => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [displayChildren, setDisplayChildren] = useState(children);
  const isFirstMount = useRef(true);
  const mainRef = useRef(null);

  useEffect(() => {
    if (isFirstMount.current) {
      // Initial mount - just fade in
      isFirstMount.current = false;
      const timeout = setTimeout(() => {
        setIsVisible(true);
      }, 50);
      return () => clearTimeout(timeout);
    }

    // Route change - fade out, update, fade in
    setIsVisible(false);
    
    const timeout = setTimeout(() => {
      // Reset scroll position
      if (mainRef.current) {
        const scrollableParent = mainRef.current.closest('.overflow-auto');
        if (scrollableParent) {
          scrollableParent.scrollTop = 0;
        }
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      
      setDisplayChildren(children);
      
      // Small delay before fade in for smoother effect
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    }, 100);

    return () => clearTimeout(timeout);
  }, [location.pathname, children]);

  return (
    <div
      ref={mainRef}
      className="transition-container"
      style={{ 
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1), transform 400ms cubic-bezier(0.4, 0, 0.2, 1)'
      }}
    >
      {displayChildren}
    </div>
  );
};

export default PageTransition;
