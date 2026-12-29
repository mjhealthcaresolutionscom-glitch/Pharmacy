"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Label } from "@/components/medinexus/label";
import { Input } from "@/components/medinexus/input";
import { useEffect, useState } from "react";
import Image from "next/image";
// import { hoshpitalOnBoarding } from "../../services/Auth";
// import { getAllCountries } from "@services/Config";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Registerschema } from "../../schemas/Register.schema";
import { Ionboarding } from "@interface/Ionboarding";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
// import countries from "@/data/countries";
import axios from "axios";
import { string } from "yup";
import { registerHospital } from "@/store/features/HospitalRegisterSlice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
export const instant = false;
import { NextResponse } from "next/server";
import { useRef } from "react";
import FormWizard, {
  type FormWizardMethods,
  composeValidators,
  zodValidator,
  type FormWizardSchema,
    type WizardData,

} from "react-form-wizard-component";
// import "react-form-wizard-component/styles.css";
import * as yup from "yup";
import { isAbsolute } from "path";
import DocumentUpload from "./imageupload";
import RequiredField from "../requiredField";
import CustomDatePicker from "@/components/medinexus/CustomDatePicker";
import { Controller } from "react-hook-form";
import { Eye, EyeClosed } from "lucide-react";


export const Register = () => {
  const router = useRouter();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<any>({});

  const wizard = useRef<FormWizardMethods>(null);
  const set = (patch: Record<string, unknown>) => wizard.current?.updateData(patch);


  // check and shows message whether fields have valid data or not
  const validateField = async (fieldName: string, value: any) => {
    const currentData = {
      ...wizard.current?.getData(),
      [fieldName]: value,
    };

    try {
      await Registerschema.validateAt(fieldName, currentData);

      setFieldErrors((prev: any) => ({
        ...prev,
        [fieldName]: "",
      }));
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        setFieldErrors((prev: any) => ({
          ...prev,
          [fieldName]: error.message,
        }));
      }
    }

    // Check confirm password again when password changes
    if (fieldName === "password" && currentData.confirm_password) {
      try {
        await Registerschema.validateAt("confirm_password", currentData);

        setFieldErrors((prev: any) => ({
          ...prev,
          confirm_password: "",
        }));
      } catch (error) {
        if (error instanceof yup.ValidationError) {
          setFieldErrors((prev: any) => ({
            ...prev,
            confirm_password: error.message,
          }));
        }
      }
    }
  };

  // Check every steps validation
  const validateStep = (fields: any[]) => ({ data }: any) => {
    try {
      Registerschema.pick(fields).validateSync(data, {abortEarly: false});
      return true;
    } catch (error) {
      return false;
    }
  };  

  // if user try next without filling fields, required message shows
  const validateAndContinue = (next: () => void) => {
    const currentStep = wizard.current?.getCurrentStep() ?? 0;
    const fields = fieldsStep[currentStep];
    const data = wizard.current?.getData() ?? {};
    
    try {
      Registerschema.pick(fields).validateSync(data, {abortEarly: false});
      setFieldErrors({}); next();
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const newErrors: any = {};
        const errors = error.inner.length > 0
          ? error.inner
          : [error];

        errors.forEach((item) => {
          if (item.path && !newErrors[item.path]) {
            newErrors[item.path] = item.message;
          }
        });
        setFieldErrors(newErrors);
      }
    }
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
  };
  // const [countries, setCountries] = useState<any>();

  //countries api call
  // useEffect(() => {
  //   const AllCountries = async () => {
  //     try {
  //       const countries = await getAllCountries();
  //       setCountries(countries);
  //     } catch (error) {
  //       console.log('error', error);
  //     }

  //   }
  //   AllCountries();
  // }, []);

  const dispatch = useDispatch<AppDispatch>();

  const { control, register, setValue, handleSubmit, formState: { errors }, } = useForm({ resolver: yupResolver(Registerschema), mode: "onChange"});

  // Cookie token authentication
  // const onSubmit: SubmitHandler<Ionboarding> = async (data) => {
  //   try {
  //     const response = await dispatch(registerHospital(data));

  //     if (registerHospital.fulfilled.match(response)) {
  //       const message = response.payload?.message;

  //       if (message) {
  //         document.cookie = `Message=${message}`;

  //         router.push("/auth/requestOTP");
  //       }
  //     }
  //     else {
  //       console.log("Regitration error!");
  //     }
  //   } catch (error) {
  //       console.log("Registration error:", error);
  //   }
  // };
  const [submittedData, setSubmittedData] = useState<Ionboarding | null>(null);

  useEffect(() => {
    if (submittedData) {
      console.log("Submitted Registration Data:", submittedData);
    }
  }, [submittedData]);



  const fieldsStep = [
    // Business Details
    [
      "legal_name",
      "trade_name",
      "business_type",
      "email",
      "permitted_category",
      "narcotics_permit_number",
      "website",
      "password",
      "confirm_password",
      "organization_logo"
    ],

    // Registration and Tax
    [
      "registration_number",
      "registration_date",
      "tax_id_type",
      "tax_id",
      "tax_id_type_document",
      "reg_address",
      "reg_city",
      "state",
      "reg_district",
      "reg_postal_code"
    ],

    // Office Address
    [
      "op_address_line",
      "op_city",
      "op_state",
      "op_district",
      "op_postal_code"
    ],

    // License Details
    [
      "license_number",
      "issuing_authority",
      "license_type",
      "license_issue_date",
      "license_expiry_date",
      "renewal_status",
      "license_upload"
    ],

    // Owner / Director
    [
      "full_name",
      "dob",
      "document_type",
      "national_id_number",
      "phone",
      "owner_email",
      "address",
      "owner_photo",
      "owner_document"
    ],

    // Pharmacy Incharge
    [
      "council_name",
      "council_reg_number",
      "qualification",
      "license_expirydate",
      "incharge_license",
      "appointment_letter_upload",
      "consent_confirmed"
    ]
  ];
  
    const formInitialData = {
      // Business Details
      legal_name: "",
      trade_name: "",
      business_type: "",
      email: "",
      website: "",    
      password: "",
      confirm_password: "",  
      permitted_category: "",
      narcotics_permit_number: "",
      organization_logo: null as File | null,

      // Registration and Tax
      registration_number: "",
      registration_date: "",
      tax_id_type: "",
      tax_id: "",
      reg_address: "",
      reg_city: "",
      state: "",
      reg_district: "",
      reg_postal_code: "",
      tax_id_type_document: null as File | null,


      // Office Address
      op_address_line: "",
      op_city: "",
      op_state: "",
      op_district: "",
      op_postal_code: "",

      // License Details
      license_number: "",
      issuing_authority: "",
      license_type: "",
      license_issue_date: "",
      license_expiry_date: "",
      renewal_status: "",
      license_upload: null as File | null,

      // Owner / Director
      full_name: "",
      dob: "",
      document_type: "",
      national_id_number: "",
      phone: "",
      owner_email: "",
      address: "",
      owner_photo: null as File | null,
      owner_document: null as File | null,

      // Pharmacy Incharge
      council_name: "",
      council_reg_number: "",
      qualification: "",
      license_expirydate: "",
      incharge_license: null as File | null,
      appointment_letter_upload: null as File | null,
      consent_confirmed: false,
    };

  const schema: FormWizardSchema = {
    initialData: formInitialData,

    steps: [
      {
        id: "Business",
        title: "Business Details",
        // validate: validateStep(fieldsStep[0]),
        content: ({ data }) => (
          
          <div className="flex-1 max-w-full px-4">

              <div className="relative overflow-hidden rounded-2xl px-4 sm:px-4">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>


              {/* Form */}
              <div className=" rounded-sm overflow-hidden">

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Legal Name */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Legal Name <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input id="legal_name" placeholder="Green Valley Pvt. Ltd."  value={String(data.legal_name ?? "")} onChange={(e) => { const value = e.target.value; set({ legal_name: value }); validateField("legal_name", value); }}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.legal_name && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.legal_name} </p>)}
                      </div>
                    </div>

                    {/* Trade Name */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="trade_name" className="text-[13px] font-semibold text-slate-700">
                        Trade Name <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input id="trade_name" value={String(data.trade_name ?? "")} onChange={(e) => { const value = e.target.value; set({ trade_name: value }); validateField("trade_name", value); }} placeholder="Green Valley"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.trade_name && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.trade_name} </p>)}
                      </div>
                    </div>

                    {/* Business Type */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="business_type" className="text-[13px] font-semibold text-slate-700">
                        Business Type <RequiredField />
                      </Label>

                      <div className="relative group">
                        <select id="business_type" value={String(data.business_type ?? "")} onChange={(e) => { const value = e.target.value; set({ business_type: value }); validateField("business_type", value); }}
                          className="h-10 w-full pl-3 rounded-sm border border-slate-200 bg-slate-50/70 text-sm text-gray-900 shadow-sm transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10"
                        >
                          <option value="" disabled>Select business type</option>
                            <option>Public</option>
                            <option>Private</option>
                        </select>
                        {fieldErrors.business_type && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.business_type} </p> )}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="business_email" className="text-[13px] font-semibold text-slate-700">
                        Business Email <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input id="email" type="email" value={String(data.email ?? "")} onChange={(e) => { const value = e.target.value; set({ email: value }); validateField("email", value); }} placeholder="name@company.com"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.email && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.email} </p>)}
                      </div>
                    </div>

                    {/* Permitted Category */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Permitted Category<RequiredField />
                      </Label>

                      <div className="relative group">
                        <select id="permitted_category" value={String(data.permitted_category  ?? "")} onChange={(e) => { const value = e.target.value; set({ permitted_category: value }); validateField("permitted_category", value); }}
                          className="h-10 w-full pl-3 rounded-sm border border-slate-200 bg-slate-50/70 text-sm text-gray-900 shadow-sm transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10"
                        >
                          <option value="" disabled>Select permitted category</option>
                            <option>OTC</option>
                            <option>Prescription</option>
                        </select>
                        {fieldErrors.permitted_category && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.permitted_category} </p> )}
                      </div>
                    </div>

                    {/* Narcotics Permit Number */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Narcotics Permit Number <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input id="narcotics_permit_number" value={String(data.narcotics_permit_number ?? "")} onChange={(e) => { const value = e.target.value; set({ narcotics_permit_number: value }); validateField("narcotics_permit_number", value); }} placeholder="Enter narcotics permit number"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.narcotics_permit_number && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.narcotics_permit_number} </p>)}
                      </div>
                    </div>

                    {/* Website */}
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="website" className="text-[13px] font-semibold text-slate-700">
                          Organization Website <RequiredField />
                        </Label>
                      </div>

                      <div className="relative group">
                        <Input id="website" type="url" value={String(data.website ?? "")} onChange={(e) => { const value = e.target.value; set({ website: value }); validateField("website", value); }} placeholder="https://www.yourorganization.com"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.website && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.website} </p>)}
                      </div>
                    </div>


                    {/* Password */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="password" className="text-[13px] font-semibold text-slate-700">
                        Password <RequiredField />
                      </Label>

                      <div className="relative w-full">
                        <Input id="password" type={passwordVisible ? "text" : "password"} value={String(data.password ?? "")} onChange={(e) => { const value = e.target.value; set({ password: value }); validateField("password", value);}} placeholder="Enter your password"
                          className="h-10 w-full pr-12 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm"
                        />

                        <button type="button" onClick={() => setPasswordVisible(!passwordVisible)} aria-label={passwordVisible ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center text-slate-500 hover:text-slate-800">
                          {passwordVisible ? <EyeClosed size={20} /> : <Eye size={20} />}
                        </button>
                      </div>

                      {fieldErrors.password && ( <p className="text-red-500 text-xs"> {fieldErrors.password} </p> )}
                    </div>


                    {/*  Confirm password */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="confirm_password" className="text-[13px] font-semibold text-slate-700">
                        Confirm Password <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input id="confirm_password" type={confirmPasswordVisible ? "text" : "password"} value={String(data.confirm_password ?? "")} onChange={(e) => { const value = e.target.value; set({ confirm_password: value }); validateField("confirm_password", value); }} placeholder="Confirm your password"
                          className="h-10 pr-15 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />

                         <button type="button" onClick={() => setConfirmPasswordVisible(confirmPasswordVisibility => !confirmPasswordVisibility)} aria-pressed={confirmPasswordVisible} aria-controls="password" className="absolute right-3 bottom-2 text-slate-500 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-sm ">
                          {confirmPasswordVisible ? <EyeClosed size={20} /> : <Eye size={20} />}
                        </button>                        
                      </div>
                      {fieldErrors.confirm_password && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.confirm_password} </p>)}
                    </div>
                    

                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="organization_logo" className="text-[13px] font-semibold text-slate-700">
                          Organization Logo <RequiredField />
                        </Label>
                      </div>

                      <div className="relative group">
                        {/* document image */}
                        <DocumentUpload selectedFile={data.organization_logo} onFileChange={(file) => { set({ organization_logo: file }); validateField("organization_logo", file);}}/>
                          {fieldErrors.organization_logo && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.organization_logo} </p> )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        ),
      },

      {
        id: "registration",
        title: "Registration and Tax",
        // validate: validateStep(fieldsStep[0]),
        content: ({ data }) => (          
            <div className="flex-1 max-w-full  px-4">

              <div className="relative bg-linear-to-br from-white/10 via-white to-blue-20/10 px-4 sm:px-4">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white">

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Registration Number */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Registration Number <RequiredField />
                      </Label>

                      <div className="relative group">

                        <Input id="registration_number" value={String(data.registration_number ?? "")} onChange={(e) => { const value = e.target.value; set({ registration_number: value }); validateField("registration_number", value); }} placeholder="123457/078/079"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.registration_number && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.registration_number} </p>)}
                      </div>
                    </div>

                    {/* Registration Date */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="registration_date" className="text-[13px] font-semibold text-slate-700">
                        Registration Date <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Controller name="registration_date" control={control}
                          render={({ field }) => (
                            <CustomDatePicker value={String(field.value ?? "")} onChange={(value: string) => { field.onChange(value); set({ registration_date: value }); validateField("registration_date", value);}}/>
                          )}
                        />
                        {fieldErrors.registration_date && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.registration_date} </p>)}
                      </div>
                    </div>

                    {/* Tax ID Type */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="tax_id_type" className="text-[13px] font-semibold text-slate-700">
                        Tax ID Type <RequiredField />
                      </Label>

                      <div className="relative group">
                        <select id="tax_id_type" value={String(data.tax_id_type ?? "")} onChange={(e) => { const value = e.target.value; set({ tax_id_type: value }); validateField("tax_id_type", value); }}
                          className="h-10 w-full pl-3 rounded-sm border border-slate-200 bg-slate-50/70 text-sm text-gray-900 shadow-sm transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10"
                        >
                          <option disabled> Select Tax ID Type </option>
                          <option value={"Pan Card"}> {/* Nepal */} Pan Card </option>
                          <option value={"GSTIN"}> {/* India */} GSTIN </option>
                          <option value={"ABN"}> {/* Australia */} ABN </option>
                          <option value={"EIN"}> {/* USA */} EIN </option>
                          <option value={"BN"}> {/* Canada */} BN </option>
                        </select>
                        {fieldErrors.tax_id_type && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.tax_id_type} </p> )}
                      </div>
                    </div>

                    {/* Tax ID */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="tax_id" className="text-[13px] font-semibold text-slate-700">
                        Tax ID <RequiredField />
                      </Label>

                      <div className="relative group">
                        {/* Logo here */}

                        <Input id="tax_id" value={String(data.tax_id ?? "")} onChange={(e) => { const value = e.target.value; set({ tax_id: value }); validateField("tax_id", value); }} placeholder="601234567" 
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.tax_id && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.tax_id} </p>)}
                      </div>
                    </div>

                    {/* Address Line */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Registration Address Line <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input id="reg_address" value={String(data.reg_address ?? "")} onChange={(e) => { const value = e.target.value; set({ reg_address: value }); validateField("reg_address", value); }} placeholder="Street address"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.reg_address && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.reg_address} </p>)}
                      </div>
                    </div>

                    {/* Registration City */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Registration City <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input id="reg_city" value={String(data.reg_city ?? "")} onChange={(e) => { const value = e.target.value; set({ reg_city: value }); validateField("reg_city", value); }} placeholder="Kathmandu"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.reg_city && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.reg_city} </p>)}
                      </div>
                    </div>

                    {/* State / Province */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Registration State/Province <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input id="state" value={String(data.state ?? "")} onChange={(e) => { const value = e.target.value; set({ state: value }); validateField("state", value); }} placeholder="State / Province"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.state && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.state} </p>)}
                      </div>
                    </div>

                    {/* Registration District */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Registration District <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input id="reg_district" value={String(data.reg_district ?? "")} onChange={(e) => { const value = e.target.value; set({ reg_district: value }); validateField("reg_district", value); }} placeholder="Kathmandu"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.reg_district && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.reg_district} </p>)}
                      </div>
                    </div>

                    {/* Registration Postal Code */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Registration Postal Code <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.reg_postal_code ?? "")} onChange={(e) => { const value = e.target.value; set({ reg_postal_code: value }); validateField("reg_postal_code", value); }} placeholder="000000"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.reg_postal_code && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.reg_postal_code} </p>)}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="website" className="text-[13px] font-semibold text-slate-700">
                          {data.tax_id_type ? `${data.tax_id_type} document` : "Upload Document"} <RequiredField />
                        </Label>
                      </div>

                      <div className="relative group">
                        <DocumentUpload selectedFile={data.tax_id_type_document} onFileChange={(file) => { set({ tax_id_type_document: file }); validateField("tax_id_type_document", file);}}/>
                        {fieldErrors.tax_id_type_document && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.tax_id_type_document} </p> )}
                      </div>
                    </div>

                  </div>
                </div>
              </div>
          </div>
        ),
      },

      {
        id: "office-address",
        title: "Office Address",
        // validate: validateStep(fieldsStep[0]),
        content: ({ data }) => (          
          <div className="flex-1 max-w-full  px-4">

              <div className="relative overflow-hidden bg-linear-to-br from-white/10 via-white to-blue-20/10 px-4 sm:px-4">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white">

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Address Line */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Office Address Line <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.op_address_line ?? "")} onChange={(e) => { const value = e.target.value; set({ op_address_line: value }); validateField("op_address_line", value); }} placeholder="Street address"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.op_address_line && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.op_address_line} </p>)}
                      </div>
                    </div>

                    {/* City */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Office City <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.op_city ?? "")} onChange={(e) => { const value = e.target.value; set({ op_city: value }); validateField("op_city", value); }} placeholder="Kathmandu"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.op_city && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.op_city} </p>)}
                      </div>
                    </div>

                    {/* State / Province */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Ofiice State/Province <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.op_state ?? "")} onChange={(e) => { const value = e.target.value; set({ op_state: value }); validateField("op_state", value); }} placeholder="State / Province"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.op_state && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.op_state} </p>)}
                      </div>
                    </div>

                    {/* District */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Office District <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.op_district ?? "")} onChange={(e) => { const value = e.target.value; set({ op_district: value }); validateField("op_district", value); }} placeholder="Kathmandu"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.op_district && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.op_district} </p>)}
                      </div>
                    </div>

                    {/* Office Postal Code */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Office Postal Code <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.op_postal_code ?? "")} onChange={(e) => { const value = e.target.value; set({ op_postal_code: value }); validateField("op_postal_code", value); }} placeholder="000000"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.op_postal_code && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.op_postal_code} </p>)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        ),
      },

      {
        id: "license",
        title: "License Details",
        // validate: validateStep(fieldsStep[0]),
        content: ({ data }) => (          
          <div className="flex-1 max-w-full  px-4">

              <div className="relative bg-liear-to-br from-white/10 via-white to-blue-20/10 px-4 sm:px-4">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white">

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* License Number */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        License Number <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.license_number ?? "")} onChange={(e) => { const value = e.target.value; set({ license_number: value }); validateField("license_number", value); }} placeholder="Enter license number"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.license_number && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.license_number} </p>)}
                      </div>
                    </div>

                    {/* Issuing Authority */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Issuing Authority <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.issuing_authority ?? "")} onChange={(e) => { const value = e.target.value; set({ issuing_authority: value }); validateField("issuing_authority", value); }} placeholder="Enter issuing authority"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.issuing_authority && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.issuing_authority} </p>)}
                      </div>
                    </div>

                    {/* License Type */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        License Type <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.license_type ?? "")} onChange={(e) => { const value = e.target.value; set({ license_type: value }); validateField("license_type", value); }} placeholder="Enter license type"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.license_type && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.license_type} </p>)}
                      </div>
                    </div>

                    {/* License Issue Date */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        License Issue Date <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Controller name="license_issue_date" control={control}
                          render={({ field }) => (
                            <CustomDatePicker value={String(field.value ?? "")} onChange={(value: string) => { field.onChange(value); set({ license_issue_date: value }); validateField("license_issue_date", value);}}/>
                          )}
                        />
                        {fieldErrors.license_issue_date && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.license_issue_date} </p>)}
                      </div>
                    </div>

                    {/* License Expiry Date */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        License Expiry Date <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Controller name="license_expiry_date" control={control}
                          render={({ field }) => (
                            <CustomDatePicker value={String(field.value ?? "")} onChange={(value: string) => { field.onChange(value); set({ license_expiry_date: value });}}/>
                          )}
                        />
                        {fieldErrors.license_expiry_date && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.license_expiry_date} </p>)}
                      </div>
                    </div>

                    {/* Renewal Status */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="renewal_status" className="text-[13px] font-semibold text-slate-700">
                        Renewal Status <RequiredField />
                      </Label>

                      <div className="relative group">
                        <select id="renewal_status" value={String(data.renewal_status ?? "")} onChange={(e) => { const value = e.target.value; set({ renewal_status: value }); validateField("renewal_status", value); }}
                          className="h-10 w-full pl-3 rounded-sm border border-slate-200 bg-slate-50/70 text-sm text-gray-900 shadow-sm transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10"
                        >
                          <option value="" disabled>
                            Select Renewal Status
                          </option>
                          <option value="Pending">Pending</option>
                          <option value="Renewed">Renewed</option>
                          <option value="Expired">Expired</option>
                        </select>
                        {fieldErrors.renewal_status && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.renewal_status} </p> )}
                      </div>
                    </div>

                    {/* Certificate */}
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="certificate" className="text-[13px] font-semibold text-slate-700">
                          Certificate <RequiredField />
                        </Label>
                      </div>

                      <div className="relative group">
                        {/* document image */}
                        <DocumentUpload selectedFile={data.license_upload}  onFileChange={(file) => { set({ license_upload: file }); validateField("license_upload", file);}}/>
                        {fieldErrors.license_upload && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.license_upload} </p> )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        ),
      },
      
      {
        id: "owner",
        title: "Owner/Director",
        // validate: validateStep(fieldsStep[0]),
        content: ({ data }) => (
          <div className="flex-1 max-w-full  px-4">

              <div className="relative bg-linear-to-br from-white/10 via-white to-blue-20/10 px-4 sm:px-4">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white">

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Full Name <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.full_name ?? "")} onChange={(e) => { const value = e.target.value; set({ full_name: value }); validateField("full_name", value); }} placeholder="Enter full name"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.full_name && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.full_name} </p>)}
                      </div>
                    </div>

                    {/* Date of Birth */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Date of Birth <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Controller name="dob" control={control}
                          render={({ field }) => (
                            <CustomDatePicker value={String(field.value ?? "")} onChange={(value: string) => { field.onChange(value); set({ dob: value });}}/>
                          )}
                        />
                        {fieldErrors.dob && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.dob} </p>)}
                      </div>
                    </div>

                    {/* Document Type */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Document Type <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.document_type ?? "")} onChange={(e) => { const value = e.target.value; set({ document_type: value }); validateField("document_type", value); }} placeholder="Select document type"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.document_type && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.document_type} </p>)}
                      </div>
                    </div>

                    {/* National ID Number */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        National ID Number <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.national_id_number ?? "")} onChange={(e) => { const value = e.target.value; set({ national_id_number: value }); validateField("national_id_number", value); }} placeholder="Enter national ID number"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.national_id_number && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.national_id_number} </p>)}
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Phone <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.phone ?? "")} onChange={(e) => { const value = e.target.value; set({ phone: value }); validateField("phone", value); }} placeholder="Enter phone number"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.phone && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.phone} </p>)}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Email <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input type="email" value={String(data.owner_email ?? "")} onChange={(e) => { const value = e.target.value; set({ owner_email: value }); validateField("owner_email", value); }} placeholder="Enter email address"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.owner_email && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.owner_email} </p>)}
                      </div>
                    </div>

                    {/* Address */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Address <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.address ?? "")} onChange={(e) => { const value = e.target.value; set({ address: value }); validateField("address", value); }} placeholder="Enter full address"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.address && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.address} </p>)}
                      </div>
                    </div>
                  </div>
                 </div>
              </div>
             
              <div className="grid grid-cols-2 gap-3 relative -top-2 -mb-4">
                {/* Owner Photo */}
                <div className="flex flex-col gap-2">
                  <Label htmlFor="owner_photo" className="text-[13px] font-semibold text-slate-700">
                    Owner Photo <RequiredField />
                  </Label>

                  <div className="relative group">
                    {/* document image */}
                     <DocumentUpload selectedFile={data.owner_photo} onFileChange={(file) => { set({ owner_photo: file }); validateField("owner_photo", file);}}/>
                      {fieldErrors.owner_photo && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.owner_photo} </p> )}
                  </div>
                </div>

                {/* Upload Document */}
                <div className="flex flex-col gap-2">
                  <Label htmlFor="upload_document" className="text-[13px] font-semibold text-slate-700">
                    Upload Document <RequiredField />
                  </Label>

                  <div className="relative group">
                  {/* document image */}
                  <DocumentUpload selectedFile={data.owner_document} onFileChange={(file) => { set({ owner_document: file }); validateField("owner_document", file);}}/>
                  {fieldErrors.owner_document && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.owner_document} </p> )}
                </div>
              </div>
            </div>
          </div>
        ),
      },

      {
        id: "Pharmacy Incharge",
        title: "Pharmacy Incharge",
        // validate: validateStep(fieldsStep[0]),
        content: ({ data }) => (          
          <div className="flex-1 max-w-full  px-4">

              <div className="relative bg-linear-to-b from-white/10 via-white to-blue-20/10 px-4 sm:px-4">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white">

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Full Name <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.council_name ?? "")} onChange={(e) => { const value = e.target.value; set({ council_name: value }); validateField("council_name", value); }} placeholder="Enter full name"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.council_name && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.council_name} </p>)}
                      </div>
                    </div>

                    {/* Council Registration Number */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Council Registration Number <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.council_reg_number ?? "")} onChange={(e) => { const value = e.target.value; set({ council_reg_number: value }); validateField("council_reg_number", value); }} placeholder="Enter council registration number"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.council_reg_number && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.council_reg_number} </p>)}
                      </div>
                    </div>

                    {/* Qualification */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Qualification <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.qualification ?? "")} onChange={(e) => { const value = e.target.value; set({ qualification: value }); validateField("qualification", value); }} placeholder="Enter qualification"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        {fieldErrors.qualification && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.qualification} </p>)}
                      </div>
                    </div>

                    {/* License Expiry Date */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        License Expiry Date <RequiredField />
                      </Label>

                      <div className="relative group">
                        <Controller name="license_expirydate" control={control}
                          render={({ field }) => (
                            <CustomDatePicker value={String(field.value ?? "")} onChange={(value: string) => { field.onChange(value); set({ license_expirydate: value });  validateField("license_expirydate", value);}}/>
                          )}
                        />
                        {fieldErrors.license_expirydate && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.license_expirydate} </p>)}
                      </div>
                    </div>

                    {/* License Upload */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="license_upload" className="text-[13px] font-semibold text-slate-700">
                        License Upload <RequiredField />
                      </Label>

                      <div className="relative group">
                        {/* document image */}
                        <DocumentUpload selectedFile={data.incharge_license} onFileChange={(file) => { set({ incharge_license: file }); validateField("incharge_license", file);}}/>
                        {fieldErrors.incharge_license && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.incharge_license} </p>)}
                      </div>
                    </div>

                    {/* Appointment Letter Upload */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="appointment_letter_upload" className="text-[13px] font-semibold text-slate-700">
                        Appointment Letter Upload <RequiredField />
                      </Label>

                      <div className="relative group">
                        {/* document image */}
                        <DocumentUpload selectedFile={data.appointment_letter_upload} onFileChange={(file) => { set({ appointment_letter_upload: file }); validateField("appointment_letter_upload", file);}}/>
                        {fieldErrors.appointment_letter_upload && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.appointment_letter_upload} </p>)}
                      </div>
                    </div>

                    {/* Consent Confirmed */}
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Consent Confirmed <RequiredField />
                      </Label>

                      <div className="flex items-center gap-3  transition-all hover:border-slate-300 hover:bg-white">
                        <input type="checkbox" checked={Boolean(data.consent_confirmed)} onChange={(e) => { const value = e.target.checked; set({ consent_confirmed: value }); validateField("consent_confirmed", value); }}
                          className=" text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"
                        />
                        <span className="text-sm text-slate-600">
                          I confirm that the information and documents provided are accurate and valid.
                        </span>
                      </div>
                        {fieldErrors.consent_confirmed && ( <p className="text-red-500 text-xs mt-1"> {fieldErrors.consent_confirmed} </p>)}
                    </div>
                  </div>
                </div>
              </div>
          </div>
        ),
      },
    ],
  };

  return (
    <div className="flex flex-col items-center bg-linear-to-br from-emerald-50 to-emerald-100 h-screen w-screen">
      <Toaster />

      {/* Wizard Form */}
      <div className="relative w-screen h-screen bg-white">
        <div className="w-screen overflow-hidden bg-linear-to-br from-emerald-50 to-emerald-100 flex items-center justify-center">
        <div className="absolute z-8 top-0  max-w-1000 max-h-20% overflow-hidden ">
         
        </div>
      </div>
      
        
        <div className="absolute w-full h-82 bg-green-600" />
         <Slider {...settings}>
            {[
              "pharmacyMedicine.jpeg",
              "two.jpg",
              // "Hospital room-rafiki.png",
              // "Mammography-rafiki.png",
              // "Medical care-rafiki.png",
            ].map((img, i) => (
              <div key={i} className="bg-cover h-80 ">
                <div className="flex h-100 items-center justify-center px-4 opacity-20" style={{ backgroundImage: `url(/vector/${img})` }}>
                </div>
              </div>
            ))}
          </Slider>
       
            <FormWizard ref={wizard} schema={schema} onComplete={(data) => setSubmittedData(data as Ionboarding)}

            nextButtonTemplate={(next) => (
              <button type="button" onClick={() => validateAndContinue(next)} className="bg-gradient-to-r from-emerald-500 to-emerald-700 px-8 py-2 text-sm font-semibold text-white">
                Next
              </button>
            )}

            finishButtonTemplate={(finish) => (
              <button type="button" onClick={() => validateAndContinue(finish)} className="bg-gradient-to-r from-emerald-500 to-emerald-700 px-6 py-2 text-sm font-semibold text-white">
                Finish
              </button>
            )}

            classNames={{
              root: "flex z-10 relative bottom-45 h-250 sm:h-250 lg:h-205 flex-col w-full mx-auto max-w-400 overflow-hidden bg-white shadow-xl",
              stepList: "wizard-step-list flex w-full items-center justify-between gap-3 px-5 py-5 sm:px-3",
              step: "wizard-step",
              stepActive: "wizard-step-active",
              stepIcon: "hidden",
              content: "w-full min-w-0 border-0 bg-white",
              footer: "mt-auto flex w-full shrink-0 items-center justify-end gap-3 px-5 pb-5 sm:px-5",
              backButton: "inline-flex bg-zinc-500 px-8 py-2 text-sm font-semibold text-white shadow-md",
              nextButton: "inline-flex bg-gradient-to-r from-emerald-500 to-emerald-700 px-8 py-2 text-sm font-semibold text-white",
              finishButton: "inline-flex bg-gradient-to-r from-emerald-500 to-emerald-700 px-6 py-2 text-sm font-semibold text-white",
            }}
          />
        </div>
      </div>
  );
};

const Section = ({
  title,
  icon,
  children,
}: {
  title: string; 
  icon: any;
  children: any;
}) => (
  <div>
    <div className="flex items-center gap-2 mb-4">
      <img src={icon} className="w-8 h-8" />
      <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-widest">
        {title}
      </h2>
    </div>
    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
      {children}
    </div>
  </div>
);

const Field = ({
  label,
  type = "text",
  placeholder,
  name,
  register,
  min,
  errors,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  name: unknown;
  register: any;
  min?: number;
  errors?: any;
}) => (
  <div className="flex flex-col gap-1.5">
    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
      {label}
    </Label>
    <Input
      type={type}
      {...register(name)}
      placeholder={placeholder}
      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent placeholder:text-gray-300"
    />
    {errors?.[name as keyof typeof errors] && (
      <p className="text-xs text-red-500">
        {errors[name as keyof typeof errors].message}
      </p>
    )}
  </div>
);
