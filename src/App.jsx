import "./index.css";
import { MyHeader } from "./Components/MyHeader";
import { Posts } from "./Components/Posts";
import { SideMenu } from "./Components/SideMenu";

function App() {
  return (
    <>
      <MyHeader />
      <div className="flex justify-center">
        <div className="w-[70%] flex justify-center">
          <div className="w-[60%]">
            <Posts />
            <Posts />
            <Posts />
            <Posts />
            <Posts />
            <Posts />
            <Posts />
          </div>

          <div className=" w-[30%] mt-6">
            <SideMenu />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
