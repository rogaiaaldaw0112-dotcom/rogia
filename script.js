/* ===================================
   نظام إدارة السكن الجامعي - ملف الجافا سكريبت الرئيسي
   =================================== */

// ===== البيانات الوهمية الأولية =====
const DEFAULT_ROOMS = [
  { id: 1, building: 'أ', roomNumber: '101', type: 'فردي', capacity: 1, currentOccupants: 0, status: 'متاحة', price: 500, emoji: '🛏️' },
  { id: 2, building: 'أ', roomNumber: '102', type: 'مزدوج', capacity: 2, currentOccupants: 1, status: 'محجوزة', price: 350, emoji: '🛏️' },
  { id: 3, building: 'أ', roomNumber: '103', type: 'مزدوج', capacity: 2, currentOccupants: 2, status: 'محجوزة', price: 350, emoji: '🛏️' },
  { id: 4, building: 'ب', roomNumber: '201', type: 'فردي', capacity: 1, currentOccupants: 0, status: 'متاحة', price: 550, emoji: '🛏️' },
  { id: 5, building: 'ب', roomNumber: '202', type: 'فردي', capacity: 1, currentOccupants: 1, status: 'محجوزة', price: 550, emoji: '🛏️' },
  { id: 6, building: 'ب', roomNumber: '203', type: 'مزدوج', capacity: 2, currentOccupants: 0, status: 'متاحة', price: 400, emoji: '🛏️' },
  { id: 7, building: 'ج', roomNumber: '301', type: 'فردي', capacity: 1, currentOccupants: 0, status: 'تحت الصيانة', price: 500, emoji: '🛏️' },
  { id: 8, building: 'ج', roomNumber: '302', type: 'مزدوج', capacity: 2, currentOccupants: 1, status: 'محجوزة', price: 380, emoji: '🛏️' },
  { id: 9, building: 'ج', roomNumber: '303', type: 'مزدوج', capacity: 2, currentOccupants: 0, status: 'متاحة', price: 380, emoji: '🛏️' },
  { id: 10, building: 'أ', roomNumber: '104', type: 'فردي', capacity: 1, currentOccupants: 0, status: 'متاحة', price: 520, emoji: '🛏️' },
];

const DEFAULT_STUDENTS = [
  { id: 1, name: 'أحمد محمد', universityId: '20240001', email: 'ahmed@uni.edu', phone: '0501111111', roomId: 2, joinDate: '2025-01-15' },
  { id: 2, name: 'سارة خالد', universityId: '20240002', email: 'sara@uni.edu', phone: '0502222222', roomId: 3, joinDate: '2025-01-20' },
  { id: 3, name: 'محمد علي', universityId: '20240003', email: 'mohammed@uni.edu', phone: '0503333333', roomId: 5, joinDate: '2025-02-01' },
  { id: 4, name: 'نورة سعد', universityId: '20240004', email: 'noura@uni.edu', phone: '0504444444', roomId: 8, joinDate: '2025-02-05' },
  { id: 5, name: 'خالد عبدالله', universityId: '20240005', email: 'khalid@uni.edu', phone: '0505555555', roomId: null, joinDate: null },
];

const DEFAULT_REQUESTS = [
  { id: 1, studentId: 5, roomId: 1, requestDate: '2025-02-10', status: 'قيد الانتظار', notes: 'يريد غرفة قريبة من المصعد' },
  { id: 2, studentId: 1, roomId: 6, requestDate: '2025-02-12', status: 'قيد الانتظار', notes: '' },
  { id: 3, studentId: 3, roomId: 9, requestDate: '2025-02-14', status: 'موافق', notes: '' },
  { id: 4, studentId: 2, roomId: 4, requestDate: '2025-02-15', status: 'مرفوض', notes: 'الغرفة غير مناسبة' },
];

const DEFAULT_MAINTENANCE = [
  { id: 1, roomId: 2, issueType: 'كهرباء', description: 'الإنارة لا تعمل', priority: 'عالية', status: 'جديد', reportDate: '2025-02-10' },
  { id: 2, roomId: 5, issueType: 'سباكة', description: 'الصنبور يتسرب', priority: 'متوسطة', status: 'قيد الإنجاز', reportDate: '2025-02-12' },
  { id: 3, roomId: 7, issueType: 'تكييف', description: 'المكيف لا يبرد', priority: 'عالية', status: 'جديد', reportDate: '2025-02-14' },
  { id: 4, roomId: 3, issueType: 'أثاث', description: 'السرير مكسور', priority: 'منخفضة', status: 'منتهي', reportDate: '2025-02-05' },
];

