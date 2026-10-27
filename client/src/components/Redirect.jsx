import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Safe replacement for <Navigate>: in some React Router versions its effect
// returns a promise, which crashes React when the page unmounts.
export default function Redirect({ to, state, replace = true }) {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(to, { state, replace });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
