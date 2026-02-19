import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';

export default function Prescription() {
  const [files, setFiles] = useState<File[]>([]);
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    setFiles(prev => [...prev, ...selectedFiles]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="pt-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Prescription Submitted Successfully</h1>
              <p className="text-gray-600 mb-8">
                Your prescription has been received and is being reviewed by our licensed pharmacists. 
                You will receive a confirmation email within 2-4 hours.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="bg-[#769382] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#769382]/90 transition-colors"
              >
                Submit Another Prescription
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Upload Prescription</h1>
            <p className="text-gray-600">
              Upload your prescription for review by our licensed pharmacists. We'll verify and prepare your medications for pickup or delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* File Upload */}
                <div className="bg-white border-2 border-dashed border-[#C0C3B9] rounded-lg p-8">
                  <div className="text-center">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Prescription Files</h3>
                    <p className="text-gray-600 mb-4">
                      Drag and drop your prescription images or PDFs here, or click to browse
                    </p>
                    <input
                      type="file"
                      multiple
                      accept="image/*,.pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="inline-flex items-center px-4 py-2 bg-[#769382] text-white font-medium rounded-lg hover:bg-[#769382]/90 transition-colors cursor-pointer"
                    >
                      Choose Files
                    </label>
                  </div>
                </div>

                {/* Uploaded Files */}
                {files.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">Uploaded Files:</h4>
                    {files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <span className="text-sm text-gray-900">{file.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-red-500 hover:text-red-700 text-sm font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Additional Notes */}
                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special instructions or questions about your prescription..."
                    className="w-full border border-[#C0C3B9] rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#769382] focus:border-transparent"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={files.length === 0}
                  className="w-full bg-[#769382] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#769382]/90 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Submit Prescription
                </button>
              </form>
            </div>

            {/* Information Sidebar */}
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-3">How it Works</h3>
                <ol className="space-y-2 text-sm text-blue-800">
                  <li className="flex items-start">
                    <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium mr-2 mt-0.5">1</span>
                    Upload clear photos or scans of your prescription
                  </li>
                  <li className="flex items-start">
                    <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium mr-2 mt-0.5">2</span>
                    Our pharmacists review and verify your prescription
                  </li>
                  <li className="flex items-start">
                    <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium mr-2 mt-0.5">3</span>
                    Receive confirmation and choose pickup or delivery
                  </li>
                </ol>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-yellow-900 mb-2">Important Notes</h3>
                    <ul className="space-y-1 text-sm text-yellow-800">
                      <li>• Ensure prescription images are clear and readable</li>
                      <li>• Include all pages of multi-page prescriptions</li>
                      <li>• Prescription must be valid and not expired</li>
                      <li>• Review typically takes 2-4 hours during business hours</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="font-semibold text-green-900 mb-3">Accepted Formats</h3>
                <ul className="space-y-1 text-sm text-green-800">
                  <li>• JPEG, PNG, HEIC images</li>
                  <li>• PDF documents</li>
                  <li>• Maximum file size: 10MB</li>
                  <li>• Multiple files supported</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}