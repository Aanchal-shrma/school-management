const Button = ({ text, onClick, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full bg-purple-600 text-white py-2 rounded-md font-medium hover:bg-purple-700 transition cursor-pointer "
    >
      {text}
    </button>
  );
};

export default Button;