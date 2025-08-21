import "./index.css";
import { MyHeader } from "./Components/MyHeader";
import { Posts } from "./Components/Posts";
import { SideMenu } from "./Components/SideMenu";

function App() {
  return (
    <>
      <MyHeader />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "60%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div style={{ width: "70%" }}>
            <Posts />
            <Posts />
            <Posts />
            <Posts />
            <Posts />
            <Posts />
            <Posts />
          </div>

          <div style={{ width: "30%", marginTop: "25px" }}>
            <SideMenu />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
