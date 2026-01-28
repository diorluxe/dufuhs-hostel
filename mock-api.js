// Local Storage Mock API for Dufuhs Hostel Application
// This provides full functionality without requiring a backend server

class MockHostelAPI {
  constructor() {
    this.students = JSON.parse(localStorage.getItem('hostel_students') || '[]');
    this.applications = JSON.parse(localStorage.getItem('hostel_applications') || '[]');
  }

  saveData() {
    localStorage.setItem('hostel_students', JSON.stringify(this.students));
    localStorage.setItem('hostel_applications', JSON.stringify(this.applications));
  }

  registerStudent(studentData) {
    // Check if student already exists
    const existing = this.students.find(s =>
      s.registrationNumber === studentData.registrationNumber ||
      s.email === studentData.email
    );

    if (existing) {
      throw new Error('Student already registered with this registration number or email');
    }

    const student = {
      id: Date.now().toString(),
      ...studentData,
      status: 'active',
      createdAt: new Date().toISOString(),
      token: 'mock-jwt-token-' + Date.now()
    };

    this.students.push(student);
    this.saveData();
    return student;
  }

  submitApplication(studentId, applicationData) {
    const application = {
      id: 'APP-' + Date.now(),
      studentId,
      ...applicationData,
      status: 'pending',
      submittedAt: new Date().toISOString()
    };

    this.applications.push(application);
    this.saveData();
    return application;
  }

  getStudentByRegNumber(regNumber) {
    return this.students.find(s => s.registrationNumber === regNumber);
  }

  getApplications() {
    return this.applications;
  }

  getApplicationsByStudent(studentId) {
    return this.applications.filter(app => app.studentId === studentId);
  }
}

// Initialize the API
const mockAPI = new MockHostelAPI();

// Function to handle application submission
async function submitApplication(formData) {
  try {
    // Register student first
    const studentData = {
      registrationNumber: formData.get('regNumber'),
      name: formData.get('fullName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      department: formData.get('department'),
      year: parseInt(formData.get('year'))
    };

    const student = mockAPI.registerStudent(studentData);

    // Submit application
    const applicationData = {
      hostelType: formData.get('hostelType'),
      roomType: formData.get('roomType'),
      specialRequests: formData.get('specialRequests'),
      emergencyContact: {
        name: formData.get('emergencyName'),
        phone: formData.get('emergencyPhone'),
        relation: formData.get('emergencyRelation')
      }
    };

    const application = mockAPI.submitApplication(student.id, applicationData);

    return {
      success: true,
      student,
      application,
      message: 'Application submitted successfully using local storage'
    };

  } catch (error) {
    throw new Error(error.message);
  }
}

// Function to view stored data
function viewStoredData() {
  const students = JSON.parse(localStorage.getItem('hostel_students') || '[]');
  const applications = JSON.parse(localStorage.getItem('hostel_applications') || '[]');

  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.8); z-index: 10000; display: flex;
    align-items: center; justify-content: center;
  `;

  modal.innerHTML = `
    <div style="background: white; padding: 20px; border-radius: 8px; max-width: 600px; max-height: 80vh; overflow-y: auto;">
      <h3>Stored Data (Local Storage)</h3>
      <h4>Students (${students.length})</h4>
      <pre style="background: #f5f5f5; padding: 10px; border-radius: 4px; font-size: 12px; max-height: 200px; overflow-y: auto;">${JSON.stringify(students, null, 2)}</pre>
      <h4>Applications (${applications.length})</h4>
      <pre style="background: #f5f5f5; padding: 10px; border-radius: 4px; font-size: 12px; max-height: 200px; overflow-y: auto;">${JSON.stringify(applications, null, 2)}</pre>
      <button onclick="this.parentElement.parentElement.remove()" style="margin-top: 10px; padding: 8px 16px; background: #0073e6; color: white; border: none; border-radius: 4px; cursor: pointer;">Close</button>
    </div>
  `;

  document.body.appendChild(modal);
}

// Make functions globally available
window.MockHostelAPI = MockHostelAPI;
window.submitApplication = submitApplication;
window.viewStoredData = viewStoredData;