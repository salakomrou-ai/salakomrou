/* ==========================================================================
   សាលាបឋមសិក្សាគំរូស្រុក - Management Portal & Multi-Role System (js/portal.js)
   Admin, Teacher, Student, Parent Dashboards, Attendance, Grades, Fees & REST API
   ========================================================================== */

let currentUser = null; // { role: 'admin'|'teacher'|'student'|'parent', name: '...' }
let activeTab = 'overview';

document.addEventListener('DOMContentLoaded', () => {
  initLoginModal();
  initPortalState();
});

/* --- Login Modal Initialization & Controls --- */
function initLoginModal() {
  const loginTriggerBtn = document.getElementById('loginTriggerBtn');
  const loginModal = document.getElementById('loginModal');
  const closeLoginModal = document.getElementById('closeLoginModal');
  const loginForm = document.getElementById('schoolLoginForm');
  const roleSelect = document.getElementById('loginRoleSelect');

  if (!loginModal) return;

  const openModal = (role = 'admin') => {
    if (roleSelect) roleSelect.value = role;
    loginModal.classList.add('active');
  };

  const closeModal = () => {
    loginModal.classList.remove('active');
  };

  if (loginTriggerBtn) loginTriggerBtn.addEventListener('click', () => openModal('admin'));
  if (closeLoginModal) closeLoginModal.addEventListener('click', closeModal);

  loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) closeModal();
  });

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const role = document.getElementById('loginRoleSelect').value;
      const username = document.getElementById('loginUsername').value.trim();

      // Demo Authentication
      currentUser = {
        role: role,
        name: username || getRoleDefaultName(role),
        id: getRoleDefaultId(role)
      };

      closeModal();
      openPortalView();
    });
  }
}

function getRoleDefaultName(role) {
  switch(role) {
    case 'admin': return 'លោក នាយក ដៀប វិចិត្រតារា';
    case 'teacher': return 'អ្នកគ្រូ សុខ ចាន់ថន';
    case 'student': return 'សិស្ស សុខ វិឆៃ';
    case 'parent': return 'លោក សុខ វិបុល (អាណាព្យាបាល)';
    default: return 'អ្នកប្រើប្រាស់';
  }
}

function getRoleDefaultId(role) {
  switch(role) {
    case 'admin': return 'ADM-001';
    case 'teacher': return 'T002';
    case 'student': return 'ST001';
    case 'parent': return 'P-ST001';
    default: return 'U001';
  }
}

function initPortalState() {
  // Expose portal trigger externally
  window.switchPortalRole = (role) => {
    currentUser = {
      role: role,
      name: getRoleDefaultName(role),
      id: getRoleDefaultId(role)
    };
    openPortalView();
  };
}

/* --- Render Portal Dashboard UI --- */
function openPortalView() {
  const portalSection = document.getElementById('portalSection');
  if (!portalSection) return;

  portalSection.style.display = 'block';
  portalSection.scrollIntoView({ behavior: 'smooth' });

  renderPortalSidebar();
  renderPortalMain('overview');
}

function renderPortalSidebar() {
  const sidebar = document.getElementById('portalSidebar');
  if (!sidebar) return;

  const roleLabels = {
    admin: 'អ្នកគ្រប់គ្រងប្រព័ន្ធ (Admin)',
    teacher: 'លោកគ្រូ/អ្នកគ្រូ (Teacher)',
    student: 'សិស្សានុសិស្ស (Student)',
    parent: 'អាណាព្យាបាលសិស្ស (Parent)'
  };

  sidebar.innerHTML = `
    <div class="portal-user-card">
      <div class="portal-user-avatar">${currentUser.name.charAt(0)}</div>
      <div class="portal-user-info">
        <h4>${currentUser.name}</h4>
        <p>${roleLabels[currentUser.role]}</p>
      </div>
    </div>

    <!-- Quick Role Switch Demo Bar -->
    <div style="margin-bottom:20px; padding:10px; background:var(--bg-main); border-radius:var(--radius-sm); border:1px solid var(--border-color);">
      <p style="font-size:0.78rem; font-weight:700; color:var(--text-muted); margin-bottom:8px;">ប្ដូរ Role ធ្វើតេស្តសាកល្បង៖</p>
      <div style="display:flex; flex-wrap:wrap; gap:4px;">
        <button class="role-chip ${currentUser.role === 'admin' ? 'active' : ''}" onclick="switchPortalRole('admin')">Admin</button>
        <button class="role-chip ${currentUser.role === 'teacher' ? 'active' : ''}" onclick="switchPortalRole('teacher')">Teacher</button>
        <button class="role-chip ${currentUser.role === 'student' ? 'active' : ''}" onclick="switchPortalRole('student')">Student</button>
        <button class="role-chip ${currentUser.role === 'parent' ? 'active' : ''}" onclick="switchPortalRole('parent')">Parent</button>
      </div>
    </div>

    <div class="portal-nav">
      ${getNavButtonsForRole(currentUser.role)}
      <button class="portal-nav-btn portal-logout-btn" onclick="logoutPortal()">
        <i class="fas fa-sign-out-alt"></i> ចាកចេញពីប្រព័ន្ធ
      </button>
    </div>
  `;
}

