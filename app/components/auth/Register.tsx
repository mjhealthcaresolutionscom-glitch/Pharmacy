"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Label } from "@/components/medinexus/label";
import { Input } from "@/components/medinexus/input";
import { useEffect, useState } from "react";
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
} from "react-form-wizard-component";
import "react-form-wizard-component/styles.css";
import * as yup from "yup";

const validateStep =
  (fields: (keyof yup.InferType<typeof Registerschema>)[]) =>
  ({ data }: any) =>
    Registerschema.pick(fields).isValidSync(data);

export const Register = () => {
  const router = useRouter();

  const settings = {
    dots: true,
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

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(Registerschema) });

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
        id: "business",
        title: "Business Details",
        validate: validateStep([
          "legal_name",
          "trade_name",
          "email",
          "website",
          "business_type",
        ]),
        content: ({ data }) => (
          <div className="flex-1 overflow-y-auto bg-white">
            <div className="max-w-2xl mx-auto px-8 py-12">
              {/* Mobile logo */}
              <p className="lg:hidden text-blue-600 font-bold text-lg mb-6">
                MediCare
              </p>

              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                  Create Account
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  Register your organization to get started
                </p>
              </div>

              <Section
                title="Business Details"
                icon="/hrm_image/user-authentication.png"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Legal Name
                    </Label>
                    <Input
                      value={String(data.legal_name ?? "")}
                      onChange={(e) => set({ legal_name: e.target.value })}
                      placeholder="Green Valley Pvt. Ltd"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent placeholder:text-gray-300"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Business Type
                    </Label>
                    <select
                      value={String(data.business_type ?? "")}
                      onChange={(e) => set({ business_type: e.target.value })}
                      className="h-10 text-sm bg-white text-black border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    >
                      <option value="" disabled>
                        Select Business
                      </option>

                      {/* {busiessType?.map((businesstype:any, index:any) => (
                            <option className="text-black" key={businesstype.code} value={businesstype.number}>
                              {businesstype.title}
                            </option>
                          ))} */}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Trade Name
                    </Label>
                    <Input
                      value={String(data.trade_name ?? "")}
                      onChange={(e) => set({ trade_name: e.target.value })}
                      placeholder="Green Valley"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent placeholder:text-gray-300"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Email
                    </Label>
                    <Input
                      type="email"
                      value={String(data.email ?? "")}
                      onChange={(e) => set({ email: e.target.value })}
                      placeholder="example@email.com"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent placeholder:text-gray-300"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Website
                    </Label>
                    <Input
                      value={String(data.website ?? "")}
                      onChange={(e) => set({ website: e.target.value })}
                      placeholder="https://example.com"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent placeholder:text-gray-300"
                    />
                  </div>
                </div>
              </Section>
            </div>
          </div>
        ),
      },

      {
        id: "registration",
        title: "Company Registration and Tax",
        validate: validateStep([
          "registration_number",
          "registration_date",
          "tax_id_type",
          "tax_id",
        ]),
        content: ({ data }) => (
          <div className="flex-1 overflow-y-auto bg-white">
            <div className="max-w-2xl mx-auto px-8 py-12">
              {/* Mobile logo */}
              <p className="lg:hidden text-blue-600 font-bold text-lg mb-6">
                MediCare
              </p>

              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                  Create Account
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  Register your organization to get started
                </p>
              </div>

              {/* BASIC INFO */}
              <Section
                title="Registration and Tax Details"
                icon="/hrm_image/user-authentication.png"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Registration Number
                    </Label>
                    <Input
                      value={String(data.registration_number ?? "")}
                      onChange={(e) =>
                        set({ registration_number: e.target.value })
                      }
                      placeholder="123457/078/079"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Registration Date
                    </Label>
                    <Input
                      type="date"
                      value={String(data.registration_date ?? "")}
                      onChange={(e) =>
                        set({ registration_date: e.target.value })
                      }
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Tax ID Type
                    </Label>
                    <select
                      value={String(data.tax_id_type ?? "")}
                      onChange={(e) => set({ tax_id_type: e.target.value })}
                      className="h-10 text-sm bg-white text-black border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    >
                      <option value="" disabled>
                        Select TaxID Type
                      </option>

                      {/* {tax_id?.map((businesstype:any, index:any) => (
                          <option className="text-black" key={businesstype.code} value={businesstype.number}>
                            {businesstype.title}
                          </option>
                        ))} */}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Tax ID
                    </Label>
                    <Input
                      value={String(data.tax_id ?? "")}
                      onChange={(e) => set({ tax_id: e.target.value })}
                      placeholder="601234567"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>
                </div>
              </Section>
            </div>
          </div>
        ),
      },

      {
        id: "registered-address",
        title: "Registered Address",
        validate: validateStep([
          "reg_address",
          "reg_city",
          "state",
          "reg_district",
          "reg_postal_code",
        ]),
        content: ({ data }) => (
          <div className="flex-1 overflow-y-auto bg-white">
            <div className="max-w-2xl mx-auto px-8 py-12">
              {/* Mobile logo */}
              <p className="lg:hidden text-blue-600 font-bold text-lg mb-6">
                MediCare
              </p>

              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                  Create Account
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  Register your organization to get started
                </p>
              </div>

              {/* BASIC INFO */}
              <Section
                title="Registered Address"
                icon="/hrm_image/user-authentication.png"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Address Line
                    </Label>
                    <Input
                      value={String(data.reg_address ?? "")}
                      onChange={(e) => set({ reg_address: e.target.value })}
                      placeholder="Street address"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Registration City
                    </Label>
                    <Input
                      value={String(data.reg_city ?? "")}
                      onChange={(e) => set({ reg_city: e.target.value })}
                      placeholder="Kathmandu"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      State / Province
                    </Label>
                    <Input
                      value={String(data.state ?? "")}
                      onChange={(e) => set({ state: e.target.value })}
                      placeholder="State"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Registration District
                    </Label>
                    <Input
                      value={String(data.reg_district ?? "")}
                      onChange={(e) => set({ reg_district: e.target.value })}
                      placeholder="Kathmandu"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Registration Postal Code
                    </Label>
                    <Input
                      value={String(data.reg_postal_code ?? "")}
                      onChange={(e) => set({ reg_postal_code: e.target.value })}
                      placeholder="000000"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>
                </div>
              </Section>
            </div>
          </div>
        ),
      },
      {
        id: "office-address",
        title: "Office Address",
        validate: validateStep([
          "op_address_line",
          "op_city",
          "op_state",
          "op_district",
          "op_postal_code",
        ]),
        content: ({ data }) => (
          <div className="flex-1 overflow-y-auto bg-white">
            <div className="max-w-2xl mx-auto px-8 py-12">
              {/* Mobile logo */}
              <p className="lg:hidden text-blue-600 font-bold text-lg mb-6">
                MediCare
              </p>

              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                  Create Account
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  Register your organization to get started
                </p>
              </div>

              {/* BASIC INFO */}
              <Section
                title="Office Address"
                icon="/hrm_image/user-authentication.png"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Address Line
                    </Label>
                    <Input
                      value={String(data.op_address_line ?? "")}
                      onChange={(e) => set({ op_address_line: e.target.value })}
                      placeholder="Street address"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      City
                    </Label>
                    <Input
                      value={String(data.op_city ?? "")}
                      onChange={(e) => set({ op_city: e.target.value })}
                      placeholder="Kathmandu"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      State / Province
                    </Label>
                    <Input
                      value={String(data.op_state ?? "")}
                      onChange={(e) => set({ op_state: e.target.value })}
                      placeholder="State"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      District
                    </Label>
                    <Input
                      value={String(data.op_district ?? "")}
                      onChange={(e) => set({ op_district: e.target.value })}
                      placeholder="Kathmandu"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Office Postal Code
                    </Label>
                    <Input
                      value={String(data.op_postal_code ?? "")}
                      onChange={(e) => set({ op_postal_code: e.target.value })}
                      placeholder="000000"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>
                </div>
              </Section>
            </div>
          </div>
        ),
      },

      {
        id: "license",
        title: "License Details",
        validate: validateStep([
          "license_number",
          "issuing_authority",
          "license_type",
          "license_issue_date",
          "license_expiry_date",
          "renewal_status",
          "certificate",
        ]),
        content: ({ data }) => (
          <div className="flex-1 overflow-y-auto bg-white">
            <div className="max-w-2xl mx-auto px-8 py-12">
              {/* Mobile logo */}
              <p className="lg:hidden text-blue-600 font-bold text-lg mb-6">
                MediCare
              </p>

              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                  Create Account
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  Register your organization to get started
                </p>
              </div>

              {/* BASIC INFO */}
              <Section
                title="License Details"
                icon="/hrm_image/user-authentication.png"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      License Number
                    </Label>
                    <Input
                      value={String(data.license_number ?? "")}
                      onChange={(e) => set({ license_number: e.target.value })}
                      placeholder="Enter license number"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Issuing Authority
                    </Label>
                    <Input
                      value={String(data.issuing_authority ?? "")}
                      onChange={(e) =>
                        set({ issuing_authority: e.target.value })
                      }
                      placeholder="Enter issuing authority"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      License Type
                    </Label>
                    <Input
                      value={String(data.license_type ?? "")}
                      onChange={(e) => set({ license_type: e.target.value })}
                      placeholder="Enter license type"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      License Issue Date
                    </Label>
                    <Input
                      type="date"
                      value={String(data.license_issue_date ?? "")}
                      onChange={(e) =>
                        set({ license_issue_date: e.target.value })
                      }
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      License Expiry Date
                    </Label>
                    <Input
                      type="date"
                      value={String(data.license_expiry_date ?? "")}
                      onChange={(e) =>
                        set({ license_expiry_date: e.target.value })
                      }
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Renewal Status
                    </Label>
                    <select
                      value={String(data.renewal_status ?? "")}
                      onChange={(e) => set({ renewal_status: e.target.value })}
                    >
                      <option value="" disabled>
                        Select Renewal Status
                      </option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Certificate
                    </Label>
                    <Input
                      type="file"
                      onChange={(e) =>
                        set({ certificate: e.target.files?.[0] ?? null })
                      }
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>
                </div>
              </Section>
            </div>
          </div>
        ),
      },
      {
        id: "permits",
        title: "Permits & Permitted Categories",
        validate: validateStep([
          "permitted_category",
          "narcotics_permit_number",
        ]),
        content: ({ data }) => (
          <div className="flex-1 overflow-y-auto bg-white">
            <div className="max-w-2xl mx-auto px-8 py-12">
              {/* Mobile logo */}
              <p className="lg:hidden text-blue-600 font-bold text-lg mb-6">
                MediCare
              </p>

              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                  Create Account
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  Register your organization to get started
                </p>
              </div>

              {/* BASIC INFO */}
              <Section
                title="Permits and permitted categories"
                icon="/hrm_image/user-authentication.png"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Permitted Category
                    </Label>
                    <Input
                      value={String(data.permitted_category ?? "")}
                      onChange={(e) =>
                        set({ permitted_category: e.target.value })
                      }
                      placeholder="Enter permitted category"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Narcotics Permit Number
                    </Label>
                    <Input
                      value={String(data.narcotics_permit_number ?? "")}
                      onChange={(e) =>
                        set({ narcotics_permit_number: e.target.value })
                      }
                      placeholder="Enter narcotics permit number"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>
                </div>
              </Section>
            </div>
          </div>
        ),
      },
      {
        id: "owner",
        title: "Owner/Director",
        validate: validateStep([
          "full_name",
          "dob",
          "document_type",
          "national_id_number",
          "phone",
          "owner_email",
          "address",
          "owner_photo",
          "upload_document",
        ]),
        content: ({ data }) => (
          <div className="flex-1 overflow-y-auto bg-white">
            <div className="max-w-2xl mx-auto px-8 py-12">
              {/* Mobile logo */}
              <p className="lg:hidden text-blue-600 font-bold text-lg mb-6">
                MediCare
              </p>

              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                  Create Account
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  Register your organization to get started
                </p>
              </div>

              {/* BASIC INFO */}
              <Section
                title="Owner/Director"
                icon="/hrm_image/user-authentication.png"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Full Name
                    </Label>
                    <Input
                      value={String(data.full_name ?? "")}
                      onChange={(e) => set({ full_name: e.target.value })}
                      placeholder="Enter full name"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Date of Birth
                    </Label>
                    <Input
                      type="date"
                      value={String(data.dob ?? "")}
                      onChange={(e) => set({ dob: e.target.value })}
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Document Type
                    </Label>
                    <Input
                      value={String(data.document_type ?? "")}
                      onChange={(e) => set({ document_type: e.target.value })}
                      placeholder="Select document type"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      National ID Number
                    </Label>
                    <Input
                      value={String(data.national_id_number ?? "")}
                      onChange={(e) =>
                        set({ national_id_number: e.target.value })
                      }
                      placeholder="Enter national ID number"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Phone
                    </Label>
                    <Input
                      value={String(data.phone ?? "")}
                      onChange={(e) => set({ phone: e.target.value })}
                      placeholder="Enter phone number"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Email
                    </Label>
                    <Input
                      type="email"
                      value={String(data.owner_email ?? "")}
                      onChange={(e) => set({ owner_email: e.target.value })}
                      placeholder="Enter email address"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Address
                    </Label>
                    <Input
                      value={String(data.address ?? "")}
                      onChange={(e) => set({ address: e.target.value })}
                      placeholder="Enter full address"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Owner Photo
                    </Label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        set({ owner_photo: e.target.files?.[0] ?? null })
                      }
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Upload Document
                    </Label>
                    <Input
                      type="file"
                      onChange={(e) =>
                        set({ upload_document: e.target.files?.[0] ?? null })
                      }
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>
                </div>
              </Section>
            </div>
          </div>
        ),
      },
      {
        id: "Pharmacy Incharge",
        title: "Pharmacy Incharge",
        validate: validateStep([
          "council_reg_number",
          "qualification",
          "license_expirydate",
          "license_upload",
          "appointment_letter_upload",
          "consent_confirmed",
        ]),
        content: ({ data }) => (
          <div className="flex-1 overflow-y-auto bg-white">
            <div className="max-w-2xl mx-auto px-8 py-12">
              {/* Mobile logo */}
              <p className="lg:hidden text-blue-600 font-bold text-lg mb-6">
                MediCare
              </p>

              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                  Create Account
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  Register your organization to get started
                </p>
              </div>

              {/* BASIC INFO */}
              <Section
                title="Owner/Director"
                icon="/hrm_image/user-authentication.png"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Full Name
                    </Label>
                    <Input
                      value={String(data.full_name ?? "")}
                      onChange={(e) => set({ full_name: e.target.value })}
                      placeholder="Enter full name"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Council Registration Number
                    </Label>
                    <Input
                      value={String(data.council_reg_number ?? "")}
                      onChange={(e) =>
                        set({ council_reg_number: e.target.value })
                      }
                      placeholder="Enter council registration number"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Qualification
                    </Label>
                    <Input
                      value={String(data.qualification ?? "")}
                      onChange={(e) => set({ qualification: e.target.value })}
                      placeholder="Enter qualification"
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      License Expiry Date
                    </Label>
                    <Input
                      type="date"
                      value={String(data.license_expirydate ?? "")}
                      onChange={(e) =>
                        set({ license_expirydate: e.target.value })
                      }
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      License Upload
                    </Label>
                    <Input
                      type="file"
                      onChange={(e) =>
                        set({ license_upload: e.target.files?.[0] ?? null })
                      }
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Appointment Letter Upload
                    </Label>
                    <Input
                      type="file"
                      onChange={(e) =>
                        set({
                          appointment_letter_upload:
                            e.target.files?.[0] ?? null,
                        })
                      }
                      className="h-10 text-sm bg-white border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Consent Confirmed
                    </Label>
                    <input
                      type="checkbox"
                      checked={Boolean(data.consent_confirmed)}
                      onChange={(e) =>
                        set({ consent_confirmed: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-gray-300"
                    />
                  </div>
                </div>
              </Section>
            </div>
          </div>
        ),
      },
    ],
  };

  return (
    <div className="flex h-screen">
      <Toaster />

      {/* LEFT SIDE */}
      <div className="w-1/2 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="w-[80%]">
          <Slider {...settings}>
            {[
              "Hospital building-rafiki.png",
              "Doctor-rafiki.png",
              "Hospital room-rafiki.png",
              "Mammography-rafiki.png",
              "Medical care-rafiki.png",
            ].map((img, i) => (
              <div key={i} className="flex flex-col items-center">
                <img
                  src={`/vector/${img}`}
                  className="w-[90%] mx-auto drop-shadow-lg"
                />
                <p className="text-sm text-gray-600 mt-4 text-center">
                  Smart healthcare management system
                </p>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* RIGHT SIDE */}
      {/* RIGHT SIDE — Scrollable form */}
      {/* <form className="space-y-10" onSubmit={handleSubmit(onSubmit)}> */}

      <FormWizard
        ref={wizard}
        schema={schema}
        onComplete={(data) => onSubmit(data as Ionboarding)}
      />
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
