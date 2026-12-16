import { Navigate } from "react-router-dom";

// The standalone /saas page has been folded into the homepage.
// Keep the route alive so old links and bookmarks still land somewhere useful.
const Saas = () => <Navigate to="/" replace />;

export default Saas;
