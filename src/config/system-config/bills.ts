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
export const electricity = {
    title:"Buy Electricity",
    desc:"Top up your power seamlessly",
    type: "form",
   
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
        { label:'Meter Type',  value:'meterType'},
        { label:'Units',  value:'units'},
        { label:'Fees',  value:'fees'},
        { label:'Token',  value:'token'},
        { label:'Total',  value:'total'},
]
   },
    showCancel: true,
    ctaLabel: "Continue"
}


export const cableTv = {
    title:"Pay Subscriptions",
    desc:"Don’t get cut off from your subscriptions",
    type: "form",
   
  summary:[
    { label:'Beneficiary',  value:'customerName'},
    { label:'Fees',  value:'serviceCharge'},
    { label:'Date',  value:'createdAt'},
  ],
   success:{
    label: "Subscription Purchased Successfully",
    ctaLabel: "Dismiss",
    detailsLabel: [
        { label:'Transaction ID',  value:'transactionId'},
        { label:'Date',  value:'createdAt'},
        { label:'Time',  value:'time'},
        { label:'Amount',  value:'amount'},
        { label:'Package Type',  value:'packageType'},
        { label:'Fees',  value:'fees'},
        { label:'Total',  value:'total'},
]
   },
    showCancel: true,
    ctaLabel: "Continue"
}

export const bettings = {
    title:"Betting",
    desc:"Take your bet and fund your account",
    type: "form",
   
  summary:[
    { label:'Beneficiary',  value:'customerName'},
    { label:'Fees',  value:'serviceCharge'},
    { label:'Date',  value:'createdAt'},
  ],
   success:{
    label: "Subscription Purchased Successfully",
    ctaLabel: "Dismiss",
    detailsLabel: [
        { label:'Transaction ID',  value:'transactionId'},
        { label:'Date',  value:'createdAt'},
        { label:'Time',  value:'time'},
        { label:'Amount',  value:'amount'},
        { label:'Package Type',  value:'packageType'},
        { label:'Fees',  value:'fees'},
        { label:'Total',  value:'total'},
]
   },
    showCancel: true,
    ctaLabel: "Continue"
}
export const sendMoney = {
    desc:"Send money to any account as desired",
    type: "form",
   
  summary:[
    { label:'Beneficiary',  value:'accountName'},
    { label:'Fees',  value:'serviceCharge'},
    { label:'Date',  value:'createdAt'},
  ],
   success:{
    label: "Transfer Purchased Successfully",
    ctaLabel: "Dismiss",
    safeBeneficiary:true,
    detailsLabel: [
        { label:'Transaction ID',  value:'transactionId'},
        { label:'Date',  value:'createdAt'},
        { label:'Time',  value:'time'},
        { label:'Amount',  value:'amount'},
        { label:'Description',  value:'description'},
        { label:'Fees',  value:'fees'},
        { label:'Total',  value:'total'},
]
   },
    showCancel: true,
    ctaLabel: "Continue"
}