// ===== تحميل البيانات من localStorage أو تعيين القيم الافتراضية =====
function loadData() {
  let rooms = JSON.parse(localStorage.getItem('dorm_rooms'));
  if (!rooms || rooms.length === 0) { localStorage.setItem('dorm_rooms', JSON.stringify(DEFAULT_ROOMS)); rooms = DEFAULT_ROOMS; }

  let students = JSON.parse(localStorage.getItem('dorm_students'));
  if (!students || students.length === 0) { localStorage.setItem('dorm_students', JSON.stringify(DEFAULT_STUDENTS)); students = DEFAULT_STUDENTS; }

  let requests = JSON.parse(localStorage.getItem('dorm_requests'));
  if (!requests || requests.length === 0) { localStorage.setItem('dorm_requests', JSON.stringify(DEFAULT_REQUESTS)); requests = DEFAULT_REQUESTS; }

  let maintenance = JSON.parse(localStorage.getItem('dorm_maintenance'));
  if (!maintenance || maintenance.length === 0) { localStorage.setItem('dorm_maintenance', JSON.stringify(DEFAULT_MAINTENANCE)); maintenance = DEFAULT_MAINTENANCE; }

  return { rooms, students, requests, maintenance };
}

let data = loadData();

// ===== دوال مساعدة =====
function saveData() {
  localStorage.setItem('dorm_rooms', JSON.stringify(data.rooms));
  localStorage.setItem('dorm_students', JSON.stringify(data.students));
  localStorage.setItem('dorm_requests', JSON.stringify(data.requests));
  localStorage.setItem('dorm_maintenance', JSON.stringify(data.maintenance));
}

function generateId(arr) {
  return arr.length ? Math.max(...arr.map(i => i.id)) + 1 : 1;
}

function getRoomById(id) { return data.rooms.find(r => r.id === id); }
function getStudentById(id) { return data.students.find(s => s.id === id); }
function getStudentName(id) { const s = getStudentById(id); return s ? s.name : 'غير معروف'; }
function getRoomNumber(id) { const r = getRoomById(id); return r ? r.roomNumber : '؟'; }
function getRoomFull(id) { const r = getRoomById(id); return r ? `${r.building}-${r.roomNumber}` : '؟'; }

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('ar-SA');
}

function statusBadge(status) {
  const map = {
    'متاحة': 'success',
    'محجوزة': 'warning',
    'تحت الصيانة': 'danger',
    'قيد الانتظار': 'warning',
    'موافق': 'success',
    'مرفوض': 'danger',
    'جديد': 'info',
    'قيد الإنجاز': 'warning',
    'منتهي': 'secondary'
  };
  const cls = map[status] || 'secondary';
  return `<span class="badge badge-${cls}">${status}</span>`;
}

function showToast(message, type = 'success', icon = '✅') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icon}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

function openModal(id) {
  document.getElementById(id).classList.add('active');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('active');
}
// إغلاق المودال عند الضغط على الخلفية
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

// ===== تهيئة شريط التنقل =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
      }
    });
  }

  // تمييز الرابط النشط
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ===== تهيئة تأثير الكشف =====
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== الصفحة الرئيسية =====
function initDashboard() {
  if (!document.getElementById('stats-container')) return;

  const totalRooms = data.rooms.length;
  const totalStudents = data.students.filter(s => s.roomId !== null).length;
  const pendingRequests = data.requests.filter(r => r.status === 'قيد الانتظار').length;
  const openMaintenance = data.maintenance.filter(m => m.status !== 'منتهي').length;

  document.getElementById('stat-rooms').textContent = totalRooms;
  document.getElementById('stat-students').textContent = totalStudents;
  document.getElementById('stat-requests').textContent = pendingRequests;
  document.getElementById('stat-maintenance').textContent = openMaintenance;

  // عرض آخر 3 غرف متاحة
  const available = data.rooms.filter(r => r.status === 'متاحة').slice(0, 3);
  const container = document.getElementById('available-rooms');
  if (container) {
    if (available.length === 0) {
      container.innerHTML = '<div class="empty-state"><span class="empty-icon">🏠</span><h3>لا توجد غرف متاحة حالياً</h3></div>';
    } else {
      container.innerHTML = available.map(r => `
        <div class="card reveal" onclick="window.location.href='room-detail.html?id=${r.id}'">
          <div class="card-header">
            <span>غرفة ${r.roomNumber}</span>
            ${statusBadge(r.status)}
          </div>
          <div class="card-body">
            <p><strong>المبنى:</strong> ${r.building}</p>
            <p><strong>النوع:</strong> ${r.type}</p>
            <p><strong>السعر:</strong> ${r.price} ريال</p>
          </div>
        </div>
      `).join('');
    }
  }
}

