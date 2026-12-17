"use client";
import { useState, useEffect, useCallback } from "react";
import { Label } from "@/components/medinexus/label";
import { Input } from "@/components/medinexus/input";
import Table from "@/components/medinexus/Table";
import Modal from "@/components/medinexus/Modal";
import Userscards from "@/components/medinexus/pharmacy/cards/prescription";
import SortBy from "@/components/medinexus/SortBy";
import { getTotalUseraccoringToType } from "@/services/Sum";
import { excelExport } from "@/services/Pharmacy";
import { Ifilter } from "@/interface/IFilter";
import Exportbtn from "@components/medinexus/Exportbtn";
import { X } from "lucide-react";
import { FaPlus } from "react-icons/fa";
import { Controller } from "react-hook-form";
import Cancelbtn from "@/components/medinexus/Cancelbtn";
import CustomDatePicker from "@/components/medinexus/CustomDatePicker";
import { useForm, SubmitHandler } from "react-hook-form";

interface Iuse {
  medicine_name: string;
  category: string;
  manufacturer: string;
  unit_price: string | number;
  opening_stock: string | number;
  reorder_level: string | number;
  expiry_date: string | number;
  description: string;
}

const prescription = () => {
  const [TotalPrescription, setTotalPrescription] = useState<number | string>(0);
  const [PendingPrescription, setPendingPrescription] = useState<number | string>(0);
  const [CompletedPrescription, setCompletedPrescription] = useState<number | string>(0);
  const [TodayPrescription, setTodayPrescription] = useState<number | string>(0);
  const [showModal, setShowModal] = useState(false);
  const [query, setquery] = useState<Ifilter>({
    search: null,
    filters: null,
    dateRange: { key: null, from: null, to: null },
    sort: { key: null, order: null },
  });

  //toggel modal code
  function openUserModal() {
    setShowModal(true);
  }

  useEffect(() => {
    const { data: usercount } = getTotalUseraccoringToType();
    setTotalPrescription(
      usercount?.find(
        (item: { title: string; count: number }) =>
          item.title == "Total Prescriptions",
      )?.total ?? 0,
    );
    setPendingPrescription(
      usercount?.find(
        (item: { title: string; count: number }) => item.title == "Pending Prescriptions",
      )?.total ?? 0,
    );
    setCompletedPrescription(
      usercount?.find(
        (item: { title: string; count: number }) => item.title == "Completed Prescriptions",
      )?.total ?? 0,
    );
    setTodayPrescription(
      usercount?.find(
        (item: { title: string; count: number }) => item.title == "Today's Prescriptions",
      )?.total ?? 0,
    );
  });

  const handleShorting = useCallback((value: string) => {
    setquery((filterValue) => ({
      ...filterValue,
      sort: { key: "id", order: value },
    }));
  }, []);

  const handleExport = async () => {
    const blob = await excelExport();
    return blob;
  };


  const data = [
    {
    prescriptionId: "RX-2026-001",
    dateIssued: "2026-10-01",
    hospitalId: "HSP-001",
    hospitalName: "Everest General Hospital",
    prescriberName: "Dr. Aarav Sharma",
    prescriptionLicense: "NMC-45821",
    patientId: "PAT-1001",
    patientName: "Sita Thapa",
    patientDOB: "1998-04-15",
    patientSex: "Female",
    diagnosisNote: "Acute bacterial infection",
    strength: "500 mg",
    dosageForm: "Tablet",
    directions: "Take 1 tablet twice daily after meals",
    quantity: 14,
    daysSupply: 7,
    refills: 0,
    pharmacyId: "PHR-001",
    pharmacyName: "Everest Hospital Pharmacy",
    status: "Dispensed",
    notes: "Complete the full course",
  },
  {
    prescriptionId: "RX-2026-002",
    dateIssued: "2026-10-02",
    hospitalId: "HSP-002",
    hospitalName: "Kathmandu City Hospital",
    prescriberName: "Dr. Nisha Karki",
    prescriptionLicense: "NMC-36214",
    patientId: "PAT-1002",
    patientName: "Bibek Joshi",
    patientDOB: "1985-08-22",
    patientSex: "Male",
    diagnosisNote: "Fever and headache",
    strength: "500 mg",
    dosageForm: "Tablet",
    directions: "Take as directed by the physician",
    quantity: 10,
    daysSupply: 5,
    refills: 0,
    pharmacyId: "PHR-002",
    pharmacyName: "City Care Pharmacy",
    status: "Pending",
    notes: "Awaiting pharmacy verification",
  },
  {
    prescriptionId: "RX-2026-003",
    dateIssued: "2026-10-03",
    hospitalId: "HSP-001",
    hospitalName: "Everest General Hospital",
    prescriberName: "Dr. Rohan Adhikari",
    prescriptionLicense: "NMC-52763",
    patientId: "PAT-1003",
    patientName: "Anisha Gurung",
    patientDOB: "2002-11-09",
    patientSex: "Female",
    diagnosisNote: "Seasonal allergic rhinitis",
    strength: "10 mg",
    dosageForm: "Tablet",
    directions: "Take 1 tablet once daily as prescribed",
    quantity: 10,
    daysSupply: 10,
    refills: 1,
    pharmacyId: "PHR-003",
    pharmacyName: "Green Cross Pharmacy",
    status: "Dispensed",
    notes: "Monitor symptom improvement",
  },
  {
    prescriptionId: "RX-2026-004",
    dateIssued: "2026-10-04",
    hospitalId: "HSP-003",
    hospitalName: "Patan Community Hospital",
    prescriberName: "Dr. Suman Bista",
    prescriptionLicense: "NMC-41892",
    patientId: "PAT-1004",
    patientName: "Rajesh Maharjan",
    patientDOB: "1976-02-18",
    patientSex: "Male",
    diagnosisNote: "Hypertension follow-up",
    strength: "5 mg",
    dosageForm: "Tablet",
    directions: "Take once daily as prescribed",
    quantity: 30,
    daysSupply: 30,
    refills: 2,
    pharmacyId: "PHR-004",
    pharmacyName: "Patan Medical Pharmacy",
    status: "Active",
    notes: "Routine blood pressure monitoring",
  },
  {
    prescriptionId: "RX-2026-005",
    dateIssued: "2026-10-05",
    hospitalId: "HSP-002",
    hospitalName: "Kathmandu City Hospital",
    prescriberName: "Dr. Priya Shrestha",
    prescriptionLicense: "NMC-29476",
    patientId: "PAT-1005",
    patientName: "Nabin Tamang",
    patientDOB: "1993-06-30",
    patientSex: "Male",
    diagnosisNote: "Gastric discomfort",
    strength: "20 mg",
    dosageForm: "Capsule",
    directions: "Take as prescribed before meals",
    quantity: 14,
    daysSupply: 14,
    refills: 0,
    pharmacyId: "PHR-002",
    pharmacyName: "City Care Pharmacy",
    status: "Dispensed",
    notes: "Follow dietary advice",
  },
  {
    prescriptionId: "RX-2026-006",
    dateIssued: "2026-10-06",
    hospitalId: "HSP-004",
    hospitalName: "Bhaktapur Health Center",
    prescriberName: "Dr. Kiran Poudel",
    prescriptionLicense: "NMC-61385",
    patientId: "PAT-1006",
    patientName: "Mina Rai",
    patientDOB: "1968-12-12",
    patientSex: "Female",
    diagnosisNote: "Type 2 diabetes follow-up",
    strength: "500 mg",
    dosageForm: "Tablet",
    directions: "Take according to the prescribed schedule",
    quantity: 60,
    daysSupply: 30,
    refills: 1,
    pharmacyId: "PHR-005",
    pharmacyName: "Bhaktapur Care Pharmacy",
    status: "Active",
    notes: "Routine glucose monitoring",
  },
  {
    prescriptionId: "RX-2026-007",
    dateIssued: "2026-10-07",
    hospitalId: "HSP-003",
    hospitalName: "Patan Community Hospital",
    prescriberName: "Dr. Suman Bista",
    prescriptionLicense: "NMC-41892",
    patientId: "PAT-1007",
    patientName: "Prakash Lama",
    patientDOB: "1990-03-25",
    patientSex: "Male",
    diagnosisNote: "Vitamin deficiency",
    strength: "1000 IU",
    dosageForm: "Capsule",
    directions: "Take as directed by the physician",
    quantity: 30,
    daysSupply: 30,
    refills: 0,
    pharmacyId: "PHR-004",
    pharmacyName: "Patan Medical Pharmacy",
    status: "Cancelled",
    notes: "Cancelled before dispensing",
  },
  {
    prescriptionId: "RX-2026-008",
    dateIssued: "2026-10-08",
    hospitalId: "HSP-005",
    hospitalName: "Lalitpur Specialty Hospital",
    prescriberName: "Dr. Samiksha KC",
    prescriptionLicense: "NMC-58317",
    patientId: "PAT-1008",
    patientName: "Ritika Basnet",
    patientDOB: "2000-07-14",
    patientSex: "Female",
    diagnosisNote: "Dry cough",
    strength: "100 mg/5 mL",
    dosageForm: "Syrup",
    directions: "Use only as prescribed",
    quantity: 100,
    daysSupply: 5,
    refills: 0,
    pharmacyId: "PHR-006",
    pharmacyName: "Lalitpur Hospital Pharmacy",
    status: "Pending",
    notes: "Pending pharmacist review",
  },
  {
    prescriptionId: "RX-2026-009",
    dateIssued: "2026-10-09",
    hospitalId: "HSP-004",
    hospitalName: "Bhaktapur Health Center",
    prescriberName: "Dr. Kiran Poudel",
    prescriptionLicense: "NMC-61385",
    patientId: "PAT-1009",
    patientName: "Suresh Khatri",
    patientDOB: "1988-09-05",
    patientSex: "Male",
    diagnosisNote: "Muscle pain",
    strength: "200 mg",
    dosageForm: "Tablet",
    directions: "Take according to physician instructions",
    quantity: 10,
    daysSupply: 5,
    refills: 0,
    pharmacyId: "PHR-005",
    pharmacyName: "Bhaktapur Care Pharmacy",
    status: "Expired",
    notes: "Prescription validity expired",
  },
  {
    prescriptionId: "RX-2026-010",
    dateIssued: "2026-10-10",
    hospitalId: "HSP-005",
    hospitalName: "Lalitpur Specialty Hospital",
    prescriberName: "Dr. Samiksha KC",
    prescriptionLicense: "NMC-58317",
    patientId: "PAT-1010",
    patientName: "Puja Khadka",
    patientDOB: "1995-01-27",
    patientSex: "Female",
    diagnosisNote: "Follow-up consultation",
    strength: "25 mg",
    dosageForm: "Tablet",
    directions: "Take as directed by the physician",
    quantity: 15,
    daysSupply: 15,
    refills: 1,
    pharmacyId: "PHR-006",
    pharmacyName: "Lalitpur Hospital Pharmacy",
    status: "Active",
    notes: "Follow-up appointment recommended",
  },
  ];

  const { control, formState: { errors }, } = useForm<{ expiry: unknown}>({
      defaultValues: { expiry: null},
    });
  const [prescriptionData, setPrescriptionData] = useState<[]>(data);

  return (
    <>
      <div className="flex flex-col space-y-5">
        <div className="flex justify-between">
          <h1>Prescription</h1>
          <Exportbtn handleExport={handleExport} />
        </div>

        <Userscards
          TotalPrescription={TotalPrescription}
          PendingPrescription={PendingPrescription}
          CompletedPrescription={CompletedPrescription}
          TodayPrescription={TodayPrescription}
        />

        <div className="flex justify-between content-fit">
        <SortBy handleShorting={handleShorting} />

        <div
          className="inline-flex self-end w-44 items-center gap-2 px-4 py-3 rounded bg-[#2d71b4] text-white border border-[#14967f] shadow-sm hover:shadow-md transition hover:-translate-y-0.5 transition duration-200 hover:bg-[#24619a] cursor-pointer select-none"
          onClick={openUserModal}
        >
          <FaPlus size={16} />
          <span className="text-sm font-semibold leading-none">Add Prescription</span>
        </div>
      </div>

        {/* modal code Start from here */}
      <Modal
        showModal={showModal}
        className="w-[60rem] max-w-4xl rounded-2xl overflow-hidden shadow-2xl mt-8 border border-gray-200"
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-5 bg-[#2d71b4]">
          <div>
            <h2 className="text-white/80 text-lg font-semibold">
              Upload Medicine
            </h2>
            <p className="text-white/60 text-sm mt-1">
              Fill in the details to add a new medicine
            </p>
          </div>
          <div>
            <X
              className="text-white cursor-pointer h-7 w-7 hover:bg-[#24619a] transition duration-200"
              onClick={() => setShowModal(false)}
            />
          </div>
        </div>

        {/* Form */}
        <form className="bg-white px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 overflow-y-auto">
          <div className="flex flex-col space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              Medicine Name
            </Label>
            <Input
              type="text"
              className="h-10 w-full border border-gray-300 rounded-lg px-3 text-sm text-gray-800 shadow-sm outline-none transition duration-200"
            />
          </div>

          <div className="flex flex-col space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              Category
            </Label>
            <select className="w-full h-10 border border-gray-300 rounded-lg px-3 text-sm text-gray-700 bg-white shadow-sm outline-none transition duration-200">
              <option value="">Category</option>
            </select>
          </div>

          <div className="flex flex-col space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              Manufacturer
            </Label>
            <Input
              type="text"
              className="h-10 w-full border border-gray-300 rounded-lg px-3 text-sm text-gray-800 shadow-sm outline-none transition duration-200"
            />
          </div>

          <div className="flex flex-col space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              Unit Price
            </Label>
            <div className="flex w-full">
              <span className="h-10 flex items-center px-4 bg-gray-50 border border-r-0 border-gray-300 rounded-l-lg text-sm font-medium text-gray-600">
                RS
              </span>

              <Input
                type="number"
                min="1"
                className="h-10 border border-gray-300 rounded-r-lg text-sm px-3 w-full text-gray-800 shadow-sm outline-none transition duration-200"
              />
            </div>
          </div>

          <div className="flex flex-col space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Opening Stock
            </Label>
            <Input
              type="number"
              min="1"
              className="h-10 w-full border border-gray-300 rounded-lg px-3 text-sm text-gray-800 shadow-sm outline-none transition duration-200"
            />
          </div>

          <div className="flex flex-col space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Reorder Level
            </Label>
            <Input
              type="number"
              min="1"
              className="h-10 w-full border border-gray-300 rounded-lg px-3 text-sm text-gray-800 shadow-sm outline-none transition duration-200"
            />
          </div>

          <div className="flex flex-col space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Expiry Date
            </Label>
            <Controller name="expiry" control={control} render={({ field }) => (
              <CustomDatePicker value={field.value} onChange={field.onChange} error={errors?.expiry}/>
              )}
            />

        {/* <input type="date" className="h-10 w-full border border-gray-300 rounded-lg px-3 text-sm text-gray-800 shadow-sm outline-none transition duration-200"/> */}
          </div>

          <div>{/* other input area */}</div>

          <div className="flex flex-col space-y-1.5 md:col-span-2">
            <Label className="text-sm font-medium text-gray-700">
              Description
            </Label>
            <textarea
              placeholder="Description"
              className="w-full min-h-24 border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-800 shadow-sm outline-none resize-y transition duration-200 placeholder:text-gray-400"
            />
          </div>
        </form>

        <div className="flex justify-end gap-2 bg-white px-4 pb-4">
          <button
            type="submit"
            className="px-4 py-1.5 rounded-lg bg-[#2d71b4] text-white text-sm font-medium hover:bg-[#24619a] shadow-md transition"
          >
            Add Medicine
          </button>

          <button
            onClick={() => setShowModal(false)}
            type="button"
            className="px-6 py-2.5 rounded-lg bg-gray-100 font-black hover:bg-gradient-to-r from-red-500 to-red-400 hover:text-white text-sm font-semibold shadow-md shadow-teal-600/20 hover:shadow-lg hover:shadow-teal-600/30 hover:-translate-y-0.5 transition-ease-out duration-300"
          >
            Cancel
          </button>
        </div>

      </Modal>


        {/* <Formmodal showmainFrom={showModal} hideModal={hideModal}/> */}

        <Table
          data={prescriptionData}
          // showaction={false}
          // columnRenderers={{
          // action: (value, row) => {
          // return (
          // <div className="flex space-x-8">
          //   <img
          //     src={"/laboratory_icons/flask/chemical-experiment.png"}
          //     className="w-8 cursor-pointer"
          //   />
          //   <img
          //     src={"/laboratory_icons/flask/volumetric-flask.png"}
          //     className="w-8 cursor-pointer"
          //   />
          // </div>
          // );
          // },
          // }}
          columns={[
            { title: "Prescription ID" },
            { title: "Date Issued" },
            { title: "Hospital ID" },
            { title: "Hospital Name" },
            { title: "Prescriber Name" },
            { title: "Prescription License" },
            { title: "Patient ID" },
            { title: "Patient Name" },
            { title: "Patient DOB" },
            { title: "Patient Sex" },
            { title: "Diagnosis Note" },
            { title: "Strength" },
            { title: "Dosage Form" },
            { title: "Directions" },
            { title: "Quantity" },
            { title: "Days Supply" },
            { title: "Refills" },
            { title: "Pharmacy ID" },
            { title: "Pharmacy Name" },
            { title: "Status" },
            { title: "Notes" },

          ]}
        />
      </div>
    </>
  );
};
export default prescription;
