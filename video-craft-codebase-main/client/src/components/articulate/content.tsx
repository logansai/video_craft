interface Props {
  title: string;
  content: string;
}

function Content(p: Props) {
  return (
    <>
      {" "}
      <div className="flex-col  flex gap-2">
        <div className="">{p.title}</div>
        <div className="text-justify text-amber-900">{p.content}</div>
      </div>
    </>
  );
}
export default Content;