// ===== دوال الغرف =====
function renderRooms(filteredRooms) {
  const grid = document.getElementById('rooms-grid');
  if (!grid) return;
  if (!filteredRooms) filteredRooms = data.rooms;

  if (filteredRooms.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><span class="empty-icon">🔍</span><h3>لا توجد غرف</h3><p>قم بإضافة غرفة جديدة</p></div>`;
    return;
  }

  grid.innerHTML = filteredRooms.map(r => `
    <div class="card reveal" onclick="window.location.href='room-detail.html?id=${r.id}'">
      <div class="card-header">
        <span>${r.emoji} غرفة ${r.roomNumber}</span>
        ${statusBadge(r.status)}
      </div>
      <div class="card-body">
        <p><strong>المبنى:</strong> ${r.building}</p>
        <p><strong>النوع:</strong> ${r.type} (${r.capacity} شخص)</p>
        <p><strong>الإشغال:</strong> ${r.currentOccupants}/${r.capacity}</p>
        <p><strong>السعر:</strong> ${r.price} ريال</p>
      </div>
      <div class="card-footer">
        <button class="btn btn-sm btn-primary" onclick="event.stopPropagation();editRoom(${r.id})">✏️ تعديل</button>
        <button class="btn btn-sm btn-danger" onclick="event.stopPropagation();deleteRoom(${r.id})">🗑️ حذف</button>
      </div>
    </div>
  `).join('');
  // إعادة تطبيق reveal
  setTimeout(() => {
    document.querySelectorAll('.card.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${i * 60}ms`;
      el.classList.add('visible');
    });
  }, 50);
}

function applyRoomFilters() {
  const building = document.getElementById('filter-building')?.value || '';
  const type = document.getElementById('filter-type')?.value || '';
  const status = document.getElementById('filter-status')?.value || '';
  const search = document.getElementById('search-room')?.value.toLowerCase().trim() || '';

  let filtered = data.rooms.filter(r => {
    if (building && r.building !== building) return false;
    if (type && r.type !== type) return false;
    if (status && r.status !== status) return false;
    if (search && !r.roomNumber.includes(search) && !r.building.includes(search)) return false;
    return true;
  });
  renderRooms(filtered);
}

function addRoom(e) {
  e.preventDefault();
  const form = document.getElementById('room-form');
  const building = form.querySelector('#room-building').value;
  const roomNumber = form.querySelector('#room-number').value.trim();
  const type = form.querySelector('#room-type').value;
  const capacity = parseInt(form.querySelector('#room-capacity').value);
  const price = parseInt(form.querySelector('#room-price').value);
  const status = form.querySelector('#room-status').value;

  if (!building || !roomNumber || !type || !capacity || !price) {
    showToast('يرجى تعبئة جميع الحقول', 'error', '⚠️');
    return;
  }

  const newRoom = {
    id: generateId(data.rooms),
    building,
    roomNumber,
    type,
    capacity,
    currentOccupants: 0,
    status,
    price,
    emoji: '🛏️'
  };
  data.rooms.push(newRoom);
  saveData();
  closeModal('room-modal');
  showToast('تمت إضافة الغرفة بنجاح', 'success');
  applyRoomFilters();
}

