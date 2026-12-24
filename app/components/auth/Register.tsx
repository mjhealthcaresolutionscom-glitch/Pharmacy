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
  type FormWizardSchema,
    type WizardData,

} from "react-form-wizard-component";
// import "react-form-wizard-component/styles.css";
import * as yup from "yup";
import { isAbsolute } from "path";




export const Register = () => {
  const router = useRouter();


  const validateStep =
  (fields: (keyof yup.InferType<typeof Registerschema>)[]) =>
  ({ data }: any) =>
    Registerschema.pick(fields).isValidSync(data);
  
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

  const { register, handleSubmit, formState: { errors }, } = useForm({ resolver: yupResolver(Registerschema), mode: "onChange"});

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

  const wizard = useRef<FormWizardMethods>(null);
  const set = (patch: Record<string, unknown>) =>
    wizard.current?.updateData(patch);



  const formInitialData = {
    // Business Details
    legal_name: "",
    business_type: "",
    trade_name: "",
    email: "",
    website: "",

    // Registration and Tax
    registration_number: "",
    registration_date: "",
    tax_id_type: "",
    tax_id: "",

    // Registered Address
    reg_address: "",
    reg_city: "",
    state: "",
    reg_district: "",
    reg_postal_code: "",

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

    // Permits
    permitted_category: "",
    narcotics_permit_number: "",

    // Owner / Director
    full_name: "",
    dob: "",
    document_type: "",
    national_id_number: "",
    phone: "",
    owner_email: "",
    address: "",

    // Pharmacy Incharge
    council_reg_number: "",
    qualification: "",
    license_expirydate: "",
    consent_confirmed: false,
  };

  const schema: FormWizardSchema = {
    initialData: formInitialData,

    steps: [
      {
        id: "Business",
        title: "Business Details",
        // validate: validateStep([ "legal_name", "trade_name", "email", "website", "business_type",]),
        content: ({ data }) => (
          
          <div className="flex-1 overflow-y-auto max-w-full px-4 py-4">
              
              {/* Mobile Brand */}
              <div className="lg:hidden flex items-center gap-3 mb-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-200">
                  <span className="text-white text-xl font-bold">M</span>
                </div>
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    MediCare
                  </h2>
              </div>

              <div className="relative mb-2 overflow-hidden rounded-2xl px-4 py-1 sm:px-4 sm:py-1">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>


              {/* Form */}
              <div className=" rounded-sm overflow-hidden">

                {/* Card Header */}
                {/* <div className="px-5 py-3 bg-gradient-to-r from-blue-200 to-emerald-50 overflow-hidden">
                  <h2 className="text-lg font-bold text-slate-900">
                    Business Information
                  </h2>
                </div> */}

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Legal Name */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Legal Name
                      </Label>

                      <div className="relative group">
                        <Input id="legal_name" placeholder="Green Valley Pvt. Ltd."  value={String(data.legal_name ?? "")} onChange={(e) => set({ legal_name: e.target.value })}  
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                        {errors.legal_name?.message && (<p className="!text-red-500 text-xs mt-1">{errors.legal_name.message}</p>)}

                      </div>
                    </div>

                    {/* Business Type */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="business_type" className="text-[13px] font-semibold text-slate-700">
                        Business Type
                      </Label>

                      <div className="relative group">
                        <select id="business_type" value={String(data.business_type ?? "")} onChange={(e) => set({ business_type: e.target.value })}
                          className="h-10 w-full pl-3 rounded-sm border border-slate-200 bg-slate-50/70 text-sm text-gray-900 shadow-sm transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10"
                        >
                          <option value="" disabled>Select business type</option>
                            <option>Public</option>
                            <option>Private</option>
                          
                        </select>
                      </div>
                    </div>

                    {/* Trade Name */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="trade_name" className="text-[13px] font-semibold text-slate-700">
                        Trade Name
                      </Label>

                      <div className="relative group">
                        <Input id="trade_name" value={String(data.trade_name ?? "")} onChange={(e) => set({ trade_name: e.target.value })} placeholder="Green Valley"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"

                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="business_email" className="text-[13px] font-semibold text-slate-700">
                        Business Email
                      </Label>

                      <div className="relative group">
                        <Input id="business_email" type="email" value={String(data.email ?? "")} onChange={(e) => set({ email: e.target.value })} placeholder="name@company.com"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Website */}
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="website" className="text-[13px] font-semibold text-slate-700">
                          Organization Website
                        </Label>
                      </div>

                      <div className="relative group">
                        <Input id="website" type="url" value={String(data.website ?? "")} onChange={(e) => set({ website: e.target.value })} placeholder="https://www.yourorganization.com"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                  </div>

                  {/* Bottom Information */}
                  <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {/* <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center">
                            logo here
                      </div> */}
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          Your information is secure
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Your organization details are protected.
                        </p>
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
        // validate: validateStep([ "registration_number", "registration_date", "tax_id_type", "tax_id",]),
        content: ({ data }) => (          
            <div className="flex-1 overflow-y-auto max-w-[100%]  px-4 py-4">


              {/* Mobile Brand */}
              <div className="lg:hidden flex items-center gap-3 mb-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-200">
                  <span className="text-white text-xl font-bold">M</span>
                </div>
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    MediCare
                  </h2>
              </div>

              <div className="relative mb-2 overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 via-white to-blue-20/10 px-4 py-1 sm:px-4 sm:py-1">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white rounded-3xl overflow-hidden">

                {/* Card Header */}
                {/* <div className="px-5 py-3 bg-gradient-to-r from-blue-200 to-emerald-50 overflow-hidden">
                  <h2 className="text-lg font-bold text-slate-900">
                    Registration and Tax Details
                  </h2>
                </div> */}

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Registration Number */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Registration Number
                      </Label>

                      <div className="relative group">
                        {/* logo here */}

                        <Input value={String(data.registration_number ?? "")} onChange={(e) => set({ registration_number: e.target.value })} placeholder="123457/078/079"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Registration Date */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="registration_date" className="text-[13px] font-semibold text-slate-700">
                        Registration Date
                      </Label>

                      <div className="relative group">
                        {/* Logo here */}

                        <Input id="registration_date" type="date" value={String(data.registration_date ?? "")} onChange={(e) => set({ registration_date: e.target.value })}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Tax ID Type */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="tax_id_type" className="text-[13px] font-semibold text-slate-700">
                        Tax ID Type
                      </Label>

                      <div className="relative group">
                        {/* Logo here */}

                        <select id="tax_id_type" value={String(data.tax_id_type ?? "")} onChange={(e) => set({ tax_id_type: e.target.value })}
                          className="h-10 w-full pl-3 rounded-sm border border-slate-200 bg-slate-50/70 text-sm text-gray-900 shadow-sm transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10"
                        >
                          <option disabled> Select Tax ID Type </option>
                          <option> {/* Nepal */} Pan Card </option>
                          <option> {/* India */} GSTIN </option>
                          <option> {/* Australia */} ABN </option>
                          <option> {/* USA */} EIN </option>
                          <option> {/* Canada */} BN </option>
                        </select>
                      </div>
                    </div>

                    {/* Tax ID */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="tax_id" className="text-[13px] font-semibold text-slate-700">
                        Tax ID
                      </Label>

                      <div className="relative group">
                        {/* Logo here */}

                        <Input id="tax_id" value={String(data.tax_id ?? "")} onChange={(e) => set({ tax_id: e.target.value })} placeholder="601234567" 
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                  </div>

                 {/* Bottom Information */}
                  <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {/* <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center">
                            logo here
                      </div> */}
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          Your information is secure
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Your organization details are protected.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        ),
      },

      {
        id: "registered-address",
        title: "Registered Address",
        // validate: validateStep([ "reg_address", "reg_city", "state", "reg_district", "reg_postal_code",]),
        content: ({ data }) => (
          <div className="flex-1 overflow-y-auto max-w-[100%]  px-4 py-4">
              {/* Mobile Brand */}
              <div className="lg:hidden flex items-center gap-3 mb-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-200">
                  <span className="text-white text-xl font-bold">M</span>
                </div>
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    MediCare
                  </h2>
              </div>

              <div className="relative mb-2 overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 via-white to-blue-20/10 px-4 py-1 sm:px-4 sm:py-1">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white rounded-3xl overflow-hidden">

                {/* Card Header */}
                {/* <div className="px-5 py-3 bg-gradient-to-r from-blue-200 to-emerald-50 overflow-hidden">
                  <h2 className="text-lg font-bold text-slate-900">
                    Registrated Address
                  </h2>
                </div> */}

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Address Line */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Address Line
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.reg_address ?? "")} onChange={(e) => set({ reg_address: e.target.value })} placeholder="Street address"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Registration City */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Registration City
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.reg_city ?? "")} onChange={(e) => set({ reg_city: e.target.value })} placeholder="Kathmandu"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* State / Province */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        State / Province
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.state ?? "")} onChange={(e) => set({ state: e.target.value })} placeholder="State / Province"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Registration District */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Registration District
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.reg_district ?? "")} onChange={(e) => set({ reg_district: e.target.value })} placeholder="Kathmandu"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Registration Postal Code */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Registration Postal Code
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.reg_postal_code ?? "")} onChange={(e) => set({ reg_postal_code: e.target.value })} placeholder="000000"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                  </div>

                  {/* Bottom Information */}
                  <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {/* <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center">
                            logo here
                      </div> */}
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          Your information is secure
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Your organization details are protected.
                        </p>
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
        // validate: validateStep([ "op_address_line", "op_city", "op_state", "op_district", "op_postal_code",]),
        content: ({ data }) => (          
          <div className="flex-1 overflow-y-auto max-w-[100%]  px-4 py-4">
              {/* Mobile Brand */}
              <div className="lg:hidden flex items-center gap-3 mb-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-200">
                  <span className="text-white text-xl font-bold">M</span>
                </div>
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    MediCare
                  </h2>
              </div>

              <div className="relative mb-2 overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 via-white to-blue-20/10 px-4 py-1 sm:px-4 sm:py-1">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white rounded-3xl overflow-hidden">

                {/* Card Header */}
                {/* <div className="px-5 py-3 bg-gradient-to-r from-blue-200 to-emerald-50 overflow-hidden">
                  <h2 className="text-lg font-bold text-slate-900">
                    Office Address
                  </h2>
                </div> */}

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Address Line */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Address Line
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.op_address_line ?? "")} onChange={(e) => set({ op_address_line: e.target.value })} placeholder="Street address"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* City */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        City
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.op_city ?? "")} onChange={(e) => set({ op_city: e.target.value })} placeholder="Kathmandu"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* State / Province */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        State / Province
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.op_state ?? "")} onChange={(e) => set({ op_state: e.target.value })} placeholder="State / Province"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* District */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        District
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.op_district ?? "")} onChange={(e) => set({ op_district: e.target.value })} placeholder="Kathmandu"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Office Postal Code */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Office Postal Code
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.op_postal_code ?? "")} onChange={(e) => set({ op_postal_code: e.target.value })} placeholder="000000"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Information */}
                  <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {/* <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center">
                            logo here
                      </div> */}
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          Your information is secure
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Your organization details are protected.
                        </p>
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
        // validate: validateStep([ "license_number", "issuing_authority", "license_type", "license_issue_date", "license_expiry_date", "renewal_status", "certificate",]),
        content: ({ data }) => (          
          <div className="flex-1 overflow-y-auto max-w-[100%]  px-4 py-4">
              {/* Mobile Brand */}
              <div className="lg:hidden flex items-center gap-3 mb-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-200">
                  <span className="text-white text-xl font-bold">M</span>
                </div>
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    MediCare
                  </h2>
              </div>

              <div className="relative mb-2 overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 via-white to-blue-20/10 px-4 py-1 sm:px-4 sm:py-1">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white rounded-3xl overflow-hidden">

                {/* Card Header */}
                {/* <div className="px-5 py-3 bg-gradient-to-r from-blue-200 to-emerald-50 overflow-hidden">
                  <h2 className="text-lg font-bold text-slate-900">
                    License Details
                  </h2>
                </div> */}

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* License Number */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        License Number
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.license_number ?? "")} onChange={(e) => set({ license_number: e.target.value })} placeholder="Enter license number"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Issuing Authority */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Issuing Authority
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.issuing_authority ?? "")} onChange={(e) => set({ issuing_authority: e.target.value })} placeholder="Enter issuing authority"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* License Type */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        License Type
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.license_type ?? "")} onChange={(e) => set({ license_type: e.target.value })} placeholder="Enter license type"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* License Issue Date */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        License Issue Date
                      </Label>

                      <div className="relative group">
                        <Input type="date" value={String(data.license_issue_date ?? "")} onChange={(e) => set({ license_issue_date: e.target.value })}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* License Expiry Date */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        License Expiry Date
                      </Label>

                      <div className="relative group">
                        <Input type="date" value={String(data.license_expiry_date ?? "")} onChange={(e) => set({ license_expiry_date: e.target.value })}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Renewal Status */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="renewal_status" className="text-[13px] font-semibold text-slate-700">
                        Renewal Status
                      </Label>

                      <div className="relative group">
                        <select id="renewal_status" value={String(data.renewal_status ?? "")} onChange={(e) => set({ renewal_status: e.target.value })}
                          className="h-10 w-full pl-3 rounded-sm border border-slate-200 bg-slate-50/70 text-sm text-gray-900 shadow-sm transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10"
                        >
                          <option value="" disabled>
                            Select Renewal Status
                          </option>
                        </select>
                      </div>
                    </div>

                    {/* Certificate */}
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="certificate" className="text-[13px] font-semibold text-slate-700">
                          Certificate
                        </Label>
                      </div>

                      <div className="relative group">
                        <Input id="certificate" type="file" onChange={(e) => set({ certificate: e.target.files?.[0] ?? null })}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Information */}
                  <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {/* <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center">
                            logo here
                      </div> */}
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          Your information is secure
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Your organization details are protected.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        ),
      },
      {
        id: "permits",
        title: "Permits & Permitted Categories",
        // validate: validateStep([ "permitted_category", "narcotics_permit_number",]),
        content: ({ data }) => (          
          <div className="flex-1 overflow-y-auto max-w-[100%]  px-4 py-4">
              {/* Mobile Brand */}
              <div className="lg:hidden flex items-center gap-3 mb-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-200">
                  <span className="text-white text-xl font-bold">M</span>
                </div>
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    MediCare
                  </h2>
              </div>

              <div className="relative mb-2 overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 via-white to-blue-20/10 px-4 py-1 sm:px-4 sm:py-1">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white rounded-3xl overflow-hidden">

                {/* Card Header */}
                {/* <div className="px-5 py-3 bg-gradient-to-r from-blue-200 to-emerald-50 overflow-hidden">
                  <h2 className="text-lg font-bold text-slate-900">
                    Permits
                  </h2>
                </div> */}

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Permitted Category */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Permitted Category
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.permitted_category ?? "")} onChange={(e) => set({ permitted_category: e.target.value })} placeholder="Enter permitted category"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Narcotics Permit Number */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Narcotics Permit Number
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.narcotics_permit_number ?? "")} onChange={(e) => set({ narcotics_permit_number: e.target.value })} placeholder="Enter narcotics permit number"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Information */}
                  <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {/* <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center">
                            logo here
                      </div> */}
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          Your information is secure
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Your organization details are protected.
                        </p>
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
        // validate: validateStep([ "full_name", "dob", "document_type", "national_id_number", "phone", "owner_email", "address", "owner_photo", "upload_document",]),
        content: ({ data }) => (
          <div className="flex-1 overflow-y-auto max-w-[100%]  px-4 py-4">
              {/* Mobile Brand */}
              <div className="lg:hidden flex items-center gap-3 mb-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-200">
                  <span className="text-white text-xl font-bold">M</span>
                </div>
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    MediCare
                  </h2>
              </div>

              <div className="relative mb-2 overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 via-white to-blue-20/10 px-4 py-1 sm:px-4 sm:py-1">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white rounded-3xl overflow-hidden">

                {/* Card Header */}
                {/* <div className="px-5 py-3 bg-gradient-to-r from-blue-200 to-emerald-50 overflow-hidden">
                  <h2 className="text-lg font-bold text-slate-900">
                    Owner/Director Information
                  </h2>
                </div> */}

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Full Name
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.full_name ?? "")} onChange={(e) => set({ full_name: e.target.value })} placeholder="Enter full name"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Date of Birth */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Date of Birth
                      </Label>

                      <div className="relative group">
                        <Input type="date" value={String(data.dob ?? "")} onChange={(e) => set({ dob: e.target.value })}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Document Type */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Document Type
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.document_type ?? "")} onChange={(e) => set({ document_type: e.target.value })} placeholder="Select document type"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* National ID Number */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        National ID Number
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.national_id_number ?? "")} onChange={(e) => set({ national_id_number: e.target.value })} placeholder="Enter national ID number"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Phone
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.phone ?? "")} onChange={(e) => set({ phone: e.target.value })} placeholder="Enter phone number"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Email
                      </Label>

                      <div className="relative group">
                        <Input type="email" value={String(data.owner_email ?? "")} onChange={(e) => set({ owner_email: e.target.value })} placeholder="Enter email address"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Address */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Address
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.address ?? "")} onChange={(e) => set({ address: e.target.value })} placeholder="Enter full address"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Owner Photo */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="owner_photo" className="text-[13px] font-semibold text-slate-700">
                        Owner Photo
                      </Label>

                      <div className="relative group">
                        <Input id="owner_photo" type="file" accept="image/*" onChange={(e) => set({ owner_photo: e.target.files?.[0] ?? null })}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Upload Document */}
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <Label htmlFor="upload_document" className="text-[13px] font-semibold text-slate-700">
                        Upload Document
                      </Label>

                      <div className="relative group">
                        <Input id="upload_document" type="file" onChange={(e) => set({ upload_document: e.target.files?.[0] ?? null })}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>
                  </div>

                 {/* Bottom Information */}
                  <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {/* <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center">
                            logo here
                      </div> */}
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          Your information is secure
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Your organization details are protected.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        ),
      },
      {
        id: "Pharmacy Incharge",
        title: "Pharmacy Incharge",
        // validate: validateStep([ "council_reg_number", "qualification", "license_expirydate", "license_upload", "appointment_letter_upload", "consent_confirmed",]),
        content: ({ data }) => (          
          <div className="flex-1 overflow-y-auto max-w-[100%]  px-4 py-4">
              {/* Mobile Brand */}
              <div className="lg:hidden flex items-center gap-3 mb-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-200">
                  <span className="text-white text-xl font-bold">M</span>
                </div>
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    MediCare
                  </h2>
              </div>

              <div className="relative mb-2 overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 via-white to-blue-20/10 px-4 py-1 sm:px-4 sm:py-1">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-lg lg:text-xl">
                  Create your account
                </h1>
                <p className="text-sm leading-6 text-slate-400 sm:text-sm">
                  Register your organization to get started.
                </p>
              </div>

              {/* Form */}
              <div className="bg-white rounded-3xl overflow-hidden">

                {/* Card Header */}
                {/* <div className="px-5 py-3 bg-gradient-to-r from-blue-200 to-emerald-50 overflow-hidden">
                  <h2 className="text-lg font-bold text-slate-900">
                    Pharmacy Incharge
                  </h2>
                </div> */}

                {/* Form Fields */}
                <div className="p-5 sm:p-5 lg:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Full Name
                      </Label>

                      <div className="relative group">
                        {/* logo here */}

                        <Input value={String(data.full_name ?? "")} onChange={(e) => set({ full_name: e.target.value })} placeholder="Enter full name"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Council Registration Number */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Council Registration Number
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.council_reg_number ?? "")} onChange={(e) => set({ council_reg_number: e.target.value })} placeholder="Enter council registration number"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Qualification */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Qualification
                      </Label>

                      <div className="relative group">
                        <Input value={String(data.qualification ?? "")} onChange={(e) => set({ qualification: e.target.value })} placeholder="Enter qualification"
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* License Expiry Date */}
                    <div className="flex flex-col gap-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        License Expiry Date
                      </Label>

                      <div className="relative group">
                        <Input type="date" value={String(data.license_expirydate ?? "")} onChange={(e) => set({ license_expirydate: e.target.value })}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* License Upload */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="license_upload" className="text-[13px] font-semibold text-slate-700">
                        License Upload
                      </Label>

                      <div className="relative group">
                        <Input id="license_upload" type="file" onChange={(e) => set({ license_upload: e.target.files?.[0] ?? null })}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Appointment Letter Upload */}
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="appointment_letter_upload" className="text-[13px] font-semibold text-slate-700">
                        Appointment Letter Upload
                      </Label>

                      <div className="relative group">
                        <Input id="appointment_letter_upload" type="file" onChange={(e) => set({ appointment_letter_upload: e.target.files?.[0] ?? null })}
                          className="h-10 text-sm border-slate-200 bg-slate-100/20 rounded-sm text-gray-900 shadow-sm placeholder:!text-gray-400 transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:!border-green-500 focus-visible:!ring-4 focus:!ring-green-500/10"
                        />
                      </div>
                    </div>

                    {/* Consent Confirmed */}
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <Label className="text-[13px] font-semibold text-slate-700">
                        Consent Confirmed
                      </Label>

                      <div className="flex items-center gap-3 p-4 transition-all hover:border-slate-300 hover:bg-white">
                        <input type="checkbox" checked={Boolean(data.consent_confirmed)} onChange={(e) => set({ consent_confirmed: e.target.checked })}
                          className="h-5 w-5 shrink-0 rounded border-slate-300  checked:bg-[green] checked:text-white focus:ring-2 focus:!ring-green-500/20 cursor-pointer"
                        />
                        <span className="text-sm text-slate-600">
                          I confirm that the information and documents provided are accurate and valid.
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Information */}
                  <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {/* <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center">
                            logo here
                      </div> */}
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          Your information is secure
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Your organization details are protected.
                        </p>
                      </div>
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
    <div className="flex flex-col items-center bg-gradient-to-br from-emerald-50 to-emerald-100 h-screen w-screen">
      <Toaster />

      {/* Back Slider */}
      {/* <div className="w-full overflow-hidden bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center">
        <div className="w-full max-w-[1000px] overflow-hidden ">
          <Slider {...settings}>
            {[
              "pharmacyMedicine.jpeg",
              // "Doctor-rafiki.png",
              // "Hospital room-rafiki.png",
              // "Mammography-rafiki.png",
              // "Medical care-rafiki.png",
            ].map((img, i) => (
              <div key={i} className="w-full">
                <div className="flex h-dvh w-full items-center justify-center px-4">
                  <Image
                    alt="Pharmacy illustration"
                    width={1200}
                    height={1200}
                    src={`/vector/${img}`}
                    className="block h-auto max-h-[220dvh] relative bottom-40 w-full object-contain"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div> */}

      {/* Wizard Form */}
      <div className="relative w-screen h-screen bg-white">
        <div className="w-full overflow-hidden bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center">
        <div className="absolute z- top-0 w-full max-w-[1000px] overflow-hidden ">
          <Slider {...settings}>
            {[
              "pharmacyMedicine.jpeg",
              // "Doctor-rafiki.png",
              // "Hospital room-rafiki.png",
              // "Mammography-rafiki.png",
              // "Medical care-rafiki.png",
            ].map((img, i) => (
              <div key={i} className="w-full">
                <div className="flex h-dvh w-full items-center justify-center px-4">
                  <Image
                    alt="Pharmacy illustration"
                    width={1200}
                    height={1200}
                    src={`/vector/${img}`}
                    className="block h-auto max-h-[220dvh] relative bottom-40 w-full object-contain"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
        
        <div className="absolute w-full h-[30vh] bg-green-600" />
        
          <FormWizard ref={wizard} schema={schema} onComplete={(data) => onSubmit(data as Ionboarding)}
                  classNames={{
                    root: "flex relative top-45 flex-col w-full mx-auto max-w-[80%] h-[75vh] min-h-[560px] overflow-hidden bg-white/90 shadow-xl",
                    stepList: "wizard-step-list flex w-full items-center justify-between gap-3 px-5 py-5 sm:px-3",
                    step: "wizard-step",
                    stepActive: "wizard-step-active",
                    content: "w-full min-w-0 border-0 bg-white",
                    footer: "mt-auto flex w-full shrink-0 items-center justify-end gap-3 px-5 pb-5 sm:px-6",
                    backButton: "inline-flex bg-zinc-500 px-8 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-600 hover:shadow-md",
                    nextButton: "inline-flex bg-gradient-to-r from-emerald-500 to-emerald-700 px-8 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-600 hover:to-emerald-800 hover:shadow-md",
                    finishButton: "inline-flex bg-gradient-to-r from-emerald-500 to-emerald-700 px-6 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-600 hover:to-emerald-800 hover:shadow-md",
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
