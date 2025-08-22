import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { PrivateComponent } from "../components/PrivateComponent";
import { AccessPrivate } from "../apiCalls/apiCalls";

export const Private = () => {

  const [hasAccess, setHasAccess] = useState(null);

  useEffect(() => {
    const verifyAccess = async () => {
      try {
        await AccessPrivate();
        setHasAccess(true);
      } catch (error) {
        setHasAccess(false);
      }
    };
    verifyAccess();
  }, []);

  if (hasAccess === null) {
    return <div className="container-fluid flex-fill d-flex flex-column justify-content-center align-items-center">Cargando...</div>;
  }

  if (!hasAccess) {
    return (
      <div className="container-fluid flex-fill d-flex flex-column justify-content-center align-items-center">
        <h1>You do not have access to this page.</h1>
        <div className="d-flex w-50 justify-content-evenly">
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
      </div>
    );
  }

  return <PrivateComponent />;
};