function editRoom(id) {
  const room = getRoomById(id);
  if (!room) return;
  const form = document.getElementById('room-form');
  form.querySelector('#room-building').value = room.building;
  form.querySelector('#room-number').value = room.roomNumber;
  form.querySelector('#room-type').value = room.type;
  form.querySelector('#room-capacity').value = room.capacity;
  form.querySelector('#room-price').value = room.price;
  form.querySelector('#room-status').value = room.status;
  // تعديل السلوك عند الإرسال
  form.onsubmit = function(e) {
    e.preventDefault();
    room.building = form.querySelector('#room-building').value;
    room.roomNumber = form.querySelector('#room-number').value.trim();
    room.type = form.querySelector('#room-type').value;
    room.capacity = parseInt(form.querySelector('#room-capacity').value);
    room.price = parseInt(form.querySelector('#room-price').value);
    room.status = form.querySelector('#room-status').value;
    saveData();
    closeModal('room-modal');
    showToast('تم تحديث الغرفة', 'success');
    applyRoomFilters();
    form.onsubmit = addRoom; // إعادة التعيين
  };
  document.getElementById('room-modal-title').textContent = 'تعديل الغرفة';
  openModal('room-modal');
}

function deleteRoom(id) {
  if (!confirm('هل أنت متأكد من حذف هذه الغرفة؟')) return;
  data.rooms = data.rooms.filter(r => r.id !== id);
  // تحديث الطلاب الذين كانوا في هذه الغرفة
  data.students.forEach(s => { if (s.roomId === id) s.roomId = null; });
  saveData();
  showToast('تم حذف الغرفة', 'success');
  applyRoomFilters();
}

// ===== دوال الطلاب =====
function renderStudents(filteredStudents) {
  const container = document.getElementById('students-table-body');
  if (!container) return;
  if (!filteredStudents) filteredStudents = data.students;

  if (filteredStudents.length === 0) {
    container.innerHTML = `<tr><td colspan="6" class="empty-state">لا يوجد طلاب</td></tr>`;
    return;
  }

  container.innerHTML = filteredStudents.map(s => `
    <tr>
      <td>${s.name}</td>
      <td>${s.universityId}</td>
      <td>${s.email}</td>
      <td>${s.phone}</td>
      <td>${s.roomId ? getRoomFull(s.roomId) : 'غير مسكن'}</td>
      <td>${s.joinDate ? formatDate(s.joinDate) : '-'}</td>
      <td>
        <button class="btn btn-sm btn-primary" onclick="editStudent(${s.id})">✏️</button>
        <button class="btn btn-sm btn-danger" onclick="deleteStudent(${s.id})">🗑️</button>
      </td>
    </tr>
  `).join('');
}

function applyStudentFilters() {
  const search = document.getElementById('search-student')?.value.toLowerCase().trim() || '';
  let filtered = data.students.filter(s => {
    if (search && !s.name.includes(search) && !s.universityId.includes(search)) return false;
    return true;
  });
  renderStudents(filtered);
}

function addStudent(e) {
  e.preventDefault();
  const form = document.getElementById('student-form');
  const name = form.querySelector('#student-name').value.trim();
  const universityId = form.querySelector('#student-university-id').value.trim();
  const email = form.querySelector('#student-email').value.trim();
  const phone = form.querySelector('#student-phone').value.trim();
  const roomId = parseInt(form.querySelector('#student-room').value) || null;

  if (!name || !universityId || !email || !phone) {
    showToast('يرجى تعبئة الحقول الأساسية', 'error', '⚠️');
    return;
  }

  const newStudent = {
    id: generateId(data.students),
    name,
    universityId,
    email,
    phone,
    roomId,
    joinDate: new Date().toISOString().split('T')[0]
  };
  data.students.push(newStudent);
  if (roomId) {
    const room = getRoomById(roomId);
    if (room) room.currentOccupants = Math.min(room.capacity, room.currentOccupants + 1);
  }
  saveData();
  closeModal('student-modal');
  showToast('تم تسجيل الطالب', 'success');
  applyStudentFilters();
}

