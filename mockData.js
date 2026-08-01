/* ==========================================================================
   សាលាបឋមសិក្សាគំរូស្រុក - Mock Data Store (js/mockData.js)
   Database simulation for Students, Teachers, Grades, Attendance, Library, Fees
   ========================================================================== */

const SchoolData = {
  info: {
    name: "សាលាបឋមសិក្សាគំរូស្រុក",
    principal: "ដៀប វិចិត្រតារា",
    principalTitle: "នាយកសាលាបឋមសិក្សាគំរូស្រុក",
    phone: "012 963 008",
    email: "info@komrou-primary.edu.kh",
    address: "ផ្លូវជាតិលេខ ៥ ឃុំគំរូ ស្រុកគំរូ ខេត្តបាត់ដំបង",
    established: "1995",
    totalStudents: 680,
    totalTeachers: 32,
    passRate: "99.2%",
    classrooms: 24
  },

  slides: [
    {
      id: 1,
      image: "assets/images/hero_banner_1.png",
      badge: "ស្វាគមន៍មកកាន់ឆ្នាំសិក្សាថ្មី",
      title: "សាលាបឋមសិក្សាគំរូស្រុក - បណ្ដុះបណ្ដាលទំពាំងស្នងឫស្សី",
      desc: "ផ្ដល់នូវការអប់រំប្រកបដោយគុណភាព សីលធម៌ គុណធម៌ និងបំណិនជីវិតសម្រាប់កុមារគ្រប់រូប"
    },
    {
      id: 2,
      image: "assets/images/activity_classroom.png",
      badge: "បច្ចេកវិទ្យា & ឌីជីថល",
      title: "បន្ទប់កុំព្យូទ័រ និងបណ្ណាល័យឌីជីថលទំនើប",
      desc: "បំពាក់ឧបករណ៍សិក្សាទំនើប ដើម្បីឱ្យសិស្សានុសិស្សដើរទាន់សម័យកាលបច្ចេកវិទ្យា"
    }
  ],

  news: [
    {
      id: 1,
      title: "ពិធីបើកបវេសនកាលឆ្នាំសិក្សាថ្មី និងការចែកប័ណ្ណសរសើរ",
      date: "១៥ សីហា ២០២៦",
      category: "ព្រឹត្តិការណ៍",
      image: "assets/images/activity_classroom.png",
      excerpt: "សាលាបឋមសិក្សាគំរូស្រុកបានរៀបចំពិធីបើកបវេសនកាលឆ្នាំសិក្សាថ្មី ក្រោមអធិបតីភាពលោកនាយក ដៀប វិចិត្រតារា។"
    },
    {
      id: 2,
      title: "ការប្រឡងជ្រើសរើសសិស្សពូកែផ្នែកអក្សរសាស្ត្រខ្មែរ និងគណិតវិទ្យា",
      date: "១០ សីហា ២០២៦",
      category: "ការសិក្សា",
      image: "assets/images/hero_banner_1.png",
      excerpt: "ការប្រឡងប្រជែងសមត្ថភាពសិស្សថ្នាក់ទី៤ ដល់ទី៦ ដើម្បីជ្រើសរើសតំណាងសិស្សពូកែប្រចាំស្រុក។"
    },
    {
      id: 3,
      title: "សកម្មភាពដាំដើមឈើ និងសម្អាតបរិស្ថានសាលារៀន",
      date: "០៥ សីហា ២០២៦",
      category: "បរិស្ថាន",
      image: "assets/images/hero_banner_1.png",
      excerpt: "លោកគ្រូ អ្នកគ្រូ និងសិស្សានុសិស្សបានរួមគ្នាតាក់តែងសួនច្បារ និងដាំដើមឈើដើម្បីបៃតងសាលារៀន។"
    }
  ],

  programs: [
    {
      id: 1,
      title: "កម្មវិធីសិក្សាមូលដ្ឋាន (ថ្នាក់ទី១-ទី៦)",
      desc: "ផ្តោតលើភាសាខ្មែរ គណិតវិទ្យា វិទ្យាសាស្ត្រ និងសិក្សាសង្គម ស្របតាមកម្មវិធីសិក្សារបស់ក្រសួងអប់រំ។",
      icon: "fa-book-open"
    },
    {
      id: 2,
      title: "ថ្នាក់កុំព្យូទ័រ និងបច្ចេកវិទ្យា",
      desc: "បណ្តុះបណ្តាលមូលដ្ឋានគ្រឹះកុំព្យូទ័រ ការប្រើប្រាស់អ៊ីនធឺណិត និងបច្ចេកវិទ្យាឌីជីថលសុវត្ថិភាព។",
      icon: "fa-laptop-code"
    },
    {
      id: 3,
      title: "ភាសាអង់គ្លេសបឋម",
      desc: "ពង្រឹងសមត្ថភាពស្តាប់ និយាយ អាន និងសរសេរភាសាអង់គ្លេសជាមួយគ្រូមានបទពិសោធន៍។",
      icon: "fa-language"
    },
    {
      id: 4,
      title: "សិល្បៈ កីឡា និងបំណិនជីវិត",
      desc: "គំនូរ របាំប្រពៃណី បាល់ទាត់ បាល់ទះ និងការងារសហគមន៍ ដើម្បីសុខភាពមាំមួន និងស្មារតីសាមគ្គី។",
      icon: "fa-palette"
    }
  ],

  teachers: [
    { id: "T001", name: "ដៀប វិចិត្រតារា", role: "នាយកសាលា", grade: "គ្រប់គ្រងទូទៅ", phone: "012 963 008", email: "vichetdara@komrou.edu.kh" },
    { id: "T002", name: "សុខ ចាន់ថន", role: "គ្រូបន្ទុកថ្នាក់", grade: "ថ្នាក់ទី៦ ក", phone: "012 111 222", email: "chanthon@komrou.edu.kh" },
    { id: "T003", name: "គង់ សុភ័ក្រ", role: "គ្រូបង្រៀនគណិតវិទ្យា", grade: "ថ្នាក់ទី៥-ទី៦", phone: "017 333 444", email: "sopheak@komrou.edu.kh" },
    { id: "T004", name: "ចាន់ សុភាព", role: "គ្រូបង្រៀនភាសាអង់គ្លេស", grade: "ថ្នាក់ទី៤-ទី៦", phone: "092 555 666", email: "sopheap@komrou.edu.kh" },
    { id: "T005", name: "មាស ប៊ុនធឿន", role: "គ្រូបន្ទុកថ្នាក់", grade: "ថ្នាក់ទី១ ក", phone: "088 777 888", email: "bunthoeun@komrou.edu.kh" }
  ],

  students: [
    { id: "ST001", name: "សុខ វិឆៃ", gender: "ប្រុស", grade: "ថ្នាក់ទី៦ ក", parentName: "សុខ វិបុល", parentPhone: "012 888 999", status: "សកម្ម", attendanceRate: 98, feeStatus: "បានបង់" },
    { id: "ST002", name: "ចាន់ ស្រីនាង", gender: "ស្រី", grade: "ថ្នាក់ទី៦ ក", parentName: "ចាន់ សារ៉ាត់", parentPhone: "016 777 111", status: "សកម្ម", attendanceRate: 96, feeStatus: "បានបង់" },
    { id: "ST003", name: "គង់ មករា", gender: "ប្រុស", grade: "ថ្នាក់ទី៥ ខ", parentName: "គង់ សម្បត្តិ", parentPhone: "097 222 333", status: "សកម្ម", attendanceRate: 92, feeStatus: "ជំពាក់" },
    { id: "ST004", name: "លី ដាលីន", gender: "ស្រី", grade: "ថ្នាក់ទី៦ ក", parentName: "លី សុខាត", parentPhone: "011 444 555", status: "សកម្ម", attendanceRate: 100, feeStatus: "បានបង់" },
    { id: "ST005", name: "មាស កក្កដា", gender: "ប្រុស", grade: "ថ្នាក់ទី៤ ក", parentName: "មាស ពិសិដ្ឋ", parentPhone: "077 666 777", status: "សកម្ម", attendanceRate: 94, feeStatus: "បានបង់" },
    { id: "ST006", name: "ហេង រចនា", gender: "ស្រី", grade: "ថ្នាក់ទី៣ ខ", parentName: "ហេង សុវណ្ណ", parentPhone: "085 999 000", status: "សកម្ម", attendanceRate: 95, feeStatus: "ជំពាក់" }
  ],

  grades: [
    { studentId: "ST001", studentName: "សុខ វិឆៃ", khmer: 95, math: 92, science: 90, social: 88, english: 94, rank: 1, result: "ជាប់លំដាប់ឆ្នើម" },
    { studentId: "ST002", studentName: "ចាន់ ស្រីនាង", khmer: 90, math: 88, science: 92, social: 86, english: 90, rank: 2, result: "ជាប់លំដាប់ល្អណាស់" },
    { studentId: "ST004", studentName: "លី ដាលីន", khmer: 88, math: 90, science: 89, social: 85, english: 92, rank: 3, result: "ជាប់លំដាប់ល្អ" }
  ],

  attendanceLogs: [
    { date: "2026-08-01", studentId: "ST001", studentName: "សុខ វិឆៃ", grade: "ថ្នាក់ទី៦ ក", status: "វត្តមាន", note: "-" },
    { date: "2026-08-01", studentId: "ST002", studentName: "ចាន់ ស្រីនាង", grade: "ថ្នាក់ទី៦ ក", status: "វត្តមាន", note: "-" },
    { date: "2026-08-01", studentId: "ST003", studentName: "គង់ មករា", grade: "ថ្នាក់ទី៥ ខ", status: "ច្បាប់", note: "គ្រុនក្តៅ" },
    { date: "2026-08-01", studentId: "ST004", studentName: "លី ដាលីន", grade: "ថ្នាក់ទី៦ ក", status: "វត្តមាន", note: "-" },
    { date: "2026-08-01", studentId: "ST005", studentName: "មាស កក្កដា", grade: "ថ្នាក់ទី៤ ក", status: "អវត្តមាន", note: "គ្មានច្បាប់" }
  ],

  schedule: [
    { day: "ច័ន្ទ", period1: "ភាសាខ្មែរ", period2: "គណិតវិទ្យា", period3: "វិទ្យាសាស្ត្រ", period4: "ភាសាអង់គ្លេស" },
    { day: "អង្គារ", period1: "គណិតវិទ្យា", period2: "ភាសាខ្មែរ", period3: "សិក្សាសង្គម", period4: "កុំព្យូទ័រ" },
    { day: "ពុធ", period1: "ភាសាខ្មែរ", period2: "វិទ្យាសាស្ត្រ", period3: "គណិតវិទ្យា", period4: "សិល្បៈ" },
    { day: "ព្រហស្បតិ៍", period1: "សិក្សាសង្គម", period2: "ភាសាខ្មែរ", period3: "ភាសាអង់គ្លេស", period4: "គណិតវិទ្យា" },
    { day: "សុក្រ", period1: "គណិតវិទ្យា", period2: "ភាសាខ្មែរ", period3: "កីឡា", period4: "បំណិនជីវិត" }
  ],

  libraryBooks: [
    { id: "B001", title: "រឿងព្រេងខ្មែរភាគ ១", category: "អក្សរសាស្ត្រ", author: "ពុទ្ធសាសនបណ្ឌិត្យ", qty: 15, available: 12 },
    { id: "B002", title: "មូលដ្ឋានគ្រឹះគណិតវិទ្យាកុមារ", category: "វិទ្យាសាស្ត្រ", author: "ក្រសួងអប់រំ", qty: 20, available: 18 },
    { id: "B003", title: "ការប្រើប្រាស់កុំព្យូទ័របឋម", category: "បច្ចេកវិទ្យា", author: "ដៀប វិចិត្រតារា", qty: 10, available: 7 },
    { id: "B004", title: "English for Kids Step 1", category: "ភាសាបរទេស", author: "Oxford Press", qty: 25, available: 20 }
  ],

  fees: [
    { receiptNo: "REC-2026-001", studentId: "ST001", studentName: "សុខ វិឆៃ", amount: "$50", term: "ឆមាសទី១", date: "01-08-2026", status: "បានបង់" },
    { receiptNo: "REC-2026-002", studentId: "ST002", studentName: "ចាន់ ស្រីនាង", amount: "$50", term: "ឆមាសទី១", date: "01-08-2026", status: "បានបង់" },
    { receiptNo: "REC-2026-003", studentId: "ST003", studentName: "គង់ មករា", amount: "$50", term: "ឆមាសទី១", date: "01-08-2026", status: "ជំពាក់" }
  ],

  gallery: [
    { id: 1, title: "សកម្មភាពរៀនកុំព្យូទ័រ", cat: "study", img: "assets/images/activity_classroom.png" },
    { id: 2, title: "ទិដ្ឋភាពសាលារៀន", cat: "campus", img: "assets/images/hero_banner_1.png" },
    { id: 3, title: "លោកនាយក ដៀប វិចិត្រតារា និងលោកគ្រូអ្នកគ្រូ", cat: "staff", img: "assets/images/principal_photo.png" },
    { id: 4, title: "សកម្មភាពកីឡាសិស្ស", cat: "sports", img: "assets/images/activity_classroom.png" }
  ]
};

// Expose to window for client app access
window.SchoolData = SchoolData;
