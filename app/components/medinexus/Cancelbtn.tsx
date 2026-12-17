import { useRouter } from "next/navigation";

const Cancelbtn = ({label,className,url="/"}:{label:String,className?:String,url?:string}) => {

  const router = useRouter();
  return (
        <button
         onClick={()=>router.push(url)} 
              type="button"
              className="px-6 py-2.5 rounded-lg bg-gray-100 font-black hover:bg-gradient-to-r from-red-500 to-red-400 hover:text-white text-sm font-semibold shadow-md shadow-teal-600/20 hover:shadow-lg hover:shadow-teal-600/30 hover:-translate-y-0.5 transition-ease-out duration-300"
            >
              {label}
            </button>
  );
};

export default Cancelbtn;

   