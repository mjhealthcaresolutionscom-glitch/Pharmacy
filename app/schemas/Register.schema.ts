
import * as yup from "yup";

export const Registerschema = yup.object({

  // Business Details
  legal_name: yup.string().required("Legal name is required").matches(/^[A-Za-z.]+(?: [A-Za-z.]+)*$/, "Only letters and one space between words allowed."),
  trade_name: yup.string().required("Trade name is required").matches(/^[A-Za-z]+(?: [A-Za-z]+)*$/, "Only letters and one space between words allowed."),
  business_type: yup.string().required("Business type is required"),
  email: yup.string().email("Invalid email").required("Email is required").matches(/^[a-zA-Z][a-zA-Z0-9]*@gmail\.com$/, "mailing address must ends with @gmail.com"),
  permitted_category: yup.string().required("Permitted category is required"),
  password: yup.string().required("Password is required").min(8, "Password must be at least 8 characters"),
  confirm_password: yup.string().required("Confirm your password").oneOf([yup.ref("password")], "Passwords must match"),
  narcotics_permit_number: yup.string().required("Narcotics permit number is required").defined().matches(/^[0-9]*$/, "Only numbers are allowed."),
  website: yup.string().required("Website is required").url("Must be a valid URL").matches(/^https:\/\/(?:[A-Za-z]+(?:-[A-Za-z]+)*\.)*[A-Za-z]+(?:-[A-Za-z]+)*\.com$/, "URL must starts with https://, ends with .com and no special symbols"),
  organization_logo: yup.mixed<File>().required("Organization logo is required").test("fileType", "Only .png, .jpg and .jpeg files are allowed", (value) => { if (!value) return true; return ["image/png", "image/jpeg", "image/jpg"].includes(value.type); }),

  // Registration and Tax
  registration_number: yup.string().required("Registration number is required").matches(/^[0-9/]*$/, "Invalid registration number."),
  registration_date: yup.string().required("Registration date is required"),
  tax_id_type: yup.string().required("Tax ID type is required"),
  tax_id: yup.string().required("Tax ID is required").matches(/^[0-9]*$/, "Invalid tax ID."),
  tax_id_type_document: yup.mixed<File>().required("Tax ID document is required").test("fileType", "Only .png, .jpg and .jpeg files are allowed", (value) => { if (!value) return true; return ["image/png", "image/jpeg", "image/jpg"].includes(value.type); }),
  reg_address: yup.string().required("Address line is required").matches(/^[a-zA-Z0-9 \s,.-]*$/, "Invalid registration address."),
  reg_city: yup.string().required("Registration city is required").matches(/^[a-zA-Z]*$/, "Invalid city"),
  state: yup.string().required("State / Province is required").matches(/^[a-zA-Z]*$/, "Only letters, spaces, and hyphens are allowed"),
  reg_district: yup.string().required("Registration district is required").matches(/^[a-zA-Z]*$/, "Only letters, spaces, and hyphens are allowed"),
  reg_postal_code: yup.string().required("Registration postal code is required").matches(/^[0-9]*$/, "Only numbers are allowed"),

  // Office Address
  op_address_line: yup.string().required("Office address is required").matches(/^[a-zA-Z0-9\s, ]*$/, "Only letters, numbers, spaces, and commas are allowed"),
  op_city: yup.string().required("Office city is required").matches(/^[a-zA-Z ]*$/, "Only letters, and spaces are allowed"),
  op_state: yup.string().required("Office state / province is required").matches(/^[a-zA-Z ]*$/, "Only letters, and spaces are allowed"),
  op_district: yup.string().required("Office district is required").matches(/^[a-zA-Z ]*$/, "Only letters, and spaces are allowed"),
  op_postal_code: yup.string().required("Office postal code is required").matches(/^[0-9]*$/, "Only numbers are allowed"),

  // License Details
  license_number: yup.string().required("License number is required").matches(/^[A-Z0-9-]+(?:[A-Z0-9-]+)*$/, "Only capital letters, numbers, and hiphens are allowed"),
  issuing_authority: yup.string().required("Issuing authority is required"),
  license_type: yup.string().required("License type is required"),
  license_issue_date: yup.string().required("License issue date is required"),
  license_expiry_date: yup.string().required("License expiry date is required"),
  renewal_status: yup.string().required("Renewal status is required").matches(/^[a-zA-Z]+(?:[ -][a-zA-Z]+)*$/, "Only letters, spaces, and hyphens are allowed"),
  license_upload: yup.mixed<File>().required("License upload is required").test("fileType", "Only .png, .jpg and .jpeg files are allowed", (value) => { if (!value) return true; return ["image/png", "image/jpeg", "image/jpg"].includes(value.type); }),

  // Owner / Director
  full_name: yup.string().required("Full name is required").matches(/^[a-zA-Z]+(?:[ '-][a-zA-Z]+)*$/, "Only letters, spaces, apostrophes, and hyphens are allowed"),
  dob: yup.string().required("Date of birth is required"),
  document_type: yup.string().required("Document type is required"),
  national_id_number: yup.string().required("National ID number is required").matches(/^[0-9]+$/, "Only numbers are allowed"),
  phone: yup.string().required("Phone number is required").matches(/^[0-9]+$/, "Only numbers are allowed"),
  owner_email: yup.string().email("Invalid email").required("Owner email is required").matches(/^[a-zA-Z][a-zA-Z0-9_]*@gmail\.com$/, "Must be a valid Gmail address"),
  address: yup.string().required("Address is required").matches(/^[a-zA-Z0-9\s,./#-]+$/, "Only letters, numbers, spaces, commas, periods, hyphens, / and # are allowed"),
  owner_photo: yup.mixed<File>().required("Owner photo is required").test("fileType", "Only .png, .jpg and .jpeg files are allowed", (value) => { if (!value) return true; return ["image/png", "image/jpeg", "image/jpg"].includes(value.type); }),
  owner_document: yup.mixed<File>().required("Owner document is required").test("fileType", "Only .png, .jpg and .jpeg files are allowed", (value) => { if (!value) return true; return ["image/png", "image/jpeg", "image/jpg"].includes(value.type); }),

  // Pharmacy Incharge
  council_name: yup.string().required("Council name is required").matches(/^[A-Za-z]+(?: [A-Za-z]+)*$/, "Only letters and one space between words allowed."),
  council_reg_number: yup.string().required("Council registration number is required").matches(/^[A-Z0-9]+(?: [A-Z0-9]+)*$/, "Only capital letters, numbers, and single spaces are allowed"),
  qualification: yup.string().required("Qualification is required").matches(/^[a-zA-Z]+(?:[ -][a-zA-Z]+)*$/, "Only letters, spaces, and hyphens are allowed"),
  license_expirydate: yup.string().required("Incharge license expiry date is required"),
  incharge_license: yup.mixed<File>().required("Incharge license is required").test("fileType", "Only .png, .jpg and .jpeg files are allowed", (value) => { if (!value) return true; return ["image/png", "image/jpeg", "image/jpg"].includes(value.type); }),
  appointment_letter_upload: yup.mixed<File>().required("Appointment letter is required").test("fileType", "Only .png, .jpg and .jpeg files are allowed", (value) => { if (!value) return true; return ["image/png", "image/jpeg", "image/jpg"].includes(value.type); }),
  consent_confirmed: yup.boolean().oneOf([true], "Consent must be confirmed").required("Consent is required"),

}).required();
