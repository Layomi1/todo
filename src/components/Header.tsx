import { useState } from "react";
// import headerBg from "../../public/header-bg.jpeg";

const Header = () => {
  const [toggleTheme, setToggleTheme] = useState(true);

  const handleToggleTheme = () => {
    setToggleTheme((prev) => !prev);
    console.log("toggle");
  };

  return (
    <div
      // style={{ backgroundImage: ` url ${headerBg} ` }}
      className={`header w-full flex items-center justify-between bg-cover bg-center bg-no-repeat`}
    >
      <h1 className="font-bold text-lg text-white z-10">To-do List</h1>
      <div>
        <button
          onClick={handleToggleTheme}
          className={`bg-black rounded-4xl border-black border-4 w-12 h-6 flex items-center `}
        >
          <span
            className={`w-6 h-6 bg-white  border-white border-2 rounded-full ${toggleTheme ? "transition-x-0" : "transition-x-8"}`}
          ></span>
        </button>
      </div>
    </div>
  );
};

export default Header;
