import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { logPageView } from "./analytics";

export default function RouteTracker() {
  const location = useLocation();

  useEffect(() => {
    logPageView(location.pathname);
  }, [location]);

  return null;
}