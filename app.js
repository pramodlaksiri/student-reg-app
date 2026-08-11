/**
 * SRR - Student Registration System
 * Pure Vanilla JavaScript Application Logic
 */

// Initial Sample Data (Pre-loaded for immediate rich preview)
const INITIAL_STUDENTS = [
  {
    dbId: 'stu_001',
    id: 'STU-2025-001',
    name: 'Kasun Perera',
    email: 'kasun.perera@example.com',
    phone: '+94 77 123 4567',
    course: 'Computer Science',
    gender: 'Male',
    regDate: '2025-01-15',
    status: 'Active'
  },
  {
    dbId: 'stu_002',
    id: 'STU-2025-002',
    name: 'Nipuni Fernando',
    email: 'nipuni.f@example.com',
    phone: '+94 71 987 6543',
    course: 'Software Engineering',
    gender: 'Female',
    regDate: '2025-01-18',
    status: 'Active'
  },
  {
    dbId: 'stu_003',
    id: 'STU-2025-003',
    name: 'Dilshan Silva',
    email: 'dilshan.silva@example.com',
    phone: '+94 75 456 7890',
    course: 'Data Science',
    gender: 'Male',
    regDate: '2025-01-22',
    status: 'Pending'
  },
  {
    dbId: 'stu_004',
    id: 'STU-2025-004',
    name: 'Ama De Silva',
    email: 'ama.desilva@example.com',
    phone: '+94 70 112 2334',
    course: 'Information Technology',
    gender: 'Female',
    regDate: '2025-02-01',
    status: 'Active'
  },
  {
    dbId: 'stu_005',
    id: 'STU-2025-005',
    name: 'Pathum Jayasinghe',
    email: 'pathum.j@example.com',
    phone: '+94 76 889 9001',
    course: 'Cyber Security',
    gender: 'Male',
    regDate: '2024-11-10',
    status: 'Graduated'
  }
];

const STORAGE_KEY = 'srr_students_v1';

// Application State
let students = [];

// DOM Element References
const studentTableBody = document.getElementById('studentTableBody');
const emptyState = document.getElementById('emptyState');
const recordCountText = document.getElementById('recordCountText');

// Filters & Controls
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const courseFilter = document.getElementById('courseFilter');
const statusFilter = document.getElementById('statusFilter');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

// Dashboard Stat Counters
const statTotalStudents = document.getElementById('statTotalStudents');
const statActiveStudents = document.getElementById('statActiveStudents');
const statTotalCourses = document.getElementById('statTotalCourses');
const statLatestReg = document.getElementById('statLatestReg');

// Add/Edit Modal Elements
const studentModal = document.getElementById('studentModal');
const studentForm = document.getElementById('studentForm');
const modalTitle = document.getElementById('modalTitle');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelModalBtn = document.getElementById('cancelModalBtn');
const openAddModalBtn = document.getElementById('openAddModalBtn');
const emptyAddBtn = document.getElementById('emptyAddBtn');

// View Modal Elements
const viewModal = document.getElementById('viewModal');
const viewModalBody = document.getElementById('viewModalBody');
const closeViewModalBtn = document.getElementById('closeViewModalBtn');
const closeViewModalFooterBtn = document.getElementById('closeViewModalFooterBtn');

// Export CSV & Toast
const exportCsvBtn = document.getElementById('exportCsvBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Form Input Elements
const studentDbIdInput = document.getElementById('studentDbId');
const studentIdInput = document.getElementById('studentId');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const courseInput = document.getElementById('course');
const genderInput = document.getElementById('gender');
const regDateInput = document.getElementById('regDate');
const statusInput = document.getElementById('status');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  loadStudents();
  setupEventListeners();
  renderApp();
});

// Load data from LocalStorage or initialize with defaults
function loadStudents() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    try {
      students = JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse local storage data', e);
      students = [...INITIAL_STUDENTS];
    }
  } else {
    students = [...INITIAL_STUDENTS];
    saveStudents();
  }
}

// Save state to LocalStorage
function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// Setup Event Listeners
function setupEventListeners() {
  // Search & Filter Listeners
  searchInput.addEventListener('input', () => {
    toggleClearSearchBtn();
    renderApp();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    toggleClearSearchBtn();
    renderApp();
  });

  courseFilter.addEventListener('change', renderApp);
  statusFilter.addEventListener('change', renderApp);

  resetFiltersBtn.addEventListener('click', () => {
    searchInput.value = '';
    courseFilter.value = 'ALL';
    statusFilter.value = 'ALL';
    toggleClearSearchBtn();
    renderApp();
  });

  // Modal Open/Close Listeners
  openAddModalBtn.addEventListener('click', () => openAddEditModal());
  emptyAddBtn.addEventListener('click', () => openAddEditModal());
  closeModalBtn.addEventListener('click', closeAddEditModal);
  cancelModalBtn.addEventListener('click', closeAddEditModal);

  closeViewModalBtn.addEventListener('click', closeProfileModal);
  closeViewModalFooterBtn.addEventListener('click', closeProfileModal);

  // Close modals when clicking backdrop
  studentModal.addEventListener('click', (e) => {
    if (e.target === studentModal) closeAddEditModal();
  });

  viewModal.addEventListener('click', (e) => {
    if (e.target === viewModal) closeProfileModal();
  });

  // Form Submit Handler
  studentForm.addEventListener('submit', handleFormSubmit);

  // Export CSV
  exportCsvBtn.addEventListener('click', exportToCSV);
}

