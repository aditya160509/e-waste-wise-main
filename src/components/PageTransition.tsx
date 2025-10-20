import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

const PageTransition = ({ children }: PageTransitionProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Reset visibility when route changes
    setIsVisible(false);
    
    // Use requestAnimationFrame to ensure smooth transition
    const timer = requestAnimationFrame(() => {
      setIsVisible(true);
    });

    return () => cancelAnimationFrame(timer);
  }, [location.pathname]);

  return (
    <div 
      className={`${
        isVisible ? 'page-fade-enter-active' : 'page-fade-enter'
      }`}
      style={{
        transform: isVisible ? 'scale(1)' : 'scale(0.98)',
        filter: isVisible ? 'blur(0px)' : 'blur(4px)',
        transition: 'opacity 250ms ease-out, transform 250ms ease-out, filter 250ms ease-out'
      }}
    >
      {children}
    </div>
  );
};

export default PageTransition;