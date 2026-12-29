"use client";

const ToggleSwitch = ({ checked, onChange }) => {
    return (
        <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${checked ? "bg-green-600" : "bg-gray-300"}`}>
            <span className={`inline-block h-3 w-3 rounded-full bg-white transition-transform ${ checked ? "translate-x-4" : "translate-x-1"}`}/>
        </button>
    );
};

export default ToggleSwitch;
