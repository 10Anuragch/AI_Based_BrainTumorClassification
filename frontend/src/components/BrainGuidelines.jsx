import { CheckCircle, XCircle, Camera, Lightbulb } from "lucide-react";

export default function BrainGuidelines() {
  return (
    <div className="w-full min-h-screen bg-gray-50 py-50 px-4 sm:px-6 lg:px-8">

      {/* Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-semibold flex items-center justify-center gap-2 mb-2">
          🧠 MRI/CT Scan Guidelines for Best Results
        </h2>
        <div className="w-32 h-1 bg-blue-500 rounded-full mx-auto"></div>
      </div>

      {/* TRUE FULL-WIDTH GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full px-0">

        {/* Good Scans */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-blue-200">
          <h3 className="text-xl font-semibold flex items-center gap-2 text-green-600 mb-3">
            <CheckCircle /> Good Scans
          </h3>
          <ul className="text-gray-700 space-y-2">
            <li><b>High resolution:</b> Use High Quality PNG/JPG.</li>
            <li><b>Clear tissue contrast</b> for tumor visibility.</li>
            <li><b>Centered brain</b> in the frame.</li>
            <li><b>No cropping:</b> upload full slices.</li>
            <li><b>No markings</b> or annotations.</li>
          </ul>
        </div>

        {/* Avoid */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-pink-200">
          <h3 className="text-xl font-semibold flex items-center gap-2 text-red-600 mb-3">
            <XCircle /> Avoid
          </h3>
          <ul className="text-gray-700 space-y-2">
            <li><b>Blurry or pixelated</b> scans.</li>
            <li><b>Over/under-exposed</b> contrast.</li>
            <li><b>Cropped tumor region</b>.</li>
            <li><b>Screenshots</b> of monitors.</li>
            <li><b>Multiple slices</b> in one image.</li>
            <li><b>Noise/artifacts</b> from compression.</li>
          </ul>
        </div>

        {/* Scanner Settings */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-yellow-200">
          <h3 className="text-xl font-semibold flex items-center gap-2 text-yellow-600 mb-3">
            <Camera /> Scanner Settings
          </h3>
          <ul className="text-gray-700 space-y-2">
            <li><b>Format:</b> DICOM preferred.</li>
            <li><b>Slices:</b> Axial recommended.</li>
            <li><b>Contrast:</b> Mention if enhanced.</li>
            <li><b>No HDR/filters:</b> Use raw scans.</li>
          </ul>
        </div>

        {/* Pro Tips */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-purple-200">
          <h3 className="text-xl font-semibold flex items-center gap-2 text-purple-600 mb-3">
            <Lightbulb /> Pro Tips
          </h3>
          <ul className="text-gray-700 space-y-2">
            <li>Prefer mid-brain slices.</li>
            <li>Upload multiple slices separately.</li>
            <li>Keep orientation consistent.</li>
            <li>Clean scanner screen if photographing.</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
