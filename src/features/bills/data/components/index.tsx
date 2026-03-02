import { useState } from "react";
import DataComponent from "./DataComponent";
import DataAmountComponent from "./DataAmountComponent";

export default function Data(){
    const [tab, setTab] = useState<'provider'| 'amount'>("provider");
    
    return(
        <div>
           {tab == "provider" && <DataComponent setCurrentTab={setTab as any} />}
           {tab == "amount" && <DataAmountComponent  setCurrentTab={setTab as any} />}
        </div>
    )
}