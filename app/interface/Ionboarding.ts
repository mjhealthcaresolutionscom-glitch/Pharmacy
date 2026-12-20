export interface Ionboarding {
  // Business Details
  legal_name: string;
  business_type: string;
  trade_name: string;
  email: string;
  website: string;

  // Company Registration and Tax
  registration_number: string;
  registration_date: string;
  tax_id_type: string;
  tax_id: string;

  // Registered Address
  reg_address: string;
  reg_city: string;
  state: string;
  reg_district: string;
  reg_postal_code: string;

  // Office Address
  op_address_line: string;
  op_city: string;
  op_state: string;
  op_district: string;
  op_postal_code: string;

  // License Details
  license_number: string;
  issuing_authority: string;
  license_type: string;
  license_issue_date: string;
  license_expiry_date: string;
  renewal_status: string;
  certificate: File | null;

  // Permits
  permitted_category: string;
  narcotics_permit_number: string;

  // Owner / Director
  full_name: string;
  dob: string;
  document_type: string;
  national_id_number: string;
  phone: string;
  owner_email: string;
  address: string;
  owner_photo: File | null;
  upload_document: File | null;

  // Pharmacy Incharge
  council_reg_number: string;
  qualification: string;
  license_expirydate: string;
  license_upload: File | null;
  appointment_letter_upload: File | null;
  consent_confirmed: boolean;
}
