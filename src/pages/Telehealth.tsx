import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Calendar, Clock, Video, User, CheckCircle } from 'lucide-react';

export default function Telehealth() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  const doctors = [
    { id: '1', name: 'Dr. Sarah Johnson', specialty: 'General Practice', rating: 4.9 },
    { id: '2', name: 'Dr. Michael Chen', specialty: 'Pharmacy Consultation', rating: 4.8 },
    { id: '3', name: 'Dr. Aisha Okafor', specialty: 'Internal Medicine', rating: 4.9 }
  ];

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
  ];

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setIsBooked(true);
  };

  if (isBooked) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="pt-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Consultation Booked Successfully</h1>
              <p className="text-gray-600 mb-8">
                Your telehealth consultation has been scheduled. You will receive a confirmation email with the video call link.
              </p>
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Appointment Details</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><strong>Doctor:</strong> {doctors.find(d => d.id === selectedDoctor)?.name}</p>
                  <p><strong>Date:</strong> {selectedDate}</p>
                  <p><strong>Time:</strong> {selectedTime}</p>
                  <p><strong>Type:</strong> Video Consultation</p>
                </div>
              </div>
              <button
                onClick={() => setIsBooked(false)}
                className="bg-[#769382] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#769382]/90 transition-colors"
              >
                Book Another Consultation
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
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Book Telehealth Consultation</h1>
            <p className="text-gray-600">
              Connect with licensed healthcare professionals from the comfort of your home. Get expert medical advice and prescription reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Doctor Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Healthcare Professional
                  </label>
                  <div className="space-y-3">
                    {doctors.map((doctor) => (
                      <label key={doctor.id} className="flex items-center p-4 border border-[#C0C3B9] rounded-lg hover:border-[#769382] cursor-pointer">
                        <input
                          type="radio"
                          name="doctor"
                          value={doctor.id}
                          checked={selectedDoctor === doctor.id}
                          onChange={(e) => setSelectedDoctor(e.target.value)}
                          className="text-[#769382] focus:ring-[#769382] mr-4"
                        />
                        <User className="h-10 w-10 text-gray-400 mr-4" />
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{doctor.name}</h3>
                          <p className="text-sm text-gray-600">{doctor.specialty}</p>
                          <p className="text-sm text-yellow-600">★ {doctor.rating}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Date Selection */}
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                    Select Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full border border-[#C0C3B9] rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#769382] focus:border-transparent"
                    required
                  />
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Time
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 text-sm font-medium rounded-lg border transition-colors ${
                          selectedTime === time
                            ? 'bg-[#769382] text-white border-[#769382]'
                            : 'bg-white text-gray-700 border-[#C0C3B9] hover:border-[#769382]'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Symptoms/Reason */}
                <div>
                  <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Consultation
                  </label>
                  <textarea
                    id="symptoms"
                    rows={4}
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Please describe your symptoms or reason for consultation..."
                    className="w-full border border-[#C0C3B9] rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#769382] focus:border-transparent"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!selectedDoctor || !selectedDate || !selectedTime || !symptoms}
                  className="w-full bg-[#769382] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#769382]/90 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Book Consultation - ₦5,000
                </button>
              </form>
            </div>

            {/* Information Sidebar */}
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                  <Video className="h-5 w-5 mr-2" />
                  What to Expect
                </h3>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li>• 30-minute video consultation</li>
                  <li>• Secure, HIPAA-compliant platform</li>
                  <li>• Prescription review and recommendations</li>
                  <li>• Follow-up care instructions</li>
                  <li>• Digital prescription if needed</li>
                </ul>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="font-semibold text-green-900 mb-3 flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Available Hours
                </h3>
                <div className="space-y-2 text-sm text-green-800">
                  <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
                  <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM</p>
                  <p><strong>Sunday:</strong> Emergency only</p>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h3 className="font-semibold text-yellow-900 mb-3">Preparation Tips</h3>
                <ul className="space-y-1 text-sm text-yellow-800">
                  <li>• Have your medical history ready</li>
                  <li>• List current medications</li>
                  <li>• Ensure stable internet connection</li>
                  <li>• Find a quiet, private space</li>
                  <li>• Have your ID and insurance ready</li>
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