import { useState } from "react";
import Icon from "./Icon";

// A dish photo that falls back to an icon when the file is missing
const DishPhoto = ({ src, className }) => {
  const [failed, setFailed] = useState(false);
  return src && !failed ? (
    <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} className={`shrink-0 object-cover ${className}`} />
  ) : (
    <span className={`shrink-0 flex items-center justify-center bg-brand-soft text-brand ${className}`}><Icon name="menu" /></span>
  );
};

export default DishPhoto;
