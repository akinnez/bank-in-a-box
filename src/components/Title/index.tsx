const Title = ({ title, desc }: { title: string; desc?: string }) => (
  <div className="mt-4 mb-7">
    <h1 className="font-semibold text-black text-2xl">{title}</h1>
    <span className="text-gray-600 mt-4">{desc}</span>
  </div>
);
export default Title;
