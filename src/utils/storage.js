// Seed data
const seedData = {
  residents: [
    { id: 1, name: 'Juan Dela Cruz', age: 35, gender: 'Male', purok: 'Purok 1', contact: '0912-345-6789', regDate: '2023-01-15', status: 'Active', indigent: false },
    { id: 2, name: 'Maria Santos', age: 28, gender: 'Female', purok: 'Purok 2', contact: '0923-456-7890', regDate: '2023-02-20', status: 'Active', indigent: true },
    { id: 3, name: 'Jose Rizal', age: 42, gender: 'Male', purok: 'Purok 3', contact: '0934-567-8901', regDate: '2023-03-10', status: 'Active', indigent: false },
  ],
  documents: [
    { id: 1, type: 'Barangay Clearance', requestor: 'Juan Dela Cruz', date: '2025-02-10', status: 'pending', purpose: 'Employment' },
    { id: 2, type: 'Business Permit', requestor: 'Carlos Mendoza', date: '2025-02-05', status: 'approved', purpose: 'Business Registration' },
    { id: 3, type: 'Certificate of Indigency', requestor: 'Maria Santos', date: '2025-02-08', status: 'pending', purpose: 'Medical' },
    { id: 4, type: 'Barangay Clearance', requestor: 'Jose Rizal', date: '2025-02-12', status: 'pending', purpose: 'School Enrolment' },
  ],
  blotter: [
    { id: 'BLT-001', type: 'Noise Complaint', date: '2025-02-09', location: 'Purok 2', priority: 'Medium', status: 'investigating' },
    { id: 'BLT-002', type: 'Property Dispute', date: '2025-02-01', location: 'Purok 4', priority: 'High', status: 'new' },
  ],
  programs: [
    { id: 1, name: 'Health & Wellness Program', description: 'Free BP Monitoring, Vitamin Distribution, Health Seminars', benefits: ['Free BP Monitoring', 'Vitamin Distribution', 'Health Seminars'] },
    { id: 2, name: 'Educational Assistance', description: 'Scholarships, School Supplies, Tutorials', benefits: ['Scholarships', 'School Supplies', 'Tutorials'] },
    { id: 3, name: 'Senior Citizens Program', description: 'Monthly Allowance, Free Medical, Social Activities', benefits: ['Monthly Allowance', 'Free Medical', 'Social Activities'] },
  ],
  projects: [
    { id: 1, name: 'Road Concreting Project', budget: '₱2.5M', progress: 75, status: 'ongoing', timeline: '2025-2026' },
    { id: 2, name: 'Drainage System', budget: '₱1.2M', progress: 100, status: 'completed', timeline: '2024-2025' },
    { id: 3, name: 'Barangay Hall Renovation', budget: '₱3.0M', progress: 30, status: 'ongoing', timeline: '2025-2026' },
  ],
  news: [
    { id: 1, title: 'Community Clean-Up Drive', date: '2025-02-10', author: 'Barangay Captain', category: 'Announcement', content: 'Join our monthly clean-up drive this Saturday! Meeting at Barangay Hall at 6 AM.' },
    { id: 2, title: 'Free Medical Mission', date: '2025-02-08', author: 'Health Center', category: 'Event', content: 'Free check-up and medicines on February 20, 2025 at Barangay Health Center.' },
    { id: 3, title: 'Water Interruption Advisory', date: '2025-02-07', author: 'Barangay Secretary', category: 'Advisory', content: 'Scheduled water interruption on Feb 14 from 8 AM to 5 PM for maintenance.' },
  ],
  businesses: [
    { id: 1, name: 'Sari-Sari Store', owner: 'Juan Dela Cruz', location: 'Purok 1', permit: 'Active', expiry: '2025-12-31' },
    { id: 2, name: 'Carinderia', owner: 'Maria Santos', location: 'Purok 2', permit: 'Active', expiry: '2025-08-15' },
  ],
};

export const getStorageData = () => {
  const stored = localStorage.getItem('barangayData');
  return stored ? JSON.parse(stored) : seedData;
};

export const saveStorageData = (data) => {
  localStorage.setItem('barangayData', JSON.stringify(data));
};

export const initializeStorage = () => {
  if (!localStorage.getItem('barangayData')) {
    localStorage.setItem('barangayData', JSON.stringify(seedData));
  }
};

// CRUD Operations
export const addResident = (resident) => {
  const data = getStorageData();
  resident.id = Math.max(...data.residents.map(r => r.id), 0) + 1;
  data.residents.push(resident);
  saveStorageData(data);
  return resident;
};

