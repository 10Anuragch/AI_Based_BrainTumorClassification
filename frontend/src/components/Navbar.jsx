import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-indigo-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h2 className="text-4xl font-semibold">MultiModal Brain Tumor Classifier</h2>
        {/* <ul className="flex space-x-6">
          <li className="hover:text-indigo-200 cursor-pointer">Home</li>
          <li className="hover:text-indigo-200 cursor-pointer">How It Works</li>
          <li className="hover:text-indigo-200 cursor-pointer">Model Info</li>
        </ul> */}
      </div>
    </nav>
  );
};

export default Navbar;
