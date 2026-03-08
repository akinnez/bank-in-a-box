import { useState } from "react";
import dynamic from "next/dynamic";

const CableTVComponent = dynamic(()=> import('./component/CableTVComponent'),{ssr:true})
const CableTVAmountComponent = dynamic(()=> import('./component/CableTVAmountComponent'),{ssr:true})


export default function CableTV(){
    const [tab, setTab] = useState<'provider'| 'amount'>("provider");
    
    return(
        <div>
           {tab == "provider" && <CableTVComponent setCurrentTab={setTab as any} />}
           {tab == "amount" && <CableTVAmountComponent  setCurrentTab={setTab as any} />}
        </div>
    )
}