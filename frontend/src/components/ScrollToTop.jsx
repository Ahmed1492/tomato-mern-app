import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { key, hash } = useLocation(); // key changes on every link click

  useEffect(() => {
    // Wait until the new page is rendered. Links such as /#app-download go to
    // that section, everything else goes to the top.
    const timeoutId = setTimeout(() => {
      const section = hash && document.getElementById(hash.slice(1));
      if (section) section.scrollIntoView({ block: 'start' });
      else window.scrollTo(0, 0);
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [key, hash]);

  return null;
};

export default ScrollToTop;
