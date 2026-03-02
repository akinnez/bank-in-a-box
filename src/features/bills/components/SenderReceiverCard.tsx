import { accounts } from "@/stores/walletStore"
import { useSignal } from "nabd"

export default function SenderReceiverCard({packageName,number,setCurrentTab}:{packageName:string, number:string,setCurrentTab:any}){
   const virtualStore = useSignal<VirtualAccount[]>(accounts);
    
    return(
      <>
        <div className="grid grid-cols-3 gap-5 items-center">
           <div className="bg-gray-100 p-2.5 text-xs rounded-lg space-y-3">
                <span className=" text-gray-500">Sender</span>
                <p className="font-bold text-tertiary break-all">{virtualStore[0].accountName}</p>
                <span className="text-gray-500">{virtualStore[0].accountNumber}  | {virtualStore[0].bankName}</span>
           </div>
           <div className="flex gap-1 w-full">
            <div className="border-t border-gray-500 border-dashed p-1 w-full"></div>
           </div>
           <div>
            <div className="bg-gray-100 p-2.5 text-xs space-y-3 rounded-lg">
                <span className=" text-gray-500">Beneficiary</span>
                <p className="font-bold text-blue-500">{number}</p>
                <span className="text-gray-500">{packageName.toUpperCase()}</span>
           </div>
           <div className="flex justify-end mt-5">
            <button onClick={()=>setCurrentTab('provider')} className="flex justify-center border-none outline-none text-xs text-secondary! cursor-pointer">
                Change beneficiary
            </button>
        </div>
           </div>
         
        </div>
        
      </>
    )
}