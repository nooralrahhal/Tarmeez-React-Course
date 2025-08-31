import { useState } from "react";

function App() {
  const [pending, setPending] = useState(0);
  const [completed, setCompleted] = useState(0);

  async function handleClick() {
    setPending(pending + 1);
    await delay(3000);
    setPending((pending) => {
      return pending - 1;
    });
    setCompleted((completed) => {
      return completed + 1;
    });
  }

  return (
    <div className="flex flex-col gap-3 justify-center items-center m-20">
      <h3>Pending: {pending}</h3>
      <h3>Completed: {completed}</h3>
      <button
        onClick={handleClick}
        className="bg-amber-950 border-2 border-amber-500 px-5 py-2 text-white cursor-pointer"
      >
        Buy
      </button>
    </div>
  );
}

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export default App;
