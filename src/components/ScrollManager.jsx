import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const isFirstLoad = useRef(true);

  useLayoutEffect(() => {
    const opensOnHash = isFirstLoad.current && location.hash;
    isFirstLoad.current = false;

    // The browser restores the position itself on back and forward.
    if (navigationType === 'POP' && !opensOnHash) {
      return;
    }

    const target = location.hash && document.getElementById(location.hash.slice(1));

    if (target) {
      target.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [location, navigationType]);

  return null;
}

export default ScrollManager;
