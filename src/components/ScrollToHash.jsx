import useScrollToHash from '../hooks/useScrollToHash';

/**
 * Component wrapper for the scroll to hash hook
 * Place this inside the Router component
 */
const ScrollToHash = () => {
    useScrollToHash();
    return null;
};

export default ScrollToHash;