function editStudent(id) {
  const student = getStudentById(id);
  if (!student) return;
  const form = document.getElementById('student-form');
  form.querySelector('#student-name').value = student.name;
  form.querySelector('#student-university-id').value = student.universityId;
  form.querySelector('#student-email').value = student.email;
  form.querySelector('#student-phone').value = student.phone;
  form.querySelector('#student-room').value = student.roomId || '';
  form.onsubmit = function(e) {
    e.preventDefault();
    const oldRoomId = student.roomId;
    student.name = form.querySelector('#student-name').value.trim();
    student.universityId = form.querySelector('#student-university-id').value.trim();
    student.email = form.querySelector('#student-email').value.trim();
    student.phone = form.querySelector('#student-phone').value.trim();
    const newRoomId = parseInt(form.querySelector('#student-room').value) || null;
    // تحديث الإشغال
    if (oldRoomId !== newRoomId) {
      if (oldRoomId) { const oldRoom = getRoomById(oldRoomId); if (oldRoom) oldRoom.currentOccupants = Math.max(0, oldRoom.currentOccupants - 1); }
      if (newRoomId) { const newRoom = getRoomById(newRoomId); if (newRoom && newRoom.currentOccupants < newRoom.capacity) newRoom.currentOccupants++; }
    }
    student.roomId = newRoomId;
    saveData();
    closeModal('student-modal');
    showToast('تم تحديث بيانات الطالب', 'success');
    applyStudentFilters();
    form.onsubmit = addStudent;
  };
  document.getElementById('student-modal-title').textContent = 'تعديل طالب';
  openModal('student-modal');
}

function deleteStudent(id) {
  if (!confirm('هل أنت متأكد من حذف هذا الطالب؟')) return;
  const student = getStudentById(id);
  if (student && student.roomId) {
    const room = getRoomById(student.roomId);
    if (room) room.currentOccupants = Math.max(0, room.currentOccupants - 1);
  }
  data.students = data.students.filter(s => s.id !== id);
  saveData();
  showToast('تم حذف الطالب', 'success');
  applyStudentFilters();
}

// تحديث قائمة الغرف في نموذج الطالب (لاختيار الغرفة)
function populateRoomSelect() {
  const select = document.querySelector('#student-room');
  if (!select) return;
  const currentValue = select.value;
  select.innerHTML = '<option value="">بدون سكن</option>';
  data.rooms.filter(r => r.status === 'متاحة' || r.currentOccupants < r.capacity).forEach(r => {
    const option = document.createElement('option');
    option.value = r.id;
    option.textContent = `${r.building}-${r.roomNumber} (${r.type}, متسع: ${r.capacity - r.currentOccupants})`;
    select.appendChild(option);
  });
  select.value = currentValue;
}

// ===== دوال طلبات السكن =====
function renderRequests(filteredRequests) {
  const container = document.getElementById('requests-container');
  if (!container) return;
  if (!filteredRequests) filteredRequests = data.requests;

  if (filteredRequests.length === 0) {
    container.innerHTML = `<div class="empty-state"><span class="empty-icon">📋</span><h3>لا توجد طلبات</h3></div>`;
    return;
  }

  // ترتيب تنازلي حسب التاريخ
  filteredRequests.sort((a, b) => new Date(b.requestDate) - new Date(a.requestDate));

  container.innerHTML = filteredRequests.map(req => `
    <div class="card reveal">
      <div class="card-header">
        <span>طلب من ${getStudentName(req.studentId)}</span>
        ${statusBadge(req.status)}
      </div>
      <div class="card-body">
        <p><strong>الغرفة المطلوبة:</strong> ${getRoomFull(req.roomId)}</p>
        <p><strong>تاريخ الطلب:</strong> ${formatDate(req.requestDate)}</p>
        ${req.notes ? `<p><strong>ملاحظات:</strong> ${req.notes}</p>` : ''}
      </div>
      <div class="card-footer">
        ${req.status === 'قيد الانتظار' ? `
          <button class="btn btn-sm btn-success" onclick="approveRequest(${req.id})">✅ موافقة</button>
          <button class="btn btn-sm btn-danger" onclick="rejectRequest(${req.id})">❌ رفض</button>
        ` : ''}
        <button class="btn btn-sm btn-danger" onclick="deleteRequest(${req.id})">🗑️ حذف</button>
      </div>
    </div>
  `).join('');
  setTimeout(() => {
    document.querySelectorAll('.card.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${i * 60}ms`;
      el.classList.add('visible');
    });
  }, 50);
}

function applyRequestFilters() {
  const status = document.getElementById('filter-request-status')?.value || '';
  let filtered = data.requests;
  if (status) filtered = filtered.filter(r => r.status === status);
  renderRequests(filtered);
}

