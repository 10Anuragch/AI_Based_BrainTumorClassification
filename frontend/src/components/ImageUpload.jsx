//iss file ko abhi demo ke liye bnaya h jb hm preprocessing and prediction kr lenge tb isme changes krenge aur ho ska to ise hta hi denge kyuki hm already AnalyzeImage.jsx me ye sb kr rhe h
import React, { useState } from "react";

const ImageUpload = () => {
  const [mri, setMri] = useState(null);
  const [ct, setCt] = useState(null);
  const [preprocessed, setPreprocessed] = useState(null);
  const [prediction, setPrediction] = useState("");

  const handleMRIUpload = (e) => setMri(URL.createObjectURL(e.target.files[0]));
  const handleCTUpload = (e) => setCt(URL.createObjectURL(e.target.files[0]));

  // Simulate preprocessing and prediction
  const handlePredict = () => {
    if (!mri || !ct) return alert("Please upload both MRI and CT images!");
    setPreprocessed(mri); // for now, show MRI as preprocessed placeholder
    setPrediction(Math.random() > 0.5 ? "Tumor Detected" : "No Tumor Found");
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-3xl text-center">
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">
        Upload MRI and CT Images
      </h2>

      <div className="flex flex-col md:flex-row justify-center gap-6 mb-6">
        <div>
          <label className="font-medium text-gray-600 block mb-2">MRI Image</label>
          <input type="file" accept="image/*" onChange={handleMRIUpload} />
          {mri && <img src={mri} alt="MRI" className="mt-3 w-40 h-40 object-cover rounded-xl mx-auto" />}
        </div>
        <div>
          <label className="font-medium text-gray-600 block mb-2">CT Image</label>
          <input type="file" accept="image/*" onChange={handleCTUpload} />
          {ct && <img src={ct} alt="CT" className="mt-3 w-40 h-40 object-cover rounded-xl mx-auto" />}
        </div>
      </div>

      <button
        onClick={handlePredict}
        className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
      >
        Classify Tumor
      </button>

      {preprocessed && (
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">Preprocessed Image</h3>
          <img src={preprocessed} alt="Preprocessed" className="mx-auto w-48 h-48 object-cover rounded-lg border" />
        </div>
      )}

      {prediction && (
        <p
          className={`mt-6 text-lg font-bold ${
            prediction === "Tumor Detected" ? "text-red-600" : "text-green-600"
          }`}
        >
          {prediction}
        </p>
      )}
    </div>
  );
};

export default ImageUpload;
