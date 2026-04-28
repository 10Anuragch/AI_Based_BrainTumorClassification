import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full bg-indigo-600 text-white shadow-lg">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0">
          <h2 className="font-semibold text-center sm:text-left text-[clamp(1.5rem,2.5vw,2.5rem)] leading-tight">
            MultiModal Brain Tumor Classifier
          </h2>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
