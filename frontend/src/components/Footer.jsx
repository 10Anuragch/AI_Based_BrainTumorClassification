import React, { useState } from "react";
import BrainGuidelines from "./BrainGuidelines";

const Footer = () => {
  const [section, setSection] = useState("guidelines");

  const renderContent = () => {
    switch (section) {
      case "guidelines":
        return (
          <div className="w-full">
            <BrainGuidelines />
          </div>
        );

      case "how":
        return (
          <div className="w-full min-h-screen bg-gray-50 py-50 px-50 ">
             <img src="../../public/preprocessing.png"></img>
            
            </div>
        );

      case "model":
        return (
        
          <ul className="text-sm text-gray-600 max-w-xl mx-auto list-disc text-left space-y-1">
  <li>Multimodal CNN with attention mechanism (SE Blocks) for improved tumor detection</li>
  <li>Uses both MRI (soft tissue) and CT (structural) images</li>
  <li>Images are resized to 224×224 and normalized (0–1)</li>
  <li>Pixel-level fusion applied: 0.7 × MRI + 0.3 × CT</li>
  <li>CNN extracts important features and focuses on tumor regions</li>
  <li>Performs binary classification: Tumor / Healthy</li>
  <li>Generates a confidence score based on prediction probability</li>
  <li>Integrated system: React (frontend) + Flask (backend) + TensorFlow (model)</li>
</ul>
         
        );

      default:
        return null;
    }
  };

  return (
    <footer className="bg-gray-100 mt-16 py-8 w-full">
      <div className="text-center">

        {/* Buttons */}
        <div className="flex justify-center space-x-6 mb-4">
          <button onClick={() => setSection("guidelines")} className="hover:text-blue-600">
            Photo Guidelines
          </button>
          <button onClick={() => setSection("how")} className="hover:text-blue-600">
            How It Works
          </button>
          <button onClick={() => setSection("model")} className="hover:text-blue-600">
            Model Info
          </button>
        </div>

        {/* Dynamic Section (full width allowed) */}
        <div className="w-full">
          {renderContent()}
        </div>

        {/* Footer Text */}
        <p className="text-xs mt-6 text-black-500">
          © {new Date().getFullYear()} MultiModal Brain Tumor Classifier — All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
