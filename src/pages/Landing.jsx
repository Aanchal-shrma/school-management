import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-end h-full p-6">
      <div>
        <h1 className="text-xl font-bold mb-2">Welcome to PopX</h1>
        <p className="text-gray-500 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <button
          onClick={() => navigate("/signup")}
          className="w-full bg-purple-600 text-white py-2 rounded-md mb-3 cursor-pointer hover:bg-purple-700 transition"
        >
          Create Account
        </button>

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-purple-200 text-purple-700 py-2 rounded-md cursor-pointer hover:bg-purple-300 transition"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default Landing;