import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function PageTransition({ children }) {
  const location = useLocation();
  const [display, setDisplay] = useState(children);
  const [transClass, setTransClass] = useState("page-enter");

  useEffect(() => {
    setTransClass("page-exit");
    const t = setTimeout(() => {
      setDisplay(children);
      setTransClass("page-enter");
    }, 180);
    return () => clearTimeout(t);
  }, [location.pathname]);

  return <div className={`page-transition ${transClass}`}>{display}</div>;
}
