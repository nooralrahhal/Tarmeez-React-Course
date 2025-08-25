import "./index.css";
import { MyHeader } from "./Components/MyHeader";
import { Posts } from "./Components/Posts";
import { SideMenu } from "./Components/SideMenu";

function App() {
  const posts = [
    {
      id: 1,
      title: "أكاديمية ترميز",
      content: "أكاديمية مخصصة لتعليم البرمجة بمختلف لغاتها وتقنياتها",
    },
    { id: 2, title: "hello world", content: "This is the hello world article" },
    { id: 3, title: "post 3", content: "This is the body of post 3" },
  ];

  const myPosts = posts.map((post) => {
    return <Posts key={post.id} title={post.title} content={post.content} />;
  });
  return (
    <>
      <MyHeader />
      <div className="flex justify-center">
        <div className="w-[70%] flex justify-center">
          <div className="w-[60%]">{myPosts}</div>

          <div className=" w-[30%] mt-6">
            <SideMenu />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
