import { SignupForm } from "../components/SignupForm";

export const Signup = () => {
  return (
    <div className="container-fluid flex-fill d-flex flex-column justify-content-center align-items-center">
      <h1 className="mb-3">Sign Up</h1>
      <SignupForm />
    </div>
  );
};
