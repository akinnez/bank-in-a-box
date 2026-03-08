export default function AmountList({setValue, selectedAmount}:{setValue:any,selectedAmount:string}){
    return (
        <>
        
        <div className="grid grid-cols-3 gap-5 my-5">
          {amountList.map((e) => (
            <div
              key={e.value}
              onClick={() => {
                setValue("amount", e.value, { shouldValidate: true });
              }}
              className={`border rounded-md px-2 py-3 text-sm text-center ${
                selectedAmount == e.value
                  ? "border-button bg-[#FFF3D4]! text-secondary"
                  : "border-gray-400 text-gray-900"
              }`}
            >
              {e.label}
            </div>
          ))}
        </div>
        </>
    )
}


const amountList: Option[] = [
  {
    label: "N100",
    value: "100",
  },
  {
    label: "N200",
    value: "200",
  },
  {
    label: "N500",
    value: "500",
  },
  {
    label: "N1,000",
    value: "1000",
  },
  {
    label: "N2,000",
    value: "2000",
  },
  {
    label: "N3,000",
    value: "3000",
  },
];