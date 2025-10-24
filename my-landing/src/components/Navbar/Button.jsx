import React from "react";

export default function Button({ children, variant = "primary", classname = "", ...props }) {
    const base =
        "inline-flex items-center justify-center rounded-dl px-6 py-2 font-medium transition-all duration-300";
    const variants = {
        primary: "bg-black text-white hover:bg-gray-800",
        outline: "border border-black text-black hover:bg-gray-100",
    };

    return (
        <button classname= {`${base} ${variants[variant]} ${classname}`} {...props}>
            {children}
        </button>
    );
}