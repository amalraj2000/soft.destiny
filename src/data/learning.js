// Internships + academic projects. Edit plans, prices and project ideas here.

export const internshipPlans = [
  { id: '1m', months: 1, label: '1 Month', price: 5000, blurb: 'A focused month to learn one stack and build a real project.' },
  { id: '2m', months: 2, label: '2 Months', price: 10000, blurb: 'Go deeper: more features, cleaner code, a stronger project.' },
  { id: '3m', months: 3, label: '3 Months', price: 15000, blurb: 'A full internship: build, polish and present a complete project.' },
]

// accent = tailwind-free hex colours used for the preview artwork
export const techs = [
  { id: 'django', name: 'Python Django', short: 'Django', accent: '#44b78b', tags: ['Python', 'Django', 'SQLite / MySQL'] },
  { id: 'mern', name: 'MERN Stack', short: 'MERN', accent: '#61dafb', tags: ['MongoDB', 'Express', 'React', 'Node.js'] },
  { id: 'nextjs', name: 'Next.js', short: 'Next.js', accent: '#e8e8e8', tags: ['Next.js', 'React', 'Node.js'] },
  { id: 'laravel', name: 'PHP Laravel', short: 'Laravel', accent: '#ff5a4d', tags: ['PHP', 'Laravel', 'MySQL'] },
]

// kind: 'mini' | 'main' (academic projects) | 'internship' (built during an internship)
// These are sample project ideas. The final scope is agreed with you.
export const projects = [
  // ---- Python Django ----
  { id: 'dj-attendance', tech: 'django', kind: 'mini', title: 'Student Attendance Tracker', summary: 'Teachers mark daily attendance; students and admins see percentages and monthly reports.',
    features: ['Admin, teacher and student logins', 'Mark attendance per class and date', 'Attendance percentage per student', 'Monthly report with CSV export'], stack: ['Python', 'Django', 'SQLite', 'Bootstrap'] },
  { id: 'dj-quiz', tech: 'django', kind: 'mini', title: 'Online Quiz Portal', summary: 'Create quizzes, attempt them with a timer and see scores and leaderboards instantly.',
    features: ['Quiz and question management', 'Timed attempts with auto-submit', 'Instant score and answer review', 'Leaderboard'], stack: ['Python', 'Django', 'SQLite', 'JavaScript'] },
  { id: 'dj-hospital', tech: 'django', kind: 'main', title: 'Hospital Appointment System', summary: 'Patients book doctors, doctors manage schedules and prescriptions, admins oversee everything.',
    features: ['Role-based access: admin, doctor, patient', 'Slot-based appointment booking', 'Prescription records with PDF download', 'Admin dashboard with reports'], stack: ['Python', 'Django', 'MySQL', 'Bootstrap'] },
  { id: 'dj-inventory', tech: 'django', kind: 'internship', title: 'Inventory & Billing System', summary: 'Track stock, create GST-style invoices and see sales summaries for a small shop.',
    features: ['Products, categories and stock levels', 'Create and print invoices', 'Low-stock alerts', 'Daily and monthly sales summary'], stack: ['Python', 'Django', 'MySQL'] },

  // ---- MERN ----
  { id: 'mern-tasks', tech: 'mern', kind: 'mini', title: 'Kanban Task Manager', summary: 'Drag and drop tasks across To do, Doing and Done boards with user accounts.',
    features: ['Sign up and login with JWT', 'Boards with drag-and-drop cards', 'Due dates and labels', 'Responsive React UI'], stack: ['MongoDB', 'Express', 'React', 'Node.js'] },
  { id: 'mern-expense', tech: 'mern', kind: 'mini', title: 'Expense Tracker', summary: 'Record income and expenses and see category-wise charts for any month.',
    features: ['Add, edit and delete transactions', 'Category-wise charts', 'Monthly filters', 'Secure user accounts'], stack: ['MongoDB', 'Express', 'React', 'Node.js'] },
  { id: 'mern-chat', tech: 'mern', kind: 'main', title: 'Real-time Chat Application', summary: 'One-to-one and group chat with online status, built on WebSockets.',
    features: ['Live messaging with Socket.io', 'Group and private chats', 'Online / typing indicators', 'Image sharing'], stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io'] },
  { id: 'mern-jobs', tech: 'mern', kind: 'internship', title: 'Job Portal', summary: 'Employers post jobs, candidates search and apply, admins moderate listings.',
    features: ['Employer and candidate roles', 'Search and filter jobs', 'Apply with resume upload', 'Admin moderation panel'], stack: ['MongoDB', 'Express', 'React', 'Node.js'] },

  // ---- Next.js ----
  { id: 'next-portfolio', tech: 'nextjs', kind: 'mini', title: 'Portfolio & Blog', summary: 'A fast personal site with a blog, project showcase and contact form.',
    features: ['Static pages with great SEO', 'Markdown blog posts', 'Project gallery', 'Contact form'], stack: ['Next.js', 'React', 'Tailwind CSS'] },
  { id: 'next-weather', tech: 'nextjs', kind: 'mini', title: 'Weather Dashboard', summary: 'Search any city and see the current weather and a multi-day forecast.',
    features: ['City search with API data', 'Current and 5-day forecast', 'Saved favourite cities', 'Server-side data fetching'], stack: ['Next.js', 'React', 'REST API'] },
  { id: 'next-store', tech: 'nextjs', kind: 'main', title: 'E-commerce Storefront', summary: 'Product catalogue, cart, checkout flow and an admin area to manage products.',
    features: ['Product listing and detail pages', 'Cart and checkout', 'Admin product management', 'SEO-friendly pages'], stack: ['Next.js', 'React', 'Node.js', 'MongoDB'] },
  { id: 'next-site', tech: 'nextjs', kind: 'internship', title: 'Business Website with CMS', summary: 'A complete business website where the owner edits content from an admin panel.',
    features: ['Multi-page marketing site', 'Admin panel to edit content', 'Contact and enquiry form', 'Deployed online'], stack: ['Next.js', 'React', 'Node.js'] },

  // ---- PHP Laravel ----
  { id: 'lv-library', tech: 'laravel', kind: 'mini', title: 'Library Management System', summary: 'Manage books, members and issue / return records with fine calculation.',
    features: ['Book and member management', 'Issue and return tracking', 'Automatic fine calculation', 'Search and reports'], stack: ['PHP', 'Laravel', 'MySQL', 'Blade'] },
  { id: 'lv-blood', tech: 'laravel', kind: 'mini', title: 'Blood Donor Finder', summary: 'Search donors by blood group and location, and request blood in an emergency.',
    features: ['Donor registration', 'Search by group and place', 'Request management', 'Admin approval'], stack: ['PHP', 'Laravel', 'MySQL'] },
  { id: 'lv-hotel', tech: 'laravel', kind: 'main', title: 'Hotel Booking System', summary: 'Guests browse rooms and book dates; staff manage rooms, bookings and payments.',
    features: ['Room listing with availability', 'Date-based booking', 'Staff and admin panels', 'Booking invoices'], stack: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'] },
  { id: 'lv-sms', tech: 'laravel', kind: 'internship', title: 'Student Management System', summary: 'Manage students, courses, marks and results for a small institute.',
    features: ['Student and course records', 'Marks entry and result sheets', 'Role-based access', 'Printable reports'], stack: ['PHP', 'Laravel', 'MySQL'] },
]

export const kindLabel = { mini: 'Mini project', main: 'Main project', internship: 'Internship project' }
export const rupees = (n) => '₹' + n.toLocaleString('en-IN')
