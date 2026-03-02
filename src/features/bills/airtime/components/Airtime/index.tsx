import { useState } from "react";
import AirtimeComponent from "./AirtimeComponent";
import AirtimeAmountComponent from "./AirtimeAmountComponent";

const network = [{
    src:"/images/bank-core.png",
    label: "MTN",
    value: 'mtn'
}]

export default function Airtime({airtime}:{airtime:any}){
    const [tab, setTab] = useState<'provider'| 'amount'>("provider");
    
    return(
        <div>
           {tab == "provider" && <AirtimeComponent airtime={airtime} setCurrentTab={setTab as any} />}
           {tab == "amount" && <AirtimeAmountComponent airtime={airtime} setCurrentTab={setTab as any} />}
        </div>
    )
}