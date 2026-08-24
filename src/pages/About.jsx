function About() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-xl max-w-3xl w-full text-center border border-blue-200">
        <h1 className="text-4xl font-bold text-blue-800 mb-6">
          Welcome to MediQuick Hospital Appointment Portal
        </h1>

        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
          MediQuick Hospital’s online portal is built to simplify patient interactions with our medical services.
          Patients can securely schedule appointments, manage visits, and get connected with certified medical
          professionals — all from the comfort of home.
        </p>

        <div className="text-left space-y-4 text-blue-800">
          <h2 className="text-2xl font-semibold">Key Features:</h2>
          <ul className="list-disc list-inside ml-4 text-base">
            <li>Easy appointment booking with licensed doctors</li>
            <li>Secure local storage of appointment and user data</li>
            <li>Date & time selection with instant booking confirmation</li>
            <li>Built using React for a fast, smooth experience</li>
          </ul>
        </div>

        <p className="mt-10 text-sm text-gray-500 italic">
          Empowering healthcare through digital convenience — only at MediQuick.
        </p>
      </div>
    </div>
  );
}

export default About;
