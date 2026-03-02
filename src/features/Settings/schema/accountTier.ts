import z from "zod";
import { ErrorMessages } from "@/components/constants/ErrorMessages";

export const employmentInfoSchema = z.object({
      gender: z.string().min(1, {message: ErrorMessages.required("Gender")}),
      companyName: z.string().min(1, {message: ErrorMessages.required("Company Name")}),
      address: z.string().min(1, {message: ErrorMessages.required("Address")}),
      city: z.string().min(1, {message: ErrorMessages.required("City")}),
      country: z.string().min(1, {message: ErrorMessages.required("Country")}),
      postalCode: z.string().min(1, {message: ErrorMessages.required("Postal Code")}),
      employmentDate: z.string().min(1, {message: ErrorMessages.required("Employment Date")}),
})

export const incomeSourceSchema = z.object({
      source: z.string().min(1, {message: ErrorMessages.required("Income Source")}),
      expectation: z.string().min(1, {message: ErrorMessages.required("Montly Income")}),
})

export const proofOfAddressSchema = z.object({
      houseNumber: z.string().min(1, {message: ErrorMessages.required("House Number")}),
      streetName: z.string().min(1, {message: ErrorMessages.required("Street Name")}),
      stateId: z.string().min(1, {message: ErrorMessages.required("State")}),
      lgaId: z.string().min(1, {message: ErrorMessages.required("Local Government Area")}),
      area: z.string().min(1, {message: ErrorMessages.required("Area")}),
      landmarkBusStop: z.string().min(1, {message: ErrorMessages.required("Landmark Bus stop")}),
})
export const buildingInfoSchema = z.object({
      houseColour: z.string().min(1, {message: ErrorMessages.required("Building Color")}),
      gateColour: z.string().min(1, {message: ErrorMessages.required("Gate Color")}),
      residencyLengthId: z.string().min(1, {message: ErrorMessages.required("Residency Length")}),
      buildingTypeId: z.string().min(1, {message: ErrorMessages.required("Apartment type")}),
      residencyIdentifierName: z.string().min(1, {message: ErrorMessages.required("Residency Name")}),
      residencyIdentifierRelationship: z.string().min(1, {message: ErrorMessages.required("Residency Relationship")}),
})
export const utilityBillSchema = z.object({
  utilityBillType: z.string().min(1, "Please select a bill type"),
  streetPhotoUrl: z.string().min(1,"Street photo is required"),
  utilityBillUrl: z.string().min(1,"Utility bill photo is required"),
});


export type utilityBillTypeSchema = z.infer<typeof utilityBillSchema>;
export type ProofOfAddress = z.infer<typeof proofOfAddressSchema>;
export type BuildingInfoType = z.infer<typeof buildingInfoSchema>;
export type IncomeSource = z.infer<typeof incomeSourceSchema>;
export type EmploymentInfo = z.infer<typeof employmentInfoSchema>;