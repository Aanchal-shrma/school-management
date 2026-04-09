import Input from "../components/Input";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-4">
        Create your PopX account
      </h2>

      <Input label="Full Name" placeholder="Enter full name" />
      <Input label="Phone number" placeholder="Enter phone number" />
      <Input label="Email address" placeholder="Enter email address" />
      <Input label="Password" type="password" placeholder="Enter password" />
      <Input label="Company name" placeholder="Enter company name" />

      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-1">
          Are you an Agency?
        </p>
        <div className="flex gap-4">
          <label>
            <input type="radio" name="agency" className="mr-1" /> Yes
          </label>
          <label>
            <input type="radio" name="agency" className="mr-1" /> No
          </label>
        </div>
      </div>

      <Button text="Create Account" onClick={() => navigate("/profile")} />
    </div>
  );
};

export default Signup;