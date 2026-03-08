import { useState } from "react";
import dynamic from "next/dynamic";


const ElectricityComponent = dynamic(()=> import('./component/ElectricityComponent'),{ssr:true})
const ElectricityAmountComponent = dynamic(()=> import('./component/ElectricityAmountComponent'),{ssr:true})


export default function Electricity(){
    const [tab, setTab] = useState<'provider'| 'amount'>("provider");
    
    return(
        <div>
           {tab == "provider" && <ElectricityComponent setCurrentTab={setTab as any} />}
           {tab == "amount" && <ElectricityAmountComponent  setCurrentTab={setTab as any} />}
        </div>
    )
}