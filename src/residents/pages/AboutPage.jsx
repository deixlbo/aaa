const AboutPage = () => {
  const officials = [
    { id: 1, name: 'Barangay Captain', position: 'Chief Executive', contact: '(555) 123-4567' },
    { id: 2, name: 'Barangay Secretary', position: 'Administrative Head', contact: '(555) 234-5678' },
    { id: 3, name: 'Barangay Treasurer', position: 'Financial Officer', contact: '(555) 345-6789' },
    { id: 4, name: 'Health Officer', position: 'Health Services', contact: '(555) 456-7890' },
  ];

  return (
    <div className="p-4 md:p-8 font-poppins">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">About Barangay Santiago</h1>
        
        <div className="bg-white rounded-xl shadow p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome</h2>
          <p className="text-gray-600 mb-4">Barangay Santiago is a vibrant barangay of San Antonio, Zambales, dedicated to serving and uplifting its community members through quality services and programs.</p>
          <p className="text-gray-600">Our mission is to provide excellent public services, promote sustainable development, and foster a sense of community among all residents.</p>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">Barangay Officials</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {officials.map(official => (
            <div key={official.id} className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-bold text-gray-900">{official.position}</h3>
              <p className="text-gray-600 mt-1">{official.name}</p>
              <p className="text-sm text-gray-500 mt-3">{official.contact}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