function getNavButtonsForRole(role) {
  if (role === 'admin') {
    return `
      <button class="portal-nav-btn active" onclick="switchPortalTab(this, 'overview')"><i class="fas fa-chart-line"></i> Dashboard ទូទៅ</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'students')"><i class="fas fa-user-graduate"></i> គ្រប់គ្រងសិស្ស</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'attendance')"><i class="fas fa-clipboard-user"></i> គ្រប់គ្រងវត្តមាន</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'grades')"><i class="fas fa-file-signature"></i> គ្រប់គ្រងពិន្ទុ/លទ្ធផល</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'fees')"><i class="fas fa-wallet"></i> គ្រប់គ្រងការបង់ថ្លៃសិក្សា</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'library')"><i class="fas fa-book"></i> គ្រប់គ្រងបណ្ណាល័យ</button>
    `;
  } else if (role === 'teacher') {
    return `
      <button class="portal-nav-btn active" onclick="switchPortalTab(this, 'attendance')"><i class="fas fa-clipboard-user"></i> ស្រង់វត្តមានសិស្ស</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'grades')"><i class="fas fa-edit"></i> បញ្ចូលពិន្ទុប្រឡង</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'schedule')"><i class="fas fa-calendar-alt"></i> កាលវិភាគបង្រៀន</button>
    `;
  } else if (role === 'student') {
    return `
      <button class="portal-nav-btn active" onclick="switchPortalTab(this, 'myGrades')"><i class="fas fa-award"></i> មើលលទ្ធផលសិក្សា</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'myAttendance')"><i class="fas fa-user-check"></i> ប្រវត្តវត្តមាន</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'schedule')"><i class="fas fa-calendar-week"></i> កាលវិភាគសិក្សា</button>
    `;
  } else {
    // Parent
    return `
      <button class="portal-nav-btn active" onclick="switchPortalTab(this, 'myGrades')"><i class="fas fa-star"></i> លទ្ធផលសិក្សារបស់កូន</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'myAttendance')"><i class="fas fa-user-clock"></i> តាមដានវត្តមាន</button>
      <button class="portal-nav-btn" onclick="switchPortalTab(this, 'myFees')"><i class="fas fa-receipt"></i> ស្ថានភាពបង់ថ្លៃសិក្សា</button>
    `;
  }
}

