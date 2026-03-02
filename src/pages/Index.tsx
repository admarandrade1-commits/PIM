import { Navigate, redirect } from "react-router-dom";

// Redirect Index to CatalogPage as main entry point
const Index = () => {
   return <Navigate to="/catalog" replace />;
};

export default Index;
