export const airtime = {
    title:"Buy Airtime",
    desc:"Enter your phone details to buy airtime",
    type: "form",
    fields:[{
        id: "phone",
        label: "Phone Number",
      type: "text",
      placeholder: "Phone Number",
    },
  {
        id: "amount",
        label: "Amount",
      type: "text",
      placeholder: "Enter Amount",
    }
  ],
  summary:[
    { label:'Fees',  value:'serviceCharge'},
    { label:'Date',  value:'createdAt'},
  ],
   success:{
    label: "Airtime Purchased Successfully",
    ctaLabel: "Dismiss",
    detailsLabel: [
        { label:'Transaction ID',  value:'transactionId'},
        { label:'Date',  value:'createdAt'},
        { label:'Time',  value:'time'},
        { label:'Amount',  value:'amount'},
        { label:'Fees',  value:'fees'},
        { label:'Total',  value:'total'},
]
   },
    showCancel: true,
    ctaLabel: "Continue"
}


export const data = {
    title:"Buy Data",
    desc:"Enter your phone details to buy data",
    type: "form",
    fields:[{
        id: "phone",
        label: "Phone Number",
      type: "text",
      placeholder: "Phone Number",
    },
  {
        id: "amount",
        label: "Amount",
      type: "text",
      placeholder: "Enter Amount",
    }
  ],
  summary:[
    { label:'Fees',  value:'serviceCharge'},
    { label:'Date',  value:'createdAt'},
  ],
   success:{
    label: "Data Purchased Successfully",
    ctaLabel: "Dismiss",
    detailsLabel: [
        { label:'Transaction ID',  value:'transactionId'},
        { label:'Date',  value:'createdAt'},
        { label:'Time',  value:'time'},
        { label:'Amount',  value:'amount'},
        { label:'Data',  value:'packageName'},
        { label:'Fees',  value:'fees'},
        { label:'Total',  value:'total'},
]
   },
    showCancel: true,
    ctaLabel: "Continue"
}