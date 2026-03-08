import { useState } from "react";
import dynamic from "next/dynamic";

const BettingsComponent = dynamic(()=> import('./component/BettingsComponent'),{ssr:true})
const BettingsAmountComponent = dynamic(()=> import('./component/BettingsAmountComponent'),{ssr:true})


export default function Bettings(){
    const [tab, setTab] = useState<'provider'| 'amount'>("provider");
    
    return(
        <div>
           {tab == "provider" && <BettingsComponent setCurrentTab={setTab as any} />}
           {tab == "amount" && <BettingsAmountComponent  setCurrentTab={setTab as any} />}
        </div>
    )
}