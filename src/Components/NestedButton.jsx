export function NestedButton(props) {
  return (
    <button className="bg-purple-800 text-white py-[0.6rem] px-[0.8rem] cursor-pointer m-4 rounded-lg shadow-[0_10px_10px_rgba(0,0,0,0.6)] hover:bg-purple-950">
      {props.title} {props.icon}
      {props.children}
    </button>
  );
}
