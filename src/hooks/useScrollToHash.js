import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Custom hook to handle smooth scrolling to hash elements
 * and scroll to top when navigating to new pages
 */
const useScrollToHash = () => {
    const location = useLocation();

    useEffect(() => {
        // If there's a hash in the URL, scroll to that element
        if (location.hash) {
            // Small delay to ensure the page has rendered
            setTimeout(() => {
                const element = document.querySelector(location.hash);
                if (element) {
                    element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                    });
                }
            }, 100);
        } else {
            // No hash, scroll to top smoothly
            window.scrollTo({
                top: 0,
                behavior: 'smooth',
            });
        }
    }, [location]);

    return null;
};

export default useScrollToHash;
