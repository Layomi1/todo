import Header from "./Header";
import StatusBar from "./StatusBar";
import TodoContainer from "./TodoContainer";

const Layout = () => {
  return (
    <div className="h-full grid ">
      <Header />
      <TodoContainer />
      <StatusBar />
    </div>
  );
};

export default Layout;