export const updateResident = (id, updates) => {
  const data = getStorageData();
  const idx = data.residents.findIndex(r => r.id === id);
  if (idx !== -1) {
    data.residents[idx] = { ...data.residents[idx], ...updates };
    saveStorageData(data);
  }
};

export const deleteResident = (id) => {
  const data = getStorageData();
  data.residents = data.residents.filter(r => r.id !== id);
  saveStorageData(data);
};

export const addDocument = (doc) => {
  const data = getStorageData();
  doc.id = Math.max(...data.documents.map(d => d.id), 0) + 1;
  data.documents.push(doc);
  saveStorageData(data);
  return doc;
};

export const updateDocument = (id, updates) => {
  const data = getStorageData();
  const idx = data.documents.findIndex(d => d.id === id);
  if (idx !== -1) {
    data.documents[idx] = { ...data.documents[idx], ...updates };
    saveStorageData(data);
  }
};

export const deleteDocument = (id) => {
  const data = getStorageData();
  data.documents = data.documents.filter(d => d.id !== id);
  saveStorageData(data);
};

export const addBlotter = (item) => {
  const data = getStorageData();
  const num = data.blotter.length + 1;
  item.id = `BLT-${String(num).padStart(3, '0')}`;
  data.blotter.push(item);
  saveStorageData(data);
  return item;
};

export const updateBlotter = (id, updates) => {
  const data = getStorageData();
  const idx = data.blotter.findIndex(b => b.id === id);
  if (idx !== -1) {
    data.blotter[idx] = { ...data.blotter[idx], ...updates };
    saveStorageData(data);
  }
};

export const deleteBlotter = (id) => {
  const data = getStorageData();
  data.blotter = data.blotter.filter(b => b.id !== id);
  saveStorageData(data);
};

export const addProgram = (prog) => {
  const data = getStorageData();
  prog.id = Math.max(...data.programs.map(p => p.id), 0) + 1;
  data.programs.push(prog);
  saveStorageData(data);
  return prog;
};

export const updateProgram = (id, updates) => {
  const data = getStorageData();
  const idx = data.programs.findIndex(p => p.id === id);
  if (idx !== -1) {
    data.programs[idx] = { ...data.programs[idx], ...updates };
    saveStorageData(data);
  }
};

export const deleteProgram = (id) => {
  const data = getStorageData();
  data.programs = data.programs.filter(p => p.id !== id);
  saveStorageData(data);
};

export const addNews = (item) => {
  const data = getStorageData();
  item.id = Math.max(...data.news.map(n => n.id), 0) + 1;
  data.news.push(item);
  saveStorageData(data);
  return item;
};

export const updateNews = (id, updates) => {
  const data = getStorageData();
  const idx = data.news.findIndex(n => n.id === id);
  if (idx !== -1) {
    data.news[idx] = { ...data.news[idx], ...updates };
    saveStorageData(data);
  }
};

export const deleteNews = (id) => {
  const data = getStorageData();
  data.news = data.news.filter(n => n.id !== id);
  saveStorageData(data);
};

export const addBusiness = (bus) => {
  const data = getStorageData();
  bus.id = Math.max(...data.businesses.map(b => b.id), 0) + 1;
  data.businesses.push(bus);
  saveStorageData(data);
  return bus;
};

export const updateBusiness = (id, updates) => {
  const data = getStorageData();
  const idx = data.businesses.findIndex(b => b.id === id);
  if (idx !== -1) {
    data.businesses[idx] = { ...data.businesses[idx], ...updates };
    saveStorageData(data);
  }
};

export const deleteBusiness = (id) => {
  const data = getStorageData();
  data.businesses = data.businesses.filter(b => b.id !== id);
  saveStorageData(data);
};

export const addProject = (proj) => {
  const data = getStorageData();
  proj.id = Math.max(...data.projects.map(p => p.id), 0) + 1;
  data.projects.push(proj);
  saveStorageData(data);
  return proj;
};

export const updateProject = (id, updates) => {
  const data = getStorageData();
  const idx = data.projects.findIndex(p => p.id === id);
  if (idx !== -1) {
    data.projects[idx] = { ...data.projects[idx], ...updates };
    saveStorageData(data);
  }
};

export const deleteProject = (id) => {
  const data = getStorageData();
  data.projects = data.projects.filter(p => p.id !== id);
  saveStorageData(data);
};
