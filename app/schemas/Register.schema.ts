import * as yup from "yup";

export const Registerschema = yup.object({

  // Business Details
  legal_name: yup.string().required("Legal name is required"),
  business_type: yup.string().required("Business type is required"),
  trade_name: yup.string().required("Trade name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  website: yup.string().required("Website is required").url("Must be a valid URL").optional(),


  // Company Registration and Tax
  registration_number: yup.string().required("Registration number is required"),
  registration_date: yup.string().required("Registration date is required"),
  tax_id_type: yup.string().required("Tax ID type is required"),
  tax_id: yup.string().required("Tax ID is required"),

  // Registered Address
  reg_address: yup.string().required("Address line is required"),
  reg_city: yup.string().required("Registration city is required"),
  state: yup.string().required("State / Province is required"),
  reg_district: yup.string().required("Registration district is required"),
  reg_postal_code: yup.string().required("Registration postal code is required"),

  // Ofice Address
  op_address_line: yup.string().required("Office address is required"),
  op_city: yup.string().required("Office city is required"),
  op_state: yup.string().required("Office state / province is required"),
  op_district: yup.string().required("Office district is required"),
  op_postal_code: yup.string().required("Office postal code is required"),

  // License Details
  license_number: yup.string().required("License number is required"),
  issuing_authority: yup.string().required("Issuing authority is required"),
  license_type: yup.string().required("License type is required"),
  license_issue_date: yup.string().required("License issue date is required"),
  license_expiry_date: yup.string().required("License expiry date is required"),
  renewal_status: yup.string().required("Renewal status is required"),
  certificate: yup.mixed<File>().required("Certificate is required"),

  // Permits and Permitted Categories
  permitted_category: yup.string().required("Permitted category is required"),
  narcotics_permit_number: yup.string().defined(),

  // Owner / Director
  full_name: yup.string().required("Full name is required"),
  dob: yup.string().required("Date of birth is required"),
  document_type: yup.string().required("Document type is required"),
  national_id_number: yup.string().required("National ID number is required"),
  phone: yup.string().required("Phone number is required"),
  owner_email: yup.string().email("Invalid email").required("Owner email is required"),
  address: yup.string().required("Address is required"),
  owner_photo: yup.mixed<File>().required("Owner photo is required"),
  upload_document: yup.mixed<File>().required("Document upload is required"),

  // Pharmacy Incharge
  council_reg_number: yup.string().required("Council registration number is required"),
  qualification: yup.string().required("Qualification is required"),
  license_expirydate: yup.string().required("Incharge license expiry date is required"),
  license_upload: yup.mixed<File>().required("License upload is required"),
  appointment_letter_upload: yup.mixed<File>().required("Appointment letter is required"),
  consent_confirmed: yup.boolean().oneOf([true], "Consent must be confirmed"),

}).required();