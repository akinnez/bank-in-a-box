import { useState } from "react";
import dynamic from "next/dynamic";

const SendMoneyComponent = dynamic(()=> import('./SendMoneyComponent'),{ssr:true})
const SendMoneyAmountComponent = dynamic(()=> import('./SendMoneyAmountComponent'),{ssr:true})


export default function Transfers({setTransferTab}:{setTransferTab:any}){
    const [tab, setTab] = useState<'provider'| 'amount'>("provider");
    
    return(
        <div>
           {tab == "provider" && <SendMoneyComponent setTransferTab={setTransferTab} setCurrentTab={setTab as any} />}
           {tab == "amount" && <SendMoneyAmountComponent  setCurrentTab={setTab as any} />}
        </div>
    )
}