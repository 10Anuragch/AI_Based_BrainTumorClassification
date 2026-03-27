import React, { useState } from "react";
import Navbar from "./components/Navbar";
import AnalyzeImage from "./components/AnalyzeImage";
import Footer from "./components/Footer";

function App() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center py-10 px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
          Multimodal Brain Tumor Classification
        </h1>

        {uploadedImage && (
          <AnalyzeImage
            image={uploadedImage}
            onResult={setAnalysisResult}
          />
        )}
      </main>

      <AnalyzeImage />

      <Footer />
    </div>
  );
}

export default App;
