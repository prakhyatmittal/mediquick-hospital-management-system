import { useEffect, useState } from "react";

export default function Prescription() {
  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("prescriptions")) || [];
    setPrescriptions(stored);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-10 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Prescription Details
        </h2>

        {prescriptions.length === 0 ? (
          <p className="text-center text-gray-600">No prescriptions available.</p>
        ) : (
          prescriptions.map((prescription, index) => (
            <div
              key={index}
              className="bg-white border border-blue-200 shadow-md rounded-2xl p-6 mb-8"
            >
              <h3 className="text-xl font-semibold text-blue-800 mb-2">
                Dr. {prescription.doctorName} ({prescription.specialization})
              </h3>
              <p><strong className="text-blue-900">Date:</strong> {prescription.date}</p>
              <p><strong className="text-blue-900">Patient:</strong> {prescription.patientName}</p>
              <p>
                <strong className="text-blue-900">Age:</strong> {prescription.patientAge}, 
                <strong className="text-blue-900"> Gender:</strong> {prescription.gender}
              </p>
              <p><strong className="text-blue-900">Diagnosis:</strong> {prescription.diagnosis}</p>
              <p><strong className="text-blue-900">Symptoms:</strong> {prescription.symptoms}</p>

              <h4 className="text-lg font-semibold text-blue-700 mt-4 mb-2">Medicines:</h4>
              <ul className="list-disc list-inside space-y-1">
                {prescription.medicines.map((med, i) => (
                  <li key={i}>
                    <strong>{med.name}</strong> – {med.dosage}, {med.frequency} for {med.duration} <br />
                    <em className="text-sm text-gray-600">Instructions:</em> {med.instructions}
                  </li>
                ))}
              </ul>

              {prescription.notes && (
                <>
                  <h4 className="text-lg font-semibold text-blue-700 mt-4 mb-1">Notes:</h4>
                  <p className="text-gray-700">{prescription.notes}</p>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
