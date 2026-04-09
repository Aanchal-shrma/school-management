import Input from "../components/Input";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-2">
        Signin to your PopX account
      </h2>
      <p className="text-gray-500 mb-5 text-sm">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <Input label="Email Address" placeholder="Enter email address" />
      <Input label="Password" type="password" placeholder="Enter password" />

      <Button text="Login" onClick={() => navigate("/profile")} />
    </div>
  );
};

export default Login;