interface Owner {
  ownerName: string;
  share: number;
}

interface OwnerShareProps{
    owners: Owner[];
}
const OwnerShare = ({ owners }: OwnerShareProps) => {
    
  return (
    <div className="flex flex-wrap gap-1">
        {owners.length == 0 && (
            <div className="w-35 h-35 border-2 border-dashed border-teal-800 rounded flex flex-col items-center justify-center gap-2">

                <div className="w-20 h-20 border-10 border-green-600 rounded-full flex items-center justify-center">
                    <span className="text-base font-bold text-gray-800">
                    0%
                    </span>
                </div>

                <h3 className="text-base font-bold text-gray-800">
                    Example
                </h3>
            </div>
        )}


        {owners.map((owner, index) => (
            <div key={index} className="w-35 h-35 border-2 border-dashed border-teal-800 rounded flex flex-col items-center justify-center gap-2">
                <div className="w-20 h-20 border-10 border-green-600 rounded-full flex flex-col items-center justify-center">
                    <span className="text-base font-bold text-gray-800">
                        {owner.share}%
                    </span>
                </div>

                <h3 className="text-base font-bold text-gray-800">
                    {owner.ownerName}
                </h3>
            </div>
        ))}   
    </div>
  );
};

export { OwnerShare };