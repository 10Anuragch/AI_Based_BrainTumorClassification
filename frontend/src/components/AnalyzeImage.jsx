
import React, { useState, useRef } from "react";

const AnalyzeImage = () => {

  const [mriImage, setMriImage] = useState(null);
  const [ctImage, setCtImage] = useState(null);

  const [mriFile, setMriFile] = useState(null);
  const [ctFile, setCtFile] = useState(null);

  const [preprocessedImage, setPreprocessedImage] = useState(null);
  const [result, setResult] = useState("Awaiting analysis...");
  const [loading, setLoading] = useState(false);

  const mriInputRef = useRef(null);
  const ctInputRef = useRef(null);

  // ================= IMAGE UPLOAD =================
  const handleImageUpload = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Only image files are allowed.");
      return;
    }

    const fileName = file.name.toLowerCase();

    if (type === "MRI" && !fileName.includes("mri")) {
      alert("Please upload an MRI image in the MRI field.");
      return;
    }

    if (type === "CT" && !fileName.includes("ct")) {
      alert("Please upload a CT image in the CT field.");
      return;
    }

    const imageURL = URL.createObjectURL(file);

    if (type === "MRI") {
      setMriFile(file);
      setMriImage(imageURL);
    } else {
      setCtFile(file);
      setCtImage(imageURL);
    }
  };

  const handleAnalyze = async () => {

    if (!mriFile || !ctFile) {
      alert("Please upload both MRI and CT images before analyzing.");
      return;
    }

    setLoading(true);
    setResult("Processing...");
    setPreprocessedImage(null);

    const formData = new FormData();
    formData.append("mri", mriFile);
    formData.append("ct", ctFile);

    try {
      const res = await fetch("http://127.0.0.1:5000/analyze", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (!res.ok) {
        setResult(data.error || "Invalid input. Please upload correct images.");
        setLoading(false);
        return;
      }

      if (data.error) {
        setResult(data.error);
      } else {
        setPreprocessedImage(data.preprocessed_image);
        setResult(`${data.prediction} (Confidence: ${data.confidence})`);
      }

    } catch (err) {
      setResult("Server error. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center mb-10 w-full">

      <h2 className="text-2xl font-bold mb-12 text-gray-900 text-center">
        Analyze Your Images
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl w-full px-6">

        {/* ORIGINAL IMAGES */}
        <div className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center w-full">

          <h3 className="text-lg font-semibold mb-4">Original Images</h3>

          {/* MRI */}
          <div className="border w-55 h-55 md:h-55 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
            {mriImage ? (
              <img src={mriImage} alt="MRI" className="object-cover w-full h-full"/>
            ) : (
              <span className="text-gray-400">MRI Image Not Selected</span>
            )}
          </div>

          <input
            type="file"
            accept="image/*"
            ref={mriInputRef}
            onChange={(e) => handleImageUpload(e, "MRI")}
            className="hidden"
          />

          <button
            onClick={() => mriInputRef.current.click()}
            className="mt-3 bg-indigo-600 text-white px-5 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
          >
            Choose MRI Image
          </button>

          {/* CT */}
          <div className="border w-55 h-55 md:h-55 mt-6 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
            {ctImage ? (
              <img src={ctImage} alt="CT" className="object-cover w-full h-full"/>
            ) : (
              <span className="text-gray-400">CT Image Not Selected</span>
            )}
          </div>

          <input
            type="file"
            accept="image/*"
            ref={ctInputRef}
            onChange={(e) => handleImageUpload(e, "CT")}
            className="hidden"
          />

          <button
            onClick={() => ctInputRef.current.click()}
            className="mt-3 bg-indigo-600 text-white px-5 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
          >
            Choose CT Image
          </button>

        </div>

        {/* PREPROCESSED IMAGE */}
        <div className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center w-full">

          <h3 className="text-lg font-semibold mb-4">Preprocessed Image</h3>

          <div className="border w-full h-[28rem] rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">

            {preprocessedImage ? (
              <img
                src={preprocessedImage}
                alt="Preprocessed"
                className="object-cover w-full h-full"
              />
            ) : (
              <span className="text-gray-400">Awaiting preprocessing...</span>
            )}

          </div>

          <p className="text-xs text-gray-500 mt-2">
            (MRI + CT fusion and enhancement)
          </p>

        </div>

        {/* OUTPUT */}
        <div className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center w-full">

          <h3 className="text-lg font-semibold mb-4">Output</h3>

          <div className="border w-full h-[28rem] rounded-lg bg-gray-50 flex items-center justify-center text-gray-700 text-lg font-medium text-center px-4">

            {loading ? "Analyzing..." : result}

          </div>

          <p className="text-xs text-gray-500 mt-2">
            After uploading the MRI and CT images, the deep learning model performs preprocessing, fuses multimodal data, and classifies whether a brain tumor is present or not.
          </p>

        </div>

      </div>

      {/* ANALYZE BUTTON */}
      <button
        onClick={handleAnalyze}
        disabled={loading}
        className={`mt-8 px-10 py-3 rounded-xl shadow-md font-semibold text-white transition ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-indigo-600 hover:bg-indigo-700"
        }`}
      >
        {loading ? "Processing..." : "ANALYZE IMAGES"}
      </button>

    </div>
  );
};

export default AnalyzeImage;