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
            <Posts
              title="أكاديمية ترميز"
              content="أكاديمية مخصصة لتعليم البرمجة بمختلف لغاتها وتقنياتها"
            >
              <h1 className="font-extrabold text-3xl">20</h1>
            </Posts>
            <Posts
              title="hello world"
              content="This is the hello world article"
            />
            <Posts title="Post 3" content="This is the body of post 3" />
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
