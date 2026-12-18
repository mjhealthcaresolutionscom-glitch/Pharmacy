'use client'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Label } from '@/components/medinexus/label';
import { Input } from '@/components/medinexus/input';
import { useEffect, useState } from "react";
// import { hoshpitalOnBoarding } from "../../services/Auth";
// import { getAllCountries } from "@services/Config";
import { useForm, SubmitHandler } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup";
import { Registerschema } from "../../schemas/Register.schema";
import { Ionboarding } from "@interface/Ionboarding";
import toast, { Toaster } from 'react-hot-toast';
import { useRouter } from 'next/navigation'
// import countries from "@/data/countries";
import axios from "axios";
import { string } from "yup";
import { registerHospital } from "@/store/features/HospitalRegisterSlice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
export const instant = false  
import { NextResponse } from 'next/server';


export const Register = () => {

  const router = useRouter()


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



  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(Registerschema) });
  
  // Cookie token authentication
  const onSubmit: SubmitHandler<Ionboarding> = async (data) => {
    try {
      const response = await dispatch(registerHospital(data));

      if (registerHospital.fulfilled.match(response)) {
        const message = response.payload?.message;

        if (message) {
          document.cookie = `Message=${message}`;

          router.push("/auth/requestOTP");    
        }
      }
      else {
        console.log("Regitration error!");
      }
    } catch (error) {
        console.log("Registration error:", error);
    }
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
              "Medical care-rafiki.png"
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
      <div className="flex-1 overflow-y-auto bg-white">
        <div className="max-w-2xl mx-auto px-8 py-12">

          {/* Mobile logo */}
          <p className="lg:hidden text-blue-600 font-bold text-lg mb-6">MediCare</p>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Create Account</h1>
            <p className="text-gray-400 text-sm mt-1">Register your organization to get started</p>
          </div>

          <form className="space-y-10" onSubmit={handleSubmit(onSubmit)}>
            
            {/* BASIC INFO */}
            <Section title="Account Credentials" icon="/hrm_image/user-authentication.png">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Hoshpital Name" placeholder="Green Valley Hospital" name="name" register={register} errors={errors} />
                <Field label="Legal Name" placeholder="Green Valley Pvt. Ltd" name="legal_name" register={register} errors={errors} />
                <Field label="Trade Name" placeholder="Green Valley" name="trade_name" register={register} errors={errors} />
                <Field label="Email" type="email" placeholder="example@email.com" name="email" register={register} errors={errors}/>
                <Field label="Password" type="password" placeholder="••••••••" name="password" register={register} errors={errors}/>
                <Field label="Confirm Password" type="password" placeholder="••••••••" name="confirm_password" register={register} errors={errors}/>
              </div>
            </Section>

            {/* ORGANIZATION */}
            <Section title="Organization Details" icon="/hrm_image/pin.png">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Registration Number" placeholder="REG-000000" name="registration_number" register={register} errors={errors} />
                <Field label="Company Registration Number" placeholder="REG-000000" name="company_reg_number" register={register} errors={errors} />
                <Field label="Registration Date" type="date" name="registration_date" register={register} errors={errors}/>
                <Field label="Tax ID Type" placeholder="e.g. PAN" name="tax_id_type" register={register} errors={errors}/>
                <Field label="Tax ID" placeholder="TAX-000000" name="tax_id" register={register} errors={errors}/>
                <Field label="Website" placeholder="https://example.com" name="website" register={register} errors={errors}/>
                <Field label="Emergency Contact" placeholder="+1 000 000 0000" name="emergency_contact" register={register} errors={errors} />

                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Business Type
                  </Label>
                  <select
                    {...register("business_type")} className="h-10 text-sm bg-white text-black border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select Business
                    </option>

                    {/* {countries?.map((country:any, index:any) => (
                      <option className="text-black" key={country.code} value={country.number}>
                        {country.title}
                      </option>
                    ))} */}
                  </select>
                </div>

                <Field label="Business Phone" type="tel" placeholder="+977 9800000000" name="business_phone" register={register} errors={errors}/>
                <Field label="Established Date" type="date" name="established_date" register={register} errors={errors}/>

                <div className="sm:col-span-2">
                  <Field label="Logo" type="file" name="logo" register={register} errors={errors}/>
                </div>
              </div>
            </Section>

            {/* ADDRESS */}
            <Section title="Address" icon="/hrm_image/location.png">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Field label="Address Line 1" placeholder="Street address" name="address_line1" register={register} errors={errors}/>
                </div>

                <div className="sm:col-span-2">
                  <Field label="Address Line 2" placeholder="Suite, building, etc. (optional)" name="address_line2" register={register} errors={errors}/>
                </div>

                <div className="sm:col-span-2">
                  <Field label="Registration Address Line" placeholder="Street address" name="reg_address_line" register={register} errors={errors}/>
                </div>

                <Field label="Registration City" placeholder="Kathmandu" name="reg_city" register={register} errors={errors}/>
                <Field label="Registration District" placeholder="Kathmandu" name="reg_district" register={register} errors={errors}/>
                <Field label="Registration Ward" placeholder="32" name="reg_ward" register={register} errors={errors}/>
                <Field label="Registration Postal Code" placeholder="000000" name="reg_postal_code" register={register} errors={errors}/>

                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Registration Province / State
                  </Label>
                  <select
                    {...register("reg_province_state")} className="h-10 text-sm bg-white text-black border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select Province
                    </option>

                    {/* {countries?.map((country:any, index:any) => (
                      <option className="text-black" key={country.code} value={country.number}>
                        {country.title}
                      </option>
                    ))} */}
                  </select>
                </div>

                <Field label="City" placeholder="City" name="city" register={register} errors={errors}/>
                <Field label="State / Province" placeholder="State" name="state" register={register} errors={errors}/>

                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Country
                  </Label>
                  <select
                    {...register("countryName")} className="h-10 text-sm bg-white text-black border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    defaultValue=""
                    //  errors={errors}
                  >
                    <option value="" disabled>
                      Select Country
                    </option>

                    {/* {countries?.map((country:any, index:any) => (
                      <option className="text-black" key={country.code} value={country.number}>
                        {country.title}
                      </option>
                    ))} */}
                  </select>
                </div>

                <Field label="Postal Code" placeholder="000000" name="postal_code" register={register} />

                <div className="sm:col-span-2 mt-4">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
                    <input type="checkbox" {...register("op_same_as_reg")} className="h-4 w-4"/>
                    Operating Address Same as Registration Address
                  </label>
                </div>

                <div className="sm:col-span-2">
                  <Field label="Operation Address Line" placeholder="Street address" name="op_address_line" register={register} errors={errors}/>
                </div>

                <Field label="Operation City" placeholder="Kathmandu" name="op_city" register={register} errors={errors}/>
                <Field label="Operation District" placeholder="Kathmandu" name="op_district" register={register} errors={errors}/>
                <Field label="Operation Ward" placeholder="32" name="op_ward" register={register} errors={errors}/>
                <Field label="Operation Postal Code" placeholder="000000" name="op_postal_code" register={register} errors={errors}/>

                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Operation Province / State
                  </Label>
                  <select
                    {...register("op_province_state")} className="h-10 text-sm bg-white text-black border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select Province
                    </option>

                    {/* {countries?.map((country:any, index:any) => (
                      <option className="text-black" key={country.code} value={country.number}>
                        {country.title}
                      </option>
                    ))} */}
                  </select>
                </div>

                <Field label="GPS Latitude" placeholder="27.324234" name="gps_latitude" register={register} errors={errors}/>
                <Field label="GPS Longitude" placeholder="85.324242" name="gps_longitude" register={register} errors={errors}/>
              </div>
            </Section>

            {/* SUBMIT */}
            <button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold">
              Create Account →
            </button>

            <p className="text-center text-xs text-gray-400 pb-4">
              Already have an account?{" "}
              <a href="/auth/login" className="text-blue-500 hover:underline font-medium">Sign in</a>
            </p>

          </form>
        </div>
      </div>
    </div>

  );
};





const Section = ({ title, icon, children }:{title:string ,icon:any, children:any}) => (
  <div>
    <div className="flex items-center gap-2 mb-4">
       <img
            src={icon}
            className="w-8 h-8"
          />
      <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-widest">{title}</h2>
    </div>
    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
      {children}
    </div>
  </div>
);

const Field = ({ label, type = "text", placeholder, name, register ,min ,errors}:{label:string,type?:string,placeholder?:string,name:unknown,register:any,min?:number,errors?:any}) => (
  <div className="flex flex-col gap-1.5">
    <Label className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</Label>
    <Input
      type={type}
      {...register(name)}
      placeholder={placeholder}

      className="h-10 text-sm bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent placeholder:text-gray-300"
    />
     {errors?.[name as keyof typeof errors] && (
      <p className="text-xs text-red-500">{errors[name as keyof typeof errors].message}</p>
    )}
  </div>
);