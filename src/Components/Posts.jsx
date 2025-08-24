export function Posts(props) {
  return (
    <section className="p-[1.2rem] border-teal-800 border-6 m-[1.5rem] text-center">
      {props.children}
      <h2 className="p-3 font-bold text-xl font-family">{props.title}</h2>
      <hr />
      <p className="p-3 font-family">{props.content}</p>
    </section>
  );
}
