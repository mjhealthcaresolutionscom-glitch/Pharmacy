const Addbtn = ({label,className,type}:{label:String,className?:String,type?:String}) => {
  return (
        <button
              type="submit"
              className={`px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#14967f] to-[#12b886] text-white text-sm font-semibold shadow-md shadow-teal-600/20 hover:shadow-lg hover:shadow-teal-600/30 hover:-translate-y-0.5 transition-all duration-200 ${className}`}

            >
              {label}
            </button>
  );
};

export default Addbtn;