function addRequest(e) {
  e.preventDefault();
  const form = document.getElementById('request-form');
  const studentId = parseInt(form.querySelector('#request-student').value);
  const roomId = parseInt(form.querySelector('#request-room').value);
  const notes = form.querySelector('#request-notes').value.trim();

  if (!studentId || !roomId) {
    showToast('يرجى اختيار الطالب والغرفة', 'error', '⚠️');
    return;
  }

  // التأكد من أن الغرفة متاحة
  const room = getRoomById(roomId);
  if (!room || room.status !== 'متاحة') {
    showToast('الغرفة غير متاحة حالياً', 'error', '⚠️');
    return;
  }

  const newRequest = {
    id: generateId(data.requests),
    studentId,
    roomId,
    requestDate: new Date().toISOString().split('T')[0],
    status: 'قيد الانتظار',
    notes
  };
  data.requests.push(newRequest);
  saveData();
  closeModal('request-modal');
  showToast('تم تقديم الطلب', 'success');
  applyRequestFilters();
}

function approveRequest(id) {
  const req = data.requests.find(r => r.id === id);
  if (!req) return;
  if (req.status !== 'قيد الانتظار') return;
  const room = getRoomById(req.roomId);
  if (!room || room.status !== 'متاحة' || room.currentOccupants >= room.capacity) {
    showToast('الغرفة غير متاحة حالياً', 'error', '⚠️');
    return;
  }
  req.status = 'موافق';
  // تحديث إشغال الغرفة
  room.currentOccupants++;
  // تحديث الطالب
  const student = getStudentById(req.studentId);
  if (student) student.roomId = room.id;
  saveData();
  showToast('تمت الموافقة على الطلب', 'success');
  applyRequestFilters();
}

function rejectRequest(id) {
  const req = data.requests.find(r => r.id === id);
  if (!req) return;
  req.status = 'مرفوض';
  saveData();
  showToast('تم رفض الطلب', 'warning');
  applyRequestFilters();
}

function deleteRequest(id) {
  if (!confirm('هل أنت متأكد من حذف هذا الطلب؟')) return;
  data.requests = data.requests.filter(r => r.id !== id);
  saveData();
  showToast('تم حذف الطلب', 'success');
  applyRequestFilters();
}

// ===== دوال الصيانة =====
function renderMaintenance(filtered) {
  const container = document.getElementById('maintenance-container');
  if (!container) return;
  if (!filtered) filtered = data.maintenance;

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state"><span class="empty-icon">🔧</span><h3>لا توجد طلبات صيانة</h3></div>`;
    return;
  }

  container.innerHTML = filtered.map(m => `
    <div class="card reveal">
      <div class="card-header">
        <span>طلب صيانة - غرفة ${getRoomFull(m.roomId)}</span>
        ${statusBadge(m.status)}
      </div>
      <div class="card-body">
        <p><strong>نوع العطل:</strong> ${m.issueType}</p>
        <p><strong>الوصف:</strong> ${m.description}</p>
        <p><strong>الأولوية:</strong> ${m.priority}</p>
        <p><strong>تاريخ التبليغ:</strong> ${formatDate(m.reportDate)}</p>
      </div>
      <div class="card-footer">
        ${m.status === 'جديد' ? `<button class="btn btn-sm btn-warning" onclick="startMaintenance(${m.id})">🛠️ بدء الإنجاز</button>` : ''}
        ${m.status === 'قيد الإنجاز' ? `<button class="btn btn-sm btn-success" onclick="completeMaintenance(${m.id})">✅ إنهاء</button>` : ''}
        <button class="btn btn-sm btn-danger" onclick="deleteMaintenance(${m.id})">🗑️ حذف</button>
      </div>
    </div>
  `).join('');
  setTimeout(() => {
    document.querySelectorAll('.card.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${i * 60}ms`;
      el.classList.add('visible');
    });
  }, 50);
}

function applyMaintenanceFilters() {
  const status = document.getElementById('filter-maint-status')?.value || '';
  const roomSearch = document.getElementById('search-maint-room')?.value.trim() || '';
  let filtered = data.maintenance;
  if (status) filtered = filtered.filter(m => m.status === status);
  if (roomSearch) {
    filtered = filtered.filter(m => {
      const room = getRoomById(m.roomId);
      return room && (room.roomNumber.includes(roomSearch) || room.building.includes(roomSearch));
    });
  }
  renderMaintenance(filtered);
}

