import { Link } from "react-router-dom";
import { RegisterUser } from "../apiCalls/apiCalls";
import { useState } from "react";

export const SignupForm = () => {
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    const email = event.target.email.value;
    const password = event.target.password.value;

    try {
      const data = await RegisterUser(email, password);
      if (!data) {
        setError("Registration failed: No data returned");
      } else {
        setSuccess(true);
      }
    } catch (error) {
      setError("Registration failed: " + error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error &&
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      }
      {success &&
        <div className="alert alert-success" role="alert">
          Registration successful! You can now log in.
        </div>
      }
      <div className="form-group">
        <label htmlFor="email">Email address</label>
        <input
          type="text"
          pattern="^[A-Za-z0-9]{3,}@[A-Za-z]{5,}\.[A-Za-z]{2,}$"
          className="form-control"
          id="email"
          placeholder="Enter email"
          required
          onInvalid={e => e.target.setCustomValidity("El email debe tener al menos 3 caracteres (letras o números) antes de la @, al menos 5 letras después de la @ y antes del punto, y al menos 2 letras después del punto. No se permiten caracteres especiales.")}
          onInput={e => e.target.setCustomValidity("")}
          />
      </div>
      <div className="form-group mb-2">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          pattern=".{4,12}"
          className="form-control"
          id="password"
          placeholder="Password"
          required
          onInvalid={e => e.target.setCustomValidity("La contraseña debe tener entre 4 y 12 caracteres.")}
          onInput={e => e.target.setCustomValidity("")}
        />
      </div>
      <button type="submit" className="btn btn-primary">Submit</button>
      <Link to="/login">
        <button className="btn btn-link" type="button">
          Already have an account? Log in
        </button>
      </Link>
    </form>
  );
};