function switchPortalTab(btn, tabName) {
  document.querySelectorAll('.portal-nav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderPortalMain(tabName);
}

function renderPortalMain(tab) {
  const main = document.getElementById('portalMain');
  if (!main) return;

  switch(tab) {
    case 'overview':
      main.innerHTML = renderOverviewTab();
      break;
    case 'students':
      main.innerHTML = renderStudentsTab();
      break;
    case 'attendance':
    case 'myAttendance':
      main.innerHTML = renderAttendanceTab();
      break;
    case 'grades':
    case 'myGrades':
      main.innerHTML = renderGradesTab();
      break;
    case 'fees':
    case 'myFees':
      main.innerHTML = renderFeesTab();
      break;
    case 'library':
      main.innerHTML = renderLibraryTab();
      break;
    case 'schedule':
      main.innerHTML = renderScheduleTab();
      break;
    default:
      main.innerHTML = renderOverviewTab();
  }
}

/* --- Render Tab Views --- */

function renderOverviewTab() {
  const data = window.SchoolData;
  return `
    <div class="portal-header">
      <div class="portal-title">
        <h2>Dashboard គ្រប់គ្រង - ${data.info.name}</h2>
        <p>ទិដ្ឋភាពទូទៅនៃសាលារៀន ស្ថិតិសិស្ស គ្រូ វត្តមាន និងប្រាក់ចំណូល</p>
      </div>
      <button class="btn btn-primary" onclick="showAddStudentModal()"><i class="fas fa-user-plus"></i> ចុះឈ្មោះសិស្សថ្មី</button>
    </div>

    <div class="metrics-row">
      <div class="metric-card">
        <div class="metric-icon blue"><i class="fas fa-user-graduate"></i></div>
        <div class="metric-info">
          <h4>សិស្សសរុប</h4>
          <h3>${data.info.totalStudents} នាក់</h3>
        </div>
      </div>
      <div class="metric-card">
        <div class="metric-icon green"><i class="fas fa-chalkboard-teacher"></i></div>
        <div class="metric-info">
          <h4>លោកគ្រូ/អ្នកគ្រូ</h4>
          <h3>${data.info.totalTeachers} នាក់</h3>
        </div>
      </div>
      <div class="metric-card">
        <div class="metric-icon gold"><i class="fas fa-user-check"></i></div>
        <div class="metric-info">
          <h4>អត្រាវត្តមានថ្ងៃនេះ</h4>
          <h3>96.8%</h3>
        </div>
      </div>
      <div class="metric-card">
        <div class="metric-icon red"><i class="fas fa-award"></i></div>
        <div class="metric-info">
          <h4>អត្រាប្រឡងជាប់</h4>
          <h3>${data.info.passRate}</h3>
        </div>
      </div>
    </div>

    <!-- Student List Quick View Table -->
    <div class="table-card">
      <div class="table-header-bar">
        <h3>បញ្ជីឈ្មោះសិស្សានុសិស្សថ្មីៗ</h3>
        <button class="btn btn-secondary btn-sm" onclick="switchPortalTab(this, 'students')">មើលទាំងអស់</button>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>អត្តលេខ (ID)</th>
              <th>ឈ្មោះសិស្ស</th>
              <th>ភេទ</th>
              <th>កម្រិតថ្នាក់</th>
              <th>ឈ្មោះអាណាព្យាបាល</th>
              <th>លេខទូរស័ព្ទ</th>
              <th>ថ្លៃសិក្សា</th>
            </tr>
          </thead>
          <tbody>
            ${data.students.map(s => `
              <tr>
                <td><strong>${s.id}</strong></td>
                <td>${s.name}</td>
                <td>${s.gender}</td>
                <td>${s.grade}</td>
                <td>${s.parentName}</td>
                <td>${s.parentPhone}</td>
                <td><span class="status-pill ${s.feeStatus === 'បានបង់' ? 'status-paid' : 'status-pending'}">${s.feeStatus}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderStudentsTab() {
  const students = window.SchoolData.students;
  return `
    <div class="portal-header">
      <div class="portal-title">
        <h2>ប្រព័ន្ធគ្រប់គ្រងសិស្សានុសិស្ស (Student Management)</h2>
        <p>រក្សាទុក បន្ថែម កែប្រែ និងពិនិត្យទិន្នន័យសិស្ស</p>
      </div>
      <button class="btn btn-primary" onclick="showAddStudentModal()"><i class="fas fa-plus"></i> បន្ថែមសិស្សថ្មី</button>
    </div>

    <div class="table-card">
      <div class="table-header-bar">
        <h3>ទិន្នន័យសិស្សទាំងអស់ (${students.length} នាក់)</h3>
        <input type="text" class="form-control" style="width:250px;" placeholder="ស្វែងរកតាមឈ្មោះ/អត្តលេខ..." oninput="filterStudentTable(this.value)">
      </div>
      <div class="table-responsive">
        <table class="data-table" id="studentsTable">
          <thead>
            <tr>
              <th>អត្តលេខ</th>
              <th>ឈ្មោះសិស្ស</th>
              <th>ភេទ</th>
              <th>ថ្នាក់សិក្សា</th>
              <th>អាណាព្យាបាល</th>
              <th>លេខទូរស័ព្ទ</th>
              <th>អត្រាវត្តមាន</th>
              <th>សកម្មភាព</th>
            </tr>
          </thead>
          <tbody>
            ${students.map(s => `
              <tr>
                <td><strong>${s.id}</strong></td>
                <td>${s.name}</td>
                <td>${s.gender}</td>
                <td>${s.grade}</td>
                <td>${s.parentName}</td>
                <td>${s.parentPhone}</td>
                <td><strong style="color:var(--primary-blue);">${s.attendanceRate}%</strong></td>
                <td>
                  <button class="btn btn-secondary" style="padding:4px 10px; font-size:0.8rem;" onclick="alert('កែប្រែទិន្នន័យ ${s.name}')"><i class="fas fa-edit"></i></button>
                  <button class="btn btn-outline" style="padding:4px 10px; font-size:0.8rem; color:var(--accent-red); border-color:var(--accent-red);" onclick="deleteStudent('${s.id}')"><i class="fas fa-trash"></i></button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAttendanceTab() {
  const logs = window.SchoolData.attendanceLogs;
  return `
    <div class="portal-header">
      <div class="portal-title">
        <h2>ប្រព័ន្ធគ្រប់គ្រងវត្តមាន (Attendance Management)</h2>
        <p>ស្រង់វត្តមានសិស្សប្រចាំថ្ងៃ និងពិនិត្យប្រវត្តវត្តមាន</p>
      </div>
      ${currentUser.role !== 'student' ? '<button class="btn btn-primary" onclick="markAttendancePrompt()"><i class="fas fa-check-circle"></i> ស្រង់វត្តមានថ្ងៃនេះ</button>' : ''}
    </div>

    <div class="table-card">
      <div class="table-header-bar">
        <h3>កំណត់ត្រាវត្តមានសិស្សថ្ងៃនេះ (${new Date().toLocaleDateString('km-KH')})</h3>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>កាលបរិច្ឆេទ</th>
              <th>អត្តលេខ</th>
              <th>ឈ្មោះសិស្ស</th>
              <th>កម្រិតថ្នាក់</th>
              <th>ស្ថានភាពវត្តមាន</th>
              <th>មូលហេតុ/ចំណាំ</th>
            </tr>
          </thead>
          <tbody>
            ${logs.map(l => `
              <tr>
                <td>${l.date}</td>
                <td><strong>${l.studentId}</strong></td>
                <td>${l.studentName}</td>
                <td>${l.grade}</td>
                <td>
                  <span class="status-pill ${l.status === 'វត្តមាន' ? 'status-present' : (l.status === 'ច្បាប់' ? 'status-permission' : 'status-absent')}">
                    ${l.status}
                  </span>
                </td>
                <td>${l.note}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderGradesTab() {
  const grades = window.SchoolData.grades;
  return `
    <div class="portal-header">
      <div class="portal-title">
        <h2>ប្រព័ន្ធមើល និងបញ្ចូលលទ្ធផលសិក្សា (Online Gradebook)</h2>
        <p>ពិនិត្យពិន្ទុ ចាត់ថ្នាក់ និងទាញយកប័ណ្ណសរសើរ/សៀវភៅតាមដាន</p>
      </div>
      ${currentUser.role === 'teacher' || currentUser.role === 'admin' ? '<button class="btn btn-primary" onclick="addGradePrompt()"><i class="fas fa-pen"></i> បញ្ចូលពិន្ទុថ្មី</button>' : ''}
    </div>

    <div class="table-card">
      <div class="table-header-bar">
        <h3>លទ្ធផលការប្រឡងឆមាសទី១ ឆ្នាំសិក្សា ២០២៦</h3>
        <button class="btn btn-secondary" onclick="window.print()"><i class="fas fa-print"></i> បោះពុម្ពប័ណ្ណពិន្ទុ</button>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>អត្តលេខ</th>
              <th>ឈ្មោះសិស្ស</th>
              <th>អក្សរសាស្ត្រខ្មែរ</th>
              <th>គណិតវិទ្យា</th>
              <th>វិទ្យាសាស្ត្រ</th>
              <th>សិក្សាសង្គម</th>
              <th>ភាសាអង់គ្លេស</th>
              <th>ចំណាត់ថ្នាក់</th>
              <th>លទ្ធផលវាយតម្លៃ</th>
            </tr>
          </thead>
          <tbody>
            ${grades.map(g => `
              <tr>
                <td><strong>${g.studentId}</strong></td>
                <td><strong>${g.studentName}</strong></td>
                <td>${g.khmer}</td>
                <td>${g.math}</td>
                <td>${g.science}</td>
                <td>${g.social}</td>
                <td>${g.english}</td>
                <td><span class="badge badge-gold">លេខ ${g.rank}</span></td>
                <td><strong style="color:var(--accent-green);">${g.result}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderFeesTab() {
  const fees = window.SchoolData.fees;
  return `
    <div class="portal-header">
      <div class="portal-title">
        <h2>ប្រព័ន្ធគ្រប់គ្រងការបង់ថ្លៃសិក្សា (Tuition Fee Management)</h2>
        <p>តាមដានវិក្កយបត្រ ស្ថានភាពបង់ប្រាក់ និងចេញបង្កាន់ដៃ</p>
      </div>
      ${currentUser.role === 'admin' ? '<button class="btn btn-primary" onclick="issueFeePrompt()"><i class="fas fa-file-invoice-dollar"></i> ចេញបង្កាន់ដៃថ្មី</button>' : ''}
    </div>

    <div class="table-card">
      <div class="table-header-bar">
        <h3>ប្រវត្តិនៃការបង់ថ្លៃសិក្សា</h3>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>លេខបង្កាន់ដៃ</th>
              <th>អត្តលេខ</th>
              <th>ឈ្មោះសិស្ស</th>
              <th>ចំនួនទឹកប្រាក់</th>
              <th>ឆមាស</th>
              <th>កាលបរិច្ឆេទ</th>
              <th>ស្ថានភាព</th>
              <th>សកម្មភាព</th>
            </tr>
          </thead>
          <tbody>
            ${fees.map(f => `
              <tr>
                <td><strong>${f.receiptNo}</strong></td>
                <td>${f.studentId}</td>
                <td>${f.studentName}</td>
                <td><strong>${f.amount}</strong></td>
                <td>${f.term}</td>
                <td>${f.date}</td>
                <td><span class="status-pill ${f.status === 'បានបង់' ? 'status-paid' : 'status-pending'}">${f.status}</span></td>
                <td><button class="btn btn-secondary" style="padding:4px 10px; font-size:0.8rem;" onclick="alert('ទាញយកបង្កាន់ដៃ ${f.receiptNo}')"><i class="fas fa-download"></i> បង្កាន់ដៃ</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderLibraryTab() {
  const books = window.SchoolData.libraryBooks;
  return `
    <div class="portal-header">
      <div class="portal-title">
        <h2>ប្រព័ន្ធគ្រប់គ្រងបណ្ណាល័យ (School Library Management)</h2>
        <p>បញ្ជីសៀវភៅ ចំនួនដែលមាន និងការខ្ចី-សង</p>
      </div>
    </div>

    <div class="table-card">
      <div class="table-header-bar">
        <h3>បញ្ជីសៀវភៅបណ្ណាល័យសាលា</h3>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>កូដសៀវភៅ</th>
              <th>ចំណងជើងសៀវភៅ</th>
              <th>ប្រភេទ</th>
              <th>អ្នកនិពន្ធ</th>
              <th>ចំនួនសរុប</th>
              <th>អាចខ្ចីបាន</th>
              <th>សកម្មភាព</th>
            </tr>
          </thead>
          <tbody>
            ${books.map(b => `
              <tr>
                <td><strong>${b.id}</strong></td>
                <td><strong>${b.title}</strong></td>
                <td><span class="badge badge-blue">${b.category}</span></td>
                <td>${b.author}</td>
                <td>${b.qty} ក្បាល</td>
                <td><strong style="color:var(--accent-green);">${b.available} ក្បាល</strong></td>
                <td><button class="btn btn-primary" style="padding:4px 10px; font-size:0.8rem;" onclick="alert('ស្នើសុំខ្ចីសៀវភៅ ${b.title}')">ស្នើសុំខ្ចី</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderScheduleTab() {
  const sched = window.SchoolData.schedule;
  return `
    <div class="portal-header">
      <div class="portal-title">
        <h2>កាលវិភាគសិក្សាប្រចាំសប្ដាហ៍ (Class Schedule)</h2>
        <p>កាលវិភាគបង្រៀន និងរៀនសម្រាប់ថ្នាក់ទី៦ ក</p>
      </div>
    </div>

    <div class="timetable-grid">
      ${sched.map(s => `
        <div class="timetable-col">
          <div class="timetable-day-header">${s.day}</div>
          <div class="time-slot-card">
            <h5>ម៉ោង ១: ${s.period1}</h5>
            <p>07:00 - 07:50 AM</p>
          </div>
          <div class="time-slot-card">
            <h5>ម៉ោង ២: ${s.period2}</h5>
            <p>08:00 - 08:50 AM</p>
          </div>
          <div class="time-slot-card">
            <h5>ម៉ោង ៣: ${s.period3}</h5>
            <p>09:10 - 10:00 AM</p>
          </div>
          <div class="time-slot-card">
            <h5>ម៉ោង ៤: ${s.period4}</h5>
            <p>10:10 - 11:00 AM</p>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

/* --- Action Prompts --- */
function showAddStudentModal() {
  const name = prompt("បញ្ចូលឈ្មោះសិស្សថ្មី៖");
  if (!name) return;
  const grade = prompt("បញ្ចូលថ្នាក់សិក្សា (ឧទាហរណ៍៖ ថ្នាក់ទី៦ ក)៖", "ថ្នាក់ទី៦ ក");
  const parent = prompt("បញ្ចូលឈ្មោះអាណាព្យាបាល៖");

  const newStudent = {
    id: "ST00" + (window.SchoolData.students.length + 1),
    name: name,
    gender: "ប្រុស",
    grade: grade || "ថ្នាក់ទី៦ ក",
    parentName: parent || "អាណាព្យាបាល",
    parentPhone: "012 000 999",
    status: "សកម្ម",
    attendanceRate: 100,
    feeStatus: "ជំពាក់"
  };

  window.SchoolData.students.push(newStudent);
  alert(`បានបន្ថែមសិស្ស "${name}" ដោយជោគជ័យ!`);
  renderPortalMain('students');
}

function deleteStudent(id) {
  if (confirm(`តើអ្នកពិតជាចង់លុបទិន្នន័យសិស្សអត្តលេខ ${id} ឬ?`)) {
    window.SchoolData.students = window.SchoolData.students.filter(s => s.id !== id);
    renderPortalMain('students');
  }
}

function markAttendancePrompt() {
  alert("ប្រព័ន្ធបានស្រង់វត្តមានសិស្សទាំងអស់ប្រចាំថ្ងៃនេះរួចរាល់ដោយជោគជ័យ!");
  renderPortalMain('attendance');
}

function logoutPortal() {
  currentUser = null;
  const portalSection = document.getElementById('portalSection');
  if (portalSection) portalSection.style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* --- REST API Simulator --- */
window.fetchSchoolAPI = function(endpoint, method = 'GET', data = null) {
  console.log(`[REST API Call] ${method} ${endpoint}`);
  return new Promise((resolve) => {
    setTimeout(() => {
      if (endpoint === '/api/v1/students') {
        resolve({ status: 200, data: window.SchoolData.students });
      } else if (endpoint === '/api/v1/attendance') {
        resolve({ status: 200, data: window.SchoolData.attendanceLogs });
      } else if (endpoint === '/api/v1/grades') {
        resolve({ status: 200, data: window.SchoolData.grades });
      } else {
        resolve({ status: 200, data: window.SchoolData.info });
      }
    }, 200);
  });
};