function addMaintenance(e) {
  e.preventDefault();
  const form = document.getElementById('maintenance-form');
  const roomId = parseInt(form.querySelector('#maint-room').value);
  const issueType = form.querySelector('#maint-issue-type').value;
  const description = form.querySelector('#maint-description').value.trim();
  const priority = form.querySelector('#maint-priority').value;

  if (!roomId || !issueType || !description) {
    showToast('يرجى تعبئة جميع الحقول', 'error', '⚠️');
    return;
  }

  const newMaint = {
    id: generateId(data.maintenance),
    roomId,
    issueType,
    description,
    priority,
    status: 'جديد',
    reportDate: new Date().toISOString().split('T')[0]
  };
  data.maintenance.push(newMaint);
  saveData();
  closeModal('maintenance-modal');
  showToast('تم تسجيل طلب الصيانة', 'success');
  applyMaintenanceFilters();
}

function startMaintenance(id) {
  const m = data.maintenance.find(item => item.id === id);
  if (m && m.status === 'جديد') {
    m.status = 'قيد الإنجاز';
    saveData();
    showToast('تم بدء الإنجاز', 'success');
    applyMaintenanceFilters();
  }
}

function completeMaintenance(id) {
  const m = data.maintenance.find(item => item.id === id);
  if (m && m.status === 'قيد الإنجاز') {
    m.status = 'منتهي';
    saveData();
    showToast('تم إنهاء طلب الصيانة', 'success');
    applyMaintenanceFilters();
  }
}

function deleteMaintenance(id) {
  if (!confirm('هل أنت متأكد من حذف طلب الصيانة؟')) return;
  data.maintenance = data.maintenance.filter(m => m.id !== id);
  saveData();
  showToast('تم الحذف', 'success');
  applyMaintenanceFilters();
}

// ===== صفحة تفاصيل الغرفة =====
function initRoomDetail() {
  if (!document.getElementById('room-detail-info')) return;
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  if (!id) { window.location.href = 'rooms.html'; return; }

  const room = getRoomById(id);
  if (!room) { window.location.href = 'rooms.html'; return; }

  document.getElementById('room-detail-info').innerHTML = `
    <p><strong>رقم الغرفة:</strong> ${room.roomNumber}</p>
    <p><strong>المبنى:</strong> ${room.building}</p>
    <p><strong>النوع:</strong> ${room.type} (${room.capacity} شخص)</p>
    <p><strong>السعر:</strong> ${room.price} ريال</p>
    <p><strong>الحالة:</strong> ${statusBadge(room.status)}</p>
    <p><strong>الإشغال:</strong> ${room.currentOccupants}/${room.capacity}</p>
  `;

  // قائمة الطلاب في هذه الغرفة
  const studentsInRoom = data.students.filter(s => s.roomId === id);
  const studentsContainer = document.getElementById('room-students');
  if (studentsInRoom.length === 0) {
    studentsContainer.innerHTML = '<p>لا يوجد طلاب مسجلون في هذه الغرفة</p>';
  } else {
    studentsContainer.innerHTML = studentsInRoom.map(s => `
      <div class="card" style="margin-bottom:8px;">
        <div class="card-body">
          <p><strong>${s.name}</strong> (${s.universityId})</p>
          <p>${s.email} - ${s.phone}</p>
        </div>
      </div>
    `).join('');
  }

  // قائمة طلبات الصيانة لهذه الغرفة
  const maintForRoom = data.maintenance.filter(m => m.roomId === id);
  const maintContainer = document.getElementById('room-maintenance');
  if (maintForRoom.length === 0) {
    maintContainer.innerHTML = '<p>لا توجد طلبات صيانة لهذه الغرفة</p>';
  } else {
    maintContainer.innerHTML = maintForRoom.map(m => `
      <div class="card" style="margin-bottom:8px;">
        <div class="card-body">
          <p><strong>${m.issueType}</strong> - ${m.description}</p>
          <p>الحالة: ${statusBadge(m.status)} - الأولوية: ${m.priority}</p>
        </div>
      </div>
    `).join('');
  }

  // زر تعديل الغرفة (يفتح مودال edit)
  document.getElementById('edit-room-btn').addEventListener('click', () => editRoom(id));
}

