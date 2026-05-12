import db from "./database.js";
import bcrypt from "npm:bcryptjs";

async function seed() {
  console.log("Seeding database...");

  // --- Admin user ---
  const passwordHash = await bcrypt.hash("admin123", 10);
  db.exec(`DELETE FROM users`);
  db.prepare(`INSERT OR IGNORE INTO users (username, password_hash, role) VALUES (?, ?, ?)`)
    .run("admin", passwordHash, "admin");
  console.log("Admin user created (username: admin, password: admin123)");

  // --- Staff ---
  db.exec(`DELETE FROM staff`);
  const staffMembers = [
    ["Dr. Alice Johnson", "a.johnson@university.ac.uk", "Programme leader specialising in Software Engineering.", "/static/images/staff1.jpg"],
    ["Dr. Bob Smith",     "b.smith@university.ac.uk",   "Expert in Cybersecurity and Network Systems.",           "/static/images/staff2.jpg"],
    ["Dr. Carol White",   "c.white@university.ac.uk",   "Research lead in Artificial Intelligence and ML.",       "/static/images/staff3.jpg"],
    ["Dr. David Brown",   "d.brown@university.ac.uk",   "Specialist in Data Science and Big Data Analytics.",     "/static/images/staff4.jpg"],
    ["Dr. Emma Davis",    "e.davis@university.ac.uk",   "Expert in Human-Computer Interaction and UX Design.",   "/static/images/staff5.jpg"],
    ["Prof. James Lee",   "j.lee@university.ac.uk",     "Professor of Computer Science and Systems Design.",     "/static/images/staff6.jpg"],
  ];
  const staffInsert = db.prepare(`INSERT INTO staff (name, email, bio, image_url) VALUES (?, ?, ?, ?)`);
  for (const s of staffMembers) staffInsert.run(...s);
  console.log("Staff seeded");

  // --- Programmes ---
  db.exec(`DELETE FROM programmes`);
  const programmes = [
    ["BSc Computer Science",        "bsc-computer-science",        "Undergraduate", "A comprehensive programme covering software development, algorithms, and system design.", "/static/images/prog1.jpg", 3, 1, 1],
    ["BSc Cybersecurity",           "bsc-cybersecurity",           "Undergraduate", "Develop skills to protect systems, networks and data from digital attacks.",             "/static/images/prog2.jpg", 3, 1, 2],
    ["BSc Artificial Intelligence", "bsc-artificial-intelligence", "Undergraduate", "Explore machine learning, neural networks, and intelligent system design.",              "/static/images/prog3.jpg", 3, 1, 3],
    ["MSc Data Science",            "msc-data-science",            "Postgraduate",  "Advanced study of data analysis, statistical modelling, and big data technologies.",    "/static/images/prog4.jpg", 1, 1, 4],
    ["MSc Cybersecurity",           "msc-cybersecurity",           "Postgraduate",  "Postgraduate training in advanced security concepts and ethical hacking.",              "/static/images/prog5.jpg", 1, 1, 2],
    ["MSc Artificial Intelligence", "msc-artificial-intelligence", "Postgraduate",  "Deep dive into AI research, advanced ML techniques and applications.",                  "/static/images/prog6.jpg", 1, 0, 3],
    ["BSc Software Engineering",    "bsc-software-engineering",    "Undergraduate", "Learn to design, build and maintain large-scale software systems.",                     "/static/images/prog7.jpg", 3, 1, 1],
    ["BSc Data Science",            "bsc-data-science",            "Undergraduate", "Undergraduate introduction to data analysis, Python, statistics, and visualisation.",   "/static/images/prog8.jpg", 3, 1, 4],
  ];
  const progInsert = db.prepare(`
    INSERT INTO programmes (title, slug, level, description, image_url, duration_years, published, programme_leader_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const p of programmes) progInsert.run(...p);
  console.log("Programmes seeded");

  // --- Modules (with code column) ---
  db.exec(`DELETE FROM programme_modules`);
  db.exec(`DELETE FROM modules`);
  const modules = [
    // Year 1
    ["Introduction to Programming",    "CS101", "Fundamentals of programming using Python.",                       1, 20, 1],
    ["Mathematics for Computing",      "CS102", "Discrete maths, logic, and statistics for CS students.",         1, 20, 6],
    ["Web Technologies",               "CS103", "HTML, CSS, JavaScript and modern web frameworks.",               1, 20, 5],
    ["Computer Systems",               "CS104", "Architecture, operating systems, and low-level programming.",    1, 20, 6],
    ["Introduction to Cybersecurity",  "CY101", "Overview of threats, vulnerabilities and protective measures.",  1, 20, 2],
    ["Data Fundamentals",              "DS101", "Introduction to data types, databases, and SQL.",                 1, 20, 4],
    // Year 2
    ["Algorithms & Data Structures",   "CS201", "Searching, sorting, trees, graphs, and complexity.",             2, 20, 1],
    ["Database Systems",               "CS202", "Relational databases, SQL, NoSQL and data modelling.",           2, 20, 4],
    ["Software Engineering Principles","CS203", "Agile, testing, version control, and software lifecycle.",       2, 20, 1],
    ["Network Security",               "CY201", "Protocols, firewalls, intrusion detection, and encryption.",    2, 20, 2],
    ["Machine Learning",               "AI201", "Supervised, unsupervised learning, model evaluation.",           2, 20, 3],
    ["Human-Computer Interaction",     "CS204", "UX design, usability, accessibility, and user testing.",        2, 20, 5],
    // Year 3
    ["Advanced Web Development",       "CS301", "Full-stack development, APIs, security, and deployment.",       3, 20, 1],
    ["Ethical Hacking",                "CY301", "Penetration testing, vulnerability assessment, and reporting.", 3, 20, 2],
    ["Deep Learning",                  "AI301", "Neural networks, CNNs, RNNs, and transformer architectures.",   3, 20, 3],
    ["Big Data Analytics",             "DS301", "Hadoop, Spark, data pipelines, and visualisation tools.",       3, 20, 4],
    ["Final Year Project",             "CS399", "Individual research and development project.",                  3, 40, 1],
    // Postgraduate
    ["Research Methods",               "PG101", "Academic research, ethics, and dissertation planning.",          1, 20, 6],
    ["Advanced Machine Learning",      "PG201", "State-of-the-art ML models, research papers, and projects.",   1, 20, 3],
    ["Cloud & Distributed Systems",    "PG202", "Cloud infrastructure, microservices, and distributed computing.",1, 20, 1],
  ];
  const modInsert = db.prepare(`
    INSERT INTO modules (title, code, description, year_of_study, credits, module_leader_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  for (const m of modules) modInsert.run(...m);
  console.log("Modules seeded");

  // --- Programme-Module links ---
  const links = [
    [1,1],[1,2],[1,3],[1,4],[1,7],[1,8],[1,9],[1,12],[1,13],[1,17],
    [2,1],[2,4],[2,5],[2,7],[2,10],[2,14],[2,17],
    [3,1],[3,2],[3,6],[3,7],[3,11],[3,15],[3,17],
    [4,18],[4,19],[4,20],[4,16],
    [5,18],[5,10],[5,14],[5,19],
    [6,18],[6,19],[6,11],[6,15],
    [7,1],[7,2],[7,3],[7,8],[7,9],[7,12],[7,13],[7,17],
    [8,1],[8,6],[8,7],[8,11],[8,16],[8,17],
  ];
  const linkInsert = db.prepare(`INSERT OR IGNORE INTO programme_modules (programme_id, module_id) VALUES (?, ?)`);
  for (const [pid, mid] of links) linkInsert.run(pid, mid);
  console.log("Programme-module links seeded");

  // --- Interest registrations ---
  db.exec(`DELETE FROM interest_registrations`);
  const interests = [
    ["Jane",  "Doe",    "jane.doe@email.com",   1],
    ["John",  "Smith",  "john.smith@email.com", 1],
    ["Emily", "Clarke", "emily.c@email.com",    2],
    ["Liam",  "Brown",  "liam.b@email.com",     3],
    ["Aisha", "Patel",  "aisha.p@email.com",    4],
    ["Tom",   "Wilson", "tom.w@email.com",      1],
    ["Sara",  "Ahmed",  "sara.a@email.com",     5],
    ["Chloe", "Turner", "chloe.t@email.com",    2],
  ];
  const intInsert = db.prepare(`
    INSERT OR IGNORE INTO interest_registrations (first_name, last_name, email, programme_id)
    VALUES (?, ?, ?, ?)
  `);
  for (const i of interests) intInsert.run(...i);
  console.log("Interest registrations seeded");

  console.log("Database seeding complete!");
}

seed().catch(console.error);