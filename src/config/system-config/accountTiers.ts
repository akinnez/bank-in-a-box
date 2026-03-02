export const accountTierOverview = {
  title: "Account Tiers",
  description: "We will use this to contact or send you info",
  requirementLabel: {
    tier_1: [
      "Personal Information",
      "BVN Information",
      "Phone number verification",
    ],
    tier_2: [
      "Selfie",
      "Employment Information",
      "Source of Income",
      "Expected Monthly Income",
    ],
    tier_3: ["Proof of Address Verification"],
  },
  showCancel: true,
  ctaLabel: "Upgrade Account",
};
export const selfie = {
  stepId: "selfie-capture",
  title: "Upload your Image",
  description: "Upload your picture",
  type: "file",
  dimension: "800 X 400",
  instructions: [],
  ctaLabel: "Continue",
};
export const employmentinfo = {
  title: "Employment Information",
  ctaLabel: "Continue",
  fields: [
    {
      id: "gender",
      label: "Gender",
      type: "select",
      options: [
        {
          label: "Female",
          value: "female",
        },
        {
          label: "Male",
          value: "male",
        },
      ],
    },
    {
      id: "companyName",
      label: "Company Name",
      type: "text",
      placeholder: "Enter company name",
    },
    {
      id: "address",
      label: "Address",
      type: "text",
      placeholder: "Enter address",
    },
    { id: "city", label: "City", type: "text", placeholder: "Enter City" },
    {
      id: "country",
      label: "Country",
      type: "text",
      placeholder: "Enter Country",
    },
    {
      id: "postalCode",
      label: "Postal Code",
      type: "text",
      placeholder: "Enter Postal Code",
    },
    { id: "employmentDate", label: "Employment Date", type: "date" },
  ],
};

export const incomesource = {
  title: "Income Information",
  ctaLabel: "Continue",
  fields: [
    {
      id: "source",
      title: "Source of Income",
      label: "Source",
      type: "select",
    },
    {
      id: "expectation",
      title: "Expected Monthly Income",
      label: "Monthly Income",
      type: "select",
    },
  ],
};

export const proofOfAddress = {
  stepId: "building-info",
  title: "Proof of Address",
  type: "form",
  fields: [
    {
      id: "houseNumber",
      label: "House Number",
      type: "text",
      placeholder: "Enter house number",
    },
    {
      id: "streetName",
      label: "Street Name",
      type: "text",
      placeholder: "Enter your street name",
    },
    {
      id: "stateId",
      label: "State",
      type: "select",
      placeholder: "Select one",
    },
    {
      id: "lgaId",
      label: "Local Government Area",
      type: "select",
      placeholder: "Select one",
    },
    {
      id: "area",
      label: "Area",
      type: "text",
      placeholder: "Enter Area",
    },
    {
      id: "landmarkBusStop",
      label: "Landmark Bus Stop",
      type: "text",
      placeholder: "Enter Landmark Bus Stop",
    },
  ],
  showCancel: true,
  ctaLabel: "Continue",
};

export const buildingInfo = {
  stepId: "building-info",
  title: "Building Information",
  type: "form",
  showCancel:true,
  ctaLabel: "Continue",
  fields: [
    {
      id: "houseNumber",
      title: "Describe your building",
      label: "Building color",
      type: "select",
      options: [
        {
          label: "White",
          value: "white",
        },
        {
          label: "Yellow",
          value: "yellow",
        },
        { label: "Blue", value: "blue" },
        { label: "Black", value: "black" },
        { label: "Brown", lalue: "brown" },
      ],
    },
    {
      id: "gateColor",
      label: "Gate color",
      type: "select",
      options: [
        {
          label: "White",
          value: "white",
        },
        {
          label: "Yellow",
          value: "yellow",
        },
        { label: "Blue", value: "blue" },
        { label: "Black", value: "black" },
        { label: "Brown", lalue: "brown" },
      ],
    },
    {
      id: "apartmanetType",
      label: "Apartment Type",
      type: "select",
    },
    {
      id: "residenceLength",
      title: "How long have you lived here?",
      label: "Length of Residence",
      type: "select",
    },
    {
      id: "residencyIdentifierName",
      title: "Who can identify you at your residence?",
      label: "Name",
      type: "text",
      placeholder: "Enter Name",
    },
    {
      id: "residencyIdentifierName",
      label: "Relationship",
      type: "select",
      options: [
        {
          label: "Family member",
          value: "FAMILY_MEMBER",
        },
        {
          label: "Neighbour",
          value: "NEIGHBOUR",
        },
        {
          label: "Friend",
          value: "FRIEND",
        },
        {
          label: "Household staff",
          value: "HOUSEHOLD_STAFF",
        },
        {
          label: "Landlord/Landlady",
          value: "LANDLORD_LANDLADY",
        },
        {
          label: "Tenant",
          value: "TENANT",
        },
        {
          label: "Partner",
          value: "PARTNER",
        },
        {
          label: "Security",
          value: "SECURITY",
        },
      ],
      placeholder: "Select one",
    },
  ],
};

export const uploadZoneDocs = {
  stepId: "upload-section",
  title: "Upload",
  type:"form",
  ctaLabel:"Continue",
  showCancel: true,
  fields:[
    {
      id:"streetPhotoUrl",
      title:"Upload a photo of your street",
      label: "Photo of your street"
    },
    {
      id:"utilityBillType",
      title:"Upload utility bill",
      label: "Type",
      type:'select'
    },
    {
      id:"utilityBillUrl",
      label: "Utility bill"
    },
  ]
}
export const upgradeSuccess={
      "stepId": "success",
      "title": "Tier Upgraded",
      "message": "You have successfully upgraded your tier",
      "ctaLabel": "Dismiss"
    }