// ===== صفحة المصادقة =====
function initAuth() {
  const loginForm = document.getElementById('login-form-inner');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const pass = document.getElementById('login-pass').value.trim();
      if (email === 'admin@dorm.com' && pass === '123456') {
        showToast('مرحباً بك في لوحة التحكم', 'success');
        setTimeout(() => window.location.href = 'index.html', 1000);
      } else {
        showToast('البريد أو كلمة المرور غير صحيحة', 'error', '⚠️');
      }
    });
  }
}

// ===== تشغيل الصفحات =====
document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initReveal();

  const page = window.location.pathname.split('/').pop();

  // الصفحة الرئيسية
  if (page === 'index.html' || page === '') initDashboard();

  // الغرف
  if (page === 'rooms.html') {
    // تعبئة حقول الفلترة
    renderRooms();
    document.getElementById('filter-building')?.addEventListener('change', applyRoomFilters);
    document.getElementById('filter-type')?.addEventListener('change', applyRoomFilters);
    document.getElementById('filter-status')?.addEventListener('change', applyRoomFilters);
    document.getElementById('search-room')?.addEventListener('input', applyRoomFilters);
    // نموذج الإضافة
    document.getElementById('room-form').onsubmit = addRoom;
    // زر إضافة
    document.getElementById('add-room-btn')?.addEventListener('click', function() {
      document.getElementById('room-modal-title').textContent = 'إضافة غرفة جديدة';
      document.getElementById('room-form').reset();
      document.getElementById('room-form').onsubmit = addRoom;
      openModal('room-modal');
    });
  }

  // الطلاب
  if (page === 'students.html') {
    renderStudents();
    populateRoomSelect();
    document.getElementById('search-student')?.addEventListener('input', applyStudentFilters);
    document.getElementById('student-form').onsubmit = addStudent;
    document.getElementById('add-student-btn')?.addEventListener('click', function() {
      document.getElementById('student-modal-title').textContent = 'إضافة طالب جديد';
      document.getElementById('student-form').reset();
      document.getElementById('student-form').onsubmit = addStudent;
      populateRoomSelect();
      openModal('student-modal');
    });
  }

  // طلبات السكن
  if (page === 'requests.html') {
    renderRequests();
    document.getElementById('filter-request-status')?.addEventListener('change', applyRequestFilters);
    document.getElementById('request-form').onsubmit = addRequest;
    document.getElementById('add-request-btn')?.addEventListener('click', function() {
      // تعبئة قوائم الطلاب والغرف المتاحة
      const studentSelect = document.getElementById('request-student');
      const roomSelect = document.getElementById('request-room');
      studentSelect.innerHTML = '<option value="">اختر طالباً</option>';
      data.students.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.id;
        opt.textContent = `${s.name} (${s.universityId})`;
        studentSelect.appendChild(opt);
      });
      roomSelect.innerHTML = '<option value="">اختر غرفة</option>';
      data.rooms.filter(r => r.status === 'متاحة' && r.currentOccupants < r.capacity).forEach(r => {
        const opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = `${r.building}-${r.roomNumber} (${r.type})`;
        roomSelect.appendChild(opt);
      });
      document.getElementById('request-notes').value = '';
      openModal('request-modal');
    });
  }

  // الصيانة
  if (page === 'maintenance.html') {
    renderMaintenance();
    document.getElementById('filter-maint-status')?.addEventListener('change', applyMaintenanceFilters);
    document.getElementById('search-maint-room')?.addEventListener('input', applyMaintenanceFilters);
    document.getElementById('maintenance-form').onsubmit = addMaintenance;
    document.getElementById('add-maint-btn')?.addEventListener('click', function() {
      const roomSelect = document.getElementById('maint-room');
      roomSelect.innerHTML = '<option value="">اختر غرفة</option>';
      data.rooms.forEach(r => {
        const opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = `${r.building}-${r.roomNumber}`;
        roomSelect.appendChild(opt);
      });
      document.getElementById('maint-issue-type').value = '';
      document.getElementById('maint-description').value = '';
      document.getElementById('maint-priority').value = 'متوسطة';
      openModal('maintenance-modal');
    });
  }

  // تفاصيل الغرفة
  if (page === 'room-detail.html') {
    initRoomDetail();
  }

  // المصادقة
  if (page === 'auth.html') {
    initAuth();
  }
});