function toggleClearSearchBtn() {
  clearSearchBtn.style.display = searchInput.value.trim() !== '' ? 'block' : 'none';
}

// Filter students based on search and dropdown selections
function getFilteredStudents() {
  const query = searchInput.value.toLowerCase().trim();
  const selectedCourse = courseFilter.value;
  const selectedStatus = statusFilter.value;

  return students.filter(student => {
    const matchesSearch =
      student.name.toLowerCase().includes(query) ||
      student.id.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query);

    const matchesCourse = selectedCourse === 'ALL' || student.course === selectedCourse;
    const matchesStatus = selectedStatus === 'ALL' || student.status === selectedStatus;

    return matchesSearch && matchesCourse && matchesStatus;
  });
}

// Main Render Function
function renderApp() {
  const filtered = getFilteredStudents();

  // Render Stats
  updateDashboardStats();

  // Update Record Count
  recordCountText.textContent = `Showing ${filtered.length} of ${students.length} students`;

  // Render Table or Empty State
  if (filtered.length === 0) {
    studentTableBody.innerHTML = '';
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
    renderTableRows(filtered);
  }
}

// Render Student Rows in Table
function renderTableRows(studentList) {
  studentTableBody.innerHTML = studentList.map(student => {
    const badgeClass = getBadgeClass(student.status);
    return `
      <tr>
        <td>
          <span class="stu-id-badge">${escapeHtml(student.id)}</span>
        </td>
        <td>
          <div class="stu-name-col">
            <span class="stu-name">${escapeHtml(student.name)}</span>
            <span class="stu-gender">${escapeHtml(student.gender)}</span>
          </div>
        </td>
        <td>
          <strong>${escapeHtml(student.course)}</strong>
        </td>
        <td>
          <div class="stu-contact-col">
            <span class="stu-email"><i class="fa-regular fa-envelope"></i> ${escapeHtml(student.email)}</span>
            <span class="stu-phone"><i class="fa-solid fa-phone"></i> ${escapeHtml(student.phone)}</span>
          </div>
        </td>
        <td>${formatDate(student.regDate)}</td>
        <td>
          <span class="badge ${badgeClass}">
            <i class="fa-solid fa-circle" style="font-size: 8px;"></i> ${escapeHtml(student.status)}
          </span>
        </td>
        <td>
          <div class="actions-cell">
            <button class="btn-action" title="View Profile" onclick="viewStudentProfile('${student.dbId}')">
              <i class="fa-solid fa-eye"></i>
            </button>
            <button class="btn-action btn-action-edit" title="Edit Student" onclick="openAddEditModal('${student.dbId}')">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button class="btn-action btn-action-delete" title="Delete Student" onclick="deleteStudent('${student.dbId}')">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// Helper to determine status badge CSS class
function getBadgeClass(status) {
  switch (status) {
    case 'Active': return 'badge-active';
    case 'Pending': return 'badge-pending';
    case 'Graduated': return 'badge-graduated';
    default: return 'badge-active';
  }
}

// Update Dashboard Counters
function updateDashboardStats() {
  statTotalStudents.textContent = students.length;
  
  const activeCount = students.filter(s => s.status === 'Active').length;
  statActiveStudents.textContent = activeCount;

  const uniqueCourses = new Set(students.map(s => s.course));
  statTotalCourses.textContent = uniqueCourses.size;

  if (students.length > 0) {
    const sorted = [...students].sort((a, b) => new Date(b.regDate) - new Date(a.regDate));
    statLatestReg.textContent = formatDate(sorted[0].regDate);
  } else {
    statLatestReg.textContent = '--';
  }
}

// Open Add or Edit Modal
function openAddEditModal(dbId = null) {
  studentForm.reset();

  if (dbId) {
    const existing = students.find(s => s.dbId === dbId);
    if (!existing) return;

    modalTitle.innerHTML = '<i class="fa-solid fa-user-pen"></i> Edit Student Record';
    studentDbIdInput.value = existing.dbId;
    studentIdInput.value = existing.id;
    fullNameInput.value = existing.name;
    emailInput.value = existing.email;
    phoneInput.value = existing.phone;
    courseInput.value = existing.course;
    genderInput.value = existing.gender;
    regDateInput.value = existing.regDate;
    statusInput.value = existing.status;
  } else {
    modalTitle.innerHTML = '<i class="fa-solid fa-user-plus"></i> Register New Student';
    studentDbIdInput.value = '';
    // Auto generate Student ID format STU-2025-XXX
    const nextNum = (students.length + 1).toString().padStart(3, '0');
    studentIdInput.value = `STU-2025-${nextNum}`;
    regDateInput.value = new Date().toISOString().split('T')[0];
  }

  studentModal.classList.remove('hidden');
}

function closeAddEditModal() {
  studentModal.classList.add('hidden');
}

// Form Submit Handler
function handleFormSubmit(e) {
  e.preventDefault();

  const dbId = studentDbIdInput.value.trim();
  const id = studentIdInput.value.trim();
  const name = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();
  const course = courseInput.value;
  const gender = genderInput.value;
  const regDate = regDateInput.value;
  const status = statusInput.value;

  if (!id || !name || !email || !phone || !course || !regDate) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  if (dbId) {
    // Update Existing Student
    const index = students.findIndex(s => s.dbId === dbId);
    if (index !== -1) {
      students[index] = { dbId, id, name, email, phone, course, gender, regDate, status };
      showToast('Student record updated successfully!');
    }
  } else {
    // Check ID Uniqueness
    if (students.some(s => s.id === id)) {
      showToast(`Student ID "${id}" already exists.`, 'error');
      return;
    }

    // Add New Student
    const newDbId = 'stu_' + Date.now();
    students.unshift({
      dbId: newDbId,
      id,
      name,
      email,
      phone,
      course,
      gender,
      regDate,
      status
    });
    showToast('New student registered successfully!');
  }

  saveStudents();
  closeAddEditModal();
  renderApp();
}

// View Profile Modal
function viewStudentProfile(dbId) {
  const student = students.find(s => s.dbId === dbId);
  if (!student) return;

  const initials = student.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  const badgeClass = getBadgeClass(student.status);

  viewModalBody.innerHTML = `
    <div class="profile-details">
      <div class="profile-header-card">
        <div class="profile-avatar">${initials}</div>
        <div class="profile-info">
          <h3>${escapeHtml(student.name)}</h3>
          <p><span class="stu-id-badge">${escapeHtml(student.id)}</span> &bull; ${escapeHtml(student.gender)}</p>
        </div>
      </div>

      <div class="profile-grid">
        <div class="detail-item">
          <span class="detail-label">Course / Specialization</span>
          <span class="detail-value">${escapeHtml(student.course)}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Enrollment Status</span>
          <div>
            <span class="badge ${badgeClass}">${escapeHtml(student.status)}</span>
          </div>
        </div>
        <div class="detail-item">
          <span class="detail-label">Email Address</span>
          <span class="detail-value">${escapeHtml(student.email)}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Phone Number</span>
          <span class="detail-value">${escapeHtml(student.phone)}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Registration Date</span>
          <span class="detail-value">${formatDate(student.regDate)}</span>
        </div>
      </div>
    </div>
  `;

  viewModal.classList.remove('hidden');
}

function closeProfileModal() {
  viewModal.classList.add('hidden');
}

// Delete Student
function deleteStudent(dbId) {
  const student = students.find(s => s.dbId === dbId);
  if (!student) return;

  if (confirm(`Are you sure you want to delete "${student.name}" (${student.id})?`)) {
    students = students.filter(s => s.dbId !== dbId);
    saveStudents();
    renderApp();
    showToast('Student deleted successfully.');
  }
}

// Export Students to CSV
function exportToCSV() {
  if (students.length === 0) {
    showToast('No student data to export.', 'error');
    return;
  }

  const headers = ['Student ID', 'Full Name', 'Email', 'Phone', 'Course', 'Gender', 'Reg Date', 'Status'];
  const csvRows = [headers.join(',')];

  students.forEach(s => {
    const row = [
      `"${s.id}"`,
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.email}"`,
      `"${s.phone}"`,
      `"${s.course}"`,
      `"${s.gender}"`,
      `"${s.regDate}"`,
      `"${s.status}"`
    ];
    csvRows.push(row.join(','));
  });

  const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `SRR_Student_List_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('CSV export downloaded!');
}

// Toast Notifications Helper
function showToast(message, type = 'success') {
  toastMessage.textContent = message;
  const icon = toast.querySelector('.toast-icon');
  
  if (type === 'error') {
    icon.className = 'fa-solid fa-circle-exclamation toast-icon';
    icon.style.color = '#ef4444';
  } else {
    icon.className = 'fa-solid fa-circle-check toast-icon';
    icon.style.color = '#10b981';
  }

  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

// Utility: Date Formatter
function formatDate(dateStr) {
  if (!dateStr) return '--';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString('en-US', options);
}

// Utility: HTML Escaper to prevent XSS
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, match => {
    const escapeMap = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return escapeMap[match];
  });
}
