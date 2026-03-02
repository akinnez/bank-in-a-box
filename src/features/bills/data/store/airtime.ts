import { resource, signal } from "nabd";
import { getNetworkProviders } from "../../services/airtimeDataService";

const airtimeProviders =  signal([])

const airtimeDetail = resource({
    fetch:async()=> {
        const res = await getNetworkProviders('airtime')
        airtimeProviders.set(res.data)
        return res.data
    },

})