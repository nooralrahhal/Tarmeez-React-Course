import { useState } from "react";
import "./index.css";

function App() {
  const [player, setPlayer] = useState({
    firstName: "Noor",
    lastName: "Alrahhal",
    score: 10,
  });

  function handlePlusClick() {
    console.log("increased!");
    setPlayer({
      ...player,
      score: player.score + 1,
    });
  }

  function handleFirstNameChange(e) {
    setPlayer({
      ...player,
      firstName: e.target.value,
    });
  }

  function handleLastNameChange(e) {
    setPlayer({
      ...player,
      lastName: e.target.value,
    });
  }

  return (
    <div className="flex flex-col justify-center items-center m-24">
      <label className="font-bold text-2xl">
        Score: <b>{player.score}</b>{" "}
        <button
          onClick={handlePlusClick}
          className="bg-red-400 cursor-pointer rounded-full w-14 h-14 ml-5 hover:bg-red-950 hover:text-white"
        >
          +1
        </button>
      </label>
      <label className="font-bold text-2xl">
        First name:
        <input
          value={player.firstName}
          onChange={handleFirstNameChange}
          className="border-4 border-red-400 m-5 px-2 py-1 text-red-900"
        />
      </label>
      <label className="font-bold text-2xl">
        Last name:
        <input
          value={player.lastName}
          onChange={handleLastNameChange}
          className="border-4 border-red-400 m-5 px-2 py-1 text-red-900"
        />
      </label>
    </div>
  );
}

export default App;
