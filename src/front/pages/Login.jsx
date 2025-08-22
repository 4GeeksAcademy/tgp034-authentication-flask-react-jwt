import { LoginForm } from "../components/LoginForm";

export const Login = () => {
	return (
		<div className="container-fluid flex-fill d-flex flex-column justify-content-center align-items-center">
			<h1 className="mb-3">Login</h1>
			<LoginForm />
		</div>
	);
};