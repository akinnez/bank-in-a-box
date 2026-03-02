import Button from "../Button";

type Props = {
  title: string;
  description: string;
  buttonText: string;
  onClick?: () => void;
};

export default function SideCard({
  title,
  description,
  buttonText,
  onClick,
}: Props) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
      <h3 className="text-sm font-semibold text-gray-900 mb-2">{title}</h3>

      <p className="text-xs text-gray-500 mb-6">{description}</p>

      <Button onClick={onClick} className="w-full rounded-full! ">
        {buttonText}
      </Button>
    </div>
  );
}
