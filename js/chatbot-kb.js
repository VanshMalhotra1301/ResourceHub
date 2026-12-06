/**
 * Skills Seekers Knowledge Base
 * Synchronized with centralized local PYQ manifest (data/pyq-manifest.json)
 */
(function() {
    const KB = {
  "platform": {
    "name": "Skills Seekers",
    "hubName": "BU Resource Hub",
    "founder": "Pratham Kocher",
    "founderMessage": "Teaching is my passion. I developed a platform specifically designed to assist college students in preparing for their semester exams and achieving good grades. Through high-quality, personalised education, I aim to address each student's unique needs and learning styles. By offering tailored resources and support, I strive to make a meaningful impact on their academic journey and help them reach their full potential.",
    "motto": "Skills mein dum hai to .. manzil door nahi...",
    "description": "The premier academic resource hub and mastercourse platform for engineering and Bennett University students. Access verified PYQs, video crash courses, interactive visual labs, and study tools across all semesters.",
    "year": 2026,
    "website": "https://www.skillsseekers.com",
    "store": "https://www.skillsseekers.com/s/store",
    "youtube": "https://www.youtube.com/@skillsseekers",
    "whatsapp": "https://wa.me/919588598168",
    "whatsappNumber": "+91 9588598168",
    "email": "skillsseekers16@gmail.com",
    "backupEmail": "vanshscholars2006@gmail.com",
    "tagline": "Crafted for academic excellence.",
    "achievements": {
      "learners": "25,000+ Happy Learners",
      "youtubeViews": "180,000+ Views on YouTube",
      "coursesCount": "26 Comprehensive Crash Courses & Bundles",
      "pyqPapers": "77 Verified Exam Papers (Semesters 1 to 5)"
    }
  },
  "routes": [
    {
      "path": "/home",
      "name": "Dashboard / Home",
      "description": "Main hub dashboard with semester selector, featured PYQs, mastercourses showcase, and quick tools."
    },
    {
      "path": "/library",
      "name": "Universal PYQ Library",
      "description": "Complete collection of verified Previous Year Questions across Semesters 1 to 5 with filters for semester, subject, and exam type."
    },
    {
      "path": "/courses",
      "name": "Courses Catalog",
      "description": "Catalog of 24+ high-yield crash courses, sprints, tutorial sheet solutions, and 1-on-1 mentorship by top educators."
    },
    {
      "path": "/tools",
      "name": "Academic Study Tools",
      "description": "Pomodoro timer, SGPA & CGPA grade calculator, exam countdown, study scratchpad, and saved bookmarks."
    },
    {
      "path": "/planner",
      "name": "Study Planner & Exam Tracker",
      "description": "Personal database-backed exam countdowns, subject-wise study plans, daily task checklists, calendar views, and reminders."
    },
    {
      "path": "/dsa-academy",
      "name": "DSA Academy / DSA Learning Path",
      "description": "Beginner-to-advanced DSA roadmap across 36 concept lessons, 5 curated interview tracks, progressive hints, and 190 verified practice problems."
    },
    {
      "path": "/dsa",
      "name": "Visual DSA Lab",
      "description": "Interactive visualizer for 20+ algorithms including Sorting, Searching, Graphs, Greedy, and Dynamic Programming."
    },
    {
      "path": "/os",
      "name": "Visual OS Lab",
      "description": "Interactive Operating Systems visualizer for CPU Scheduling (FCFS, SJF, SRTF, RR, Priority, HRRN), Paging, Page Replacement, Banker's Algorithm, and Dining Philosophers."
    },
    {
      "path": "/sem1",
      "name": "Semester 1 Resources",
      "description": "Engineering Calculus, Electronics, Mechanics & Electromagnetism, Computational Thinking (Python), Digital Design."
    },
    {
      "path": "/sem2",
      "name": "Semester 2 Resources",
      "description": "Linear Algebra & ODE, OOP (Java), Discrete Mathematics, Environmental Studies, Digital Design."
    },
    {
      "path": "/sem3",
      "name": "Semester 3 Resources",
      "description": "Data Structures (C++), Statistical Machine Learning (SML), Probability & Statistics, Data Analysis (Python), DBMS (IMS), Microprocessors & CA."
    },
    {
      "path": "/sem4",
      "name": "Semester 4 Resources",
      "description": "Design and Analysis of Algorithms (DAA), Operating Systems, Computer Networks, Artificial Intelligence & Machine Learning (AI-ML), Microprocessors."
    },
    {
      "path": "/sem5",
      "name": "Semester 5 Resources",
      "description": "Intelligent Model Design, Automata / TOC, Natural Language Processing (NLP), Image Video Processing, Software Project Management, AI & Society, Agile, MLOps, AI-ML Core."
    },
    {
      "path": "/login",
      "name": "Login",
      "description": "User authentication and sign in."
    },
    {
      "path": "/signup",
      "name": "Sign Up",
      "description": "New student registration."
    }
  ],
  "testimonials": [
    {
      "student": "Rahul Verma",
      "program": "B.Tech 2nd Year Student",
      "quote": "The IMS course by Pratham Kocher is a game-changer for college exam preparation. His teaching style makes even the toughest topics easy to grasp and master!"
    },
    {
      "student": "Priya Sharma",
      "program": "B.Tech Final Year Student",
      "quote": "The college exam preparation modules were a game-changer for my semester finals. The focused curriculum and practice sets helped me master complex topics in record time."
    },
    {
      "student": "Siddharth Manchanda",
      "program": "IT 3rd Year Student",
      "quote": "The courses on this platform were instrumental in helping me achieve excellent results in my college exams with minimal preparation time. A huge thank you to the Skills Seekers team!"
    },
    {
      "student": "Amit Patel",
      "program": "B.Tech CSE 3rd Year",
      "quote": "The courses on this platform have always helped me excel and score well in college exams. I absolutely loved the Skills Seekers team's teaching style!"
    },
    {
      "student": "Manya Bhatia",
      "program": "BCA 4th Sem",
      "quote": "I loved the teaching of Mr. Pratham Kocher, I took personal one to one classes from him for java programming and i scored A+ in my college exam, Thanks to him"
    },
    {
      "student": "Ananya Singh",
      "program": "B.Tech CSE 1st Year",
      "quote": "Loved this platform for college exam preparation! I took the course of Digital Design and absolutely loved the content and notes!"
    }
  ],
  "team": [
    {
      "name": "Pratham Kocher",
      "role": "Founder & Core Educator",
      "subjects": [
        "Computational Thinking & Programming (Python)",
        "Digital Design",
        "DBMS / Information Management Systems (IMS)",
        "Computer Networks",
        "Automata Theory and Computability (TOC)",
        "AI & ML (Core)",
        "1-1 Live Mentorship & Placement Coaching",
        "OOP (Java)"
      ],
      "bio": "Founder of Skills Seekers. Passionate educator who built the platform to empower college engineering students to excel in semester exams. Known for high-yield sprints, personal 1-to-1 coaching, and crystal-clear breakdowns of complex computer science subjects."
    },
    {
      "name": "Vansh Malhotra",
      "role": "Lead Educator & Mentor",
      "subjects": [
        "Mechanics & Electromagnetism",
        "Statistical Machine Learning (SML)",
        "Probability & Statistics",
        "Microprocessors & Computer Architecture (MPCA)",
        "Operating Systems (OS)",
        "Intelligent Model Design (IMD)",
        "AI & ML (Core)"
      ],
      "bio": "Lead educator at Skills Seekers renowned for high-yield exam sprints, deep intuitive conceptual breakdowns, solved tutorial sheets, and comprehensive end-term preparation for Bennett University students."
    },
    {
      "name": "Hrehaan Ahuja",
      "role": "Core Educator",
      "subjects": [
        "Computational Thinking & Programming (Python) - End Term Express",
        "Design and Analysis of Algorithms (DAA) - Full Syllabus Placement & Exam Prep"
      ],
      "bio": "Expert educator specializing in algorithmic mastery, data structures, and Python programming with complete tutorial sheet solutions and placement prep."
    },
    {
      "name": "Khushi Goyal",
      "role": "Educator",
      "subjects": [
        "Engineering Calculus END TERM EXPRESS",
        "Electronics (ECE) END TERM EXPRESS (Tutorial Sheets + Solved PYQs)"
      ],
      "bio": "Author of highly regarded Engineering Calculus and Electronics crash courses directly aligned to the Bennett University end-term exam format."
    },
    {
      "name": "Samman Dev Dubey",
      "role": "Educator",
      "subjects": [
        "Data Structures (C++) Mid + End-Term Express Crash Course"
      ],
      "bio": "Specialist in C++ data structures, complexity analysis, and hands-on algorithm implementation."
    },
    {
      "name": "Pranay Wadhwa",
      "role": "Educator",
      "subjects": [
        "Data Analysis Using Python End-Term Course 2026"
      ],
      "bio": "Data science and Python specialist covering pandas, numpy, visualization, and practical analysis."
    },
    {
      "name": "Vinayak Gupta",
      "role": "Educator",
      "subjects": [
        "CSET 312 - AI/ML End SEM Prep"
      ],
      "bio": "Specialist in Bennett University CSET 312 curriculum, neural networks, supervised and unsupervised machine learning."
    }
  ],
  "bundles": [
    {
      "title": "End-term Express Crash Course Bundle",
      "subjects": [
        "Microprocessors & CA",
        "Computer Networks",
        "Operating Systems"
      ],
      "description": "Comprehensive all-in-one semester bundle covering Microprocessors & CA, Computer Networks, and Operating Systems with video sprints, tutorial sheets, and solved PYQs.",
      "url": "https://www.skillsseekers.com/s/store"
    },
    {
      "title": "(Digital Design + Linear Algebra + DMS) Complete End Term Package",
      "subjects": [
        "Digital Design",
        "Linear Algebra & ODE",
        "Discrete Mathematics"
      ],
      "description": "Complete End Term Combo Package combining Digital Design, Linear Algebra, and Discrete Mathematics for full semester mastery.",
      "url": "https://www.skillsseekers.com/courses/Digital-Design--Linear-Algebra--Discrete-Mathematics-Complete-End-Term-Courses-69e07c89d5bf1319ba104a81"
    }
  ],
  "courses": [
    {
      "title": "Engineering Calculus END TERM EXPRESS",
      "canonicalSubject": "Engineering Calculus",
      "subjects": [
        "Engineering Calculus"
      ],
      "semesters": [
        1
      ],
      "isPackage": false,
      "educator": "Khushi Goyal",
      "discount": "39% OFF",
      "price": "₹549",
      "description": "High-yield Engineering Calculus crash course directly mapped to BU syllabus: limits, partial differentiation, maxima/minima, multiple integrals, vector calculus, and solved exams.",
      "url": "https://www.skillsseekers.com/courses/Engineering-Calculus--6a9c33c23281b0338cfbb9a9",
      "fullText": "39% OFF Khushi Goyal Engineering Calculus END TERM EXPRESS High-yield Engineering Calculus crash course directly mapped to BU syllabus: limits, partial differentiation, maxima/minima, multiple integrals, vector calculus, and solved exams. Multivariable Calculus & Partial Derivatives Multiple Integrals & Vector Theorems 100% Solved BU Tutorial Sheets & PYQs ₹549 ₹899 Enroll"
    },
    {
      "title": "ECE END TERM EXPRESS (TUTORIAL SHEETS + PYQ SOLVED)",
      "canonicalSubject": "Electronics",
      "subjects": [
        "Electronics"
      ],
      "semesters": [
        1
      ],
      "isPackage": false,
      "educator": "Khushi Goyal",
      "discount": "35% OFF",
      "price": "₹549",
      "description": "Brand new Bennett University ECE end-term express crash course: semiconductor physics, BJT/MOSFET amplifiers, operational amplifiers, and step-by-step solved sheets & past exams.",
      "url": "https://www.skillsseekers.com/courses/ECE-END-TERM-EXPRESS-TUTORIAL-SHEETS--PYQ-SOLVED--6aa528bbd7479e875f3051ac",
      "fullText": "35% OFF Khushi Goyal ECE END TERM EXPRESS (TUTORIAL SHEETS + PYQ SOLVED) Brand new Bennett University ECE end-term express crash course: semiconductor physics, BJT/MOSFET amplifiers, operational amplifiers, and step-by-step solved sheets & past exams. Diode & Transistor BJT/FET Circuits Op-Amp Applications & Logic Families 100% Solved BU Tutorial Sheets & PYQs ₹549 ₹849 Enroll"
    },
    {
      "title": "Computational Thinking & Programming (Python) — End Term Express | Theory + Fully Solved Tutorials",
      "canonicalSubject": "Computational Thinking",
      "subjects": [
        "Computational Thinking"
      ],
      "semesters": [
        1
      ],
      "isPackage": false,
      "educator": "Hrehaan Ahuja",
      "discount": "50% OFF",
      "price": "₹549",
      "description": "Master Bennett University Computational Thinking with Python end-term syllabus: syntax fundamentals, data structures, recursion, file handling, OOP, and solved exam papers.",
      "url": "https://www.skillsseekers.com/courses/Computational-Thinking--Programming-Python--End-Term-Express--Theory--Fully-Solved-Tutorials-6aa14fb0e357b92628dea76d",
      "fullText": "50% OFF Hrehaan Ahuja Computational Thinking & Programming (Python) — End Term Express | Theory + Fully Solved Tutorials Master Bennett University Computational Thinking with Python end-term syllabus: syntax fundamentals, data structures, recursion, file handling, OOP, and solved exam papers. Complete Python Syntax & Logic Flow Fully Solved BU Tutorial Sheets Past 4 Years Mid & End Sem PYQs ₹549 ₹1099 Enroll"
    },
    {
      "title": "Python Mid + End-Sem Sprint (Theory + Solved Tutorial Sheets) || By Pratham Kocher",
      "canonicalSubject": "Computational Thinking",
      "subjects": [
        "Computational Thinking"
      ],
      "semesters": [
        1
      ],
      "isPackage": false,
      "educator": "Pratham Kocher",
      "discount": "60% OFF",
      "price": "₹399",
      "description": "Foundation sprint course covering Python variables, functions, strings, lists, dictionaries, OOP principles, and fully worked solutions for all BU tutorial sheets.",
      "url": "https://www.skillsseekers.com/courses/Python-Mid-Sem-Hunt--Theory--Tutorial-Sheets-Solved---By--Pratham-Kocher-Copy-67373fde108e6312f95e2fe0",
      "fullText": "60% OFF Pratham Kocher Python Mid + End-Sem Sprint (Theory + Solved Tutorial Sheets) || By Pratham Kocher Foundation sprint course covering Python variables, functions, strings, lists, dictionaries, OOP principles, and fully worked solutions for all BU tutorial sheets. Fundamentals & OOP in Python Tutorial Sheets 1 to 10 Solved Past Years Solved Question Papers ₹399 ₹999 Enroll"
    },
    {
      "title": "Mechanics & Electromagnetism End-Term Express Crash Course",
      "canonicalSubject": "Mechanics & Electromagnetism",
      "subjects": [
        "Mechanics & Electromagnetism"
      ],
      "semesters": [
        1
      ],
      "isPackage": false,
      "educator": "Vansh Malhotra",
      "discount": "31% OFF",
      "price": "₹549",
      "description": "Detailed breakdown of mechanics and electromagnetism concepts with complete solved numerical problems and Bennett end-term exam strategies.",
      "url": "https://www.skillsseekers.com/courses/Mechanics-End-Term-Express-Crash-Course-67c81c40eadd7267af53e1ad",
      "fullText": "31% OFF Vansh Malhotra Mechanics & Electromagnetism End-Term Express Crash Course Detailed breakdown of mechanics and electromagnetism concepts with complete solved numerical problems and Bennett end-term exam strategies. Maxwell Equations & EM Waves Rotational Dynamics & Oscillations Step-by-Step Numerical Practice ₹549 ₹799 Enroll"
    },
    {
      "title": "Digital Design (Lectures + Notes + Question Banks + PYP) (Mid + End Term)",
      "canonicalSubject": "Digital Design",
      "subjects": [
        "Digital Design"
      ],
      "semesters": [
        1
      ],
      "isPackage": false,
      "educator": "Pratham Kocher",
      "discount": "45% OFF",
      "price": "₹549",
      "description": "Complete video lectures, downloadable notes, solved question banks, and past year papers for Bennett University Digital Design (Mid + End Sem).",
      "url": "https://www.skillsseekers.com/courses/Digital-Design--Lectures--Notes--Question-Banks--PYP--65f3c32854bc821a1192472f",
      "fullText": "45% OFF Pratham Kocher Digital Design (Lectures + Notes + Question Banks + PYP) (Mid + End Term) Complete video lectures, downloadable notes, solved question banks, and past year papers for Bennett University Digital Design (Mid + End Sem). K-Maps & Boolean Minimization Combinational Circuit Design Flip-Flops & Sequential Counters ₹549 ₹999 Enroll"
    },
    {
      "title": "(Digital Design + Linear Algebra + DMS) Complete End Term Package",
      "canonicalSubject": "Combo Bundle",
      "subjects": [
        "Digital Design",
        "Linear Algebra & ODE",
        "Discrete Mathematics"
      ],
      "semesters": [
        2
      ],
      "isPackage": true,
      "educator": "Skills Seekers Faculty",
      "discount": "12% OFF",
      "price": "₹1149",
      "description": "Ultimate Semester combo bundle combining Digital Design, Linear Algebra, and Discrete Mathematics complete end-term courses with solved tutorial sheets and PYQs.",
      "url": "https://www.skillsseekers.com/courses/Digital-Design--Linear-Algebra--Discrete-Mathematics-Complete-End-Term-Courses-69e07c89d5bf1319ba104a81",
      "fullText": "12% OFF Skills Seekers Faculty (Digital Design + Linear Algebra + DMS) Complete End Term Package Ultimate Semester combo bundle combining Digital Design, Linear Algebra, and Discrete Mathematics complete end-term courses with solved tutorial sheets and PYQs. 3 Major Core Subjects Bundled Complete Theory + Solved Tutorials Massive Combo Bundle Savings ₹1149 ₹1300 Enroll"
    },
    {
      "title": "Data Structures using C++ Mid + End-Term Express Crash Course",
      "canonicalSubject": "Data Structures (C++)",
      "subjects": [
        "Data Structures (C++)"
      ],
      "semesters": [
        3
      ],
      "isPackage": false,
      "educator": "Samman Dev Dubey",
      "discount": "27% OFF",
      "price": "₹549",
      "description": "Comprehensive Data Structures crash course in C++: pointers, memory management, linear & non-linear data structures, trees, BSTs, heaps, graphs, and solved BU papers.",
      "url": "https://www.skillsseekers.com/courses/Data-Structures-using-Cpp-Express-Crash-Course-6a84b55b3c9a5e1bd7515ef0",
      "fullText": "27% OFF Samman Dev Dubey Data Structures using C++ Mid + End-Term Express Crash Course Comprehensive Data Structures crash course in C++: pointers, memory management, linear & non-linear data structures, trees, BSTs, heaps, graphs, and solved BU papers. Arrays, Linked Lists & Stacks Trees, BSTs & Heap Queues Solved Lab & Exam Questions ₹549 ₹749 Enroll"
    },
    {
      "title": "Statistical Machine Learning (Mid + End) Term Express Crash Course",
      "canonicalSubject": "Statistical Machine Learning (SML)",
      "subjects": [
        "Statistical Machine Learning (SML)"
      ],
      "semesters": [
        3
      ],
      "isPackage": false,
      "educator": "Vansh Malhotra",
      "discount": "8% OFF",
      "price": "₹549",
      "description": "Deep conceptual understanding of statistical machine learning algorithms: linear/logistic regression, naive Bayes, SVM, kernel methods, regularization, and BU solutions.",
      "url": "https://www.skillsseekers.com/courses/Statistical-Machine-Learning-Mid-End-Term-Crash-Course-6a8422844b93a4aeead5c37e",
      "fullText": "8% OFF Vansh Malhotra Statistical Machine Learning (Mid + End) Term Express Crash Course Deep conceptual understanding of statistical machine learning algorithms: linear/logistic regression, naive Bayes, SVM, kernel methods, regularization, and BU solutions. Regression & Classification SVM, Decision Trees & Ensemble BU Solved Question Papers ₹549 ₹599 Enroll"
    },
    {
      "title": "Probability & Statistics End-Term Express Crash Course",
      "canonicalSubject": "Probability & Statistics",
      "subjects": [
        "Probability & Statistics"
      ],
      "semesters": [
        3
      ],
      "isPackage": false,
      "educator": "Vansh Malhotra",
      "discount": "31% OFF",
      "price": "₹549",
      "description": "Targeted end-term sprint covering probability axioms, joint distributions, expectation, CLT, estimation, hypothesis testing, and solved Bennett university exams.",
      "url": "https://www.skillsseekers.com/courses/Probability-and-Statistics-End-Term-Express-Crash-Course-68f24c05943a5543bdb86135",
      "fullText": "31% OFF Vansh Malhotra Probability & Statistics End-Term Express Crash Course Targeted end-term sprint covering probability axioms, joint distributions, expectation, CLT, estimation, hypothesis testing, and solved Bennett university exams. Random Variables & Distributions Hypothesis Testing & Chi-Square Solved Tutorial Sheets & PYQs ₹549 ₹799 Enroll"
    },
    {
      "title": "Data Analysis Using Python End -Term Course 2026",
      "canonicalSubject": "Data Analysis (Python)",
      "subjects": [
        "Data Analysis (Python)"
      ],
      "semesters": [
        3
      ],
      "isPackage": false,
      "educator": "Pranay Wadhwa",
      "discount": "50% OFF",
      "price": "₹499",
      "description": "Complete 2026 end-term preparation for Data Analysis with Python: exploratory data analysis, Pandas wrangling, visualization, and step-by-step solved BU exam papers.",
      "url": "https://www.skillsseekers.com/courses/Data-Analysis-Using-Python-End--Term-Course-2026-6a8bd1747013957d7e8ec6ef",
      "fullText": "50% OFF Pranay Wadhwa Data Analysis Using Python End -Term Course 2026 Complete 2026 end-term preparation for Data Analysis with Python: exploratory data analysis, Pandas wrangling, visualization, and step-by-step solved BU exam papers. NumPy, Pandas & Matplotlib Data Wrangling & Statistical EDA Solved BU 2026 Lab & Exam Papers ₹499 ₹999 Enroll"
    },
    {
      "title": "IMS END-Sem Course (Theory + Questions Practice + PYQs)",
      "canonicalSubject": "DBMS",
      "subjects": [
        "DBMS"
      ],
      "semesters": [
        3
      ],
      "isPackage": false,
      "educator": "Pratham Kocher",
      "discount": "45% OFF",
      "price": "₹549",
      "description": "Comprehensive Information Management Systems end-sem coverage: ER modeling, relational database design, query optimization, indexing, and solved BU papers.",
      "url": "https://www.skillsseekers.com/courses/IMS-End-Sem-Course--Theory--Questions-Practice-67499a62a0101406538b095b",
      "fullText": "45% OFF Pratham Kocher IMS END-Sem Course (Theory + Questions Practice + PYQs) Comprehensive Information Management Systems end-sem coverage: ER modeling, relational database design, query optimization, indexing, and solved BU papers. Relational Algebra & SQL Queries Normalization (1NF to BCNF) Transaction & Concurrency Protocols ₹549 ₹999 Enroll"
    },
    {
      "title": "IMS Mid-Sem Course (Theory + Questions Practice)",
      "canonicalSubject": "DBMS",
      "subjects": [
        "DBMS"
      ],
      "semesters": [
        3
      ],
      "isPackage": false,
      "educator": "Pratham Kocher",
      "discount": "40% OFF",
      "price": "₹299",
      "description": "Fast-paced mid-term crash course focusing on high-weightage topics: conceptual schema design, integrity constraints, SQL DDL/DML, and exam tricks.",
      "url": "https://www.skillsseekers.com/courses/IMS-Mid---Sem-Course-66f69c7cc9d8e75c6fb99d1d",
      "fullText": "40% OFF Pratham Kocher IMS Mid-Sem Course (Theory + Questions Practice) Fast-paced mid-term crash course focusing on high-weightage topics: conceptual schema design, integrity constraints, SQL DDL/DML, and exam tricks. ER Diagrams & Schema Conversion Basic to Advanced SQL Queries Mid-Term High Yield Problems ₹299 ₹499 Enroll"
    },
    {
      "title": "Microprocessors & Computer Architecture (Mid+End) Term Express Crash Course",
      "canonicalSubject": "Microprocessors & CA",
      "subjects": [
        "Microprocessors & CA"
      ],
      "semesters": [
        3,
        4
      ],
      "isPackage": false,
      "educator": "Vansh Malhotra",
      "discount": "21% OFF",
      "price": "₹549",
      "description": "Complete coverage of microprocessors and computer organization: register sets, addressing modes, assembly coding, bus architectures, memory hierarchy, cache, and solved BU papers.",
      "url": "https://www.skillsseekers.com/courses/Microprocessors-and-Computer-Architecture-Mid-Term-Express-Crash-Course-69628f196254b83697fd78e7",
      "fullText": "21% OFF Vansh Malhotra Microprocessors & Computer Architecture (Mid+End) Term Express Crash Course Complete coverage of microprocessors and computer organization: register sets, addressing modes, assembly coding, bus architectures, memory hierarchy, cache, and solved BU papers. 8086 Architecture & Instruction Set Assembly Programming & Memory Interfacing Pipelining, Cache & Hazards ₹549 ₹699 Enroll"
    },
    {
      "title": "Design and Analysis of Algorithms - FULL SYLLABUS - Placement & Exam Prep",
      "canonicalSubject": "DAA (Algorithms)",
      "subjects": [
        "DAA (Algorithms)"
      ],
      "semesters": [
        4
      ],
      "isPackage": false,
      "educator": "Hrehaan Ahuja",
      "discount": "69% OFF",
      "price": "₹499",
      "description": "Complete DAA mastery for both Bennett University semester exams and competitive technical placement rounds, covering divide-and-conquer, greedy, dynamic programming, and graphs.",
      "url": "https://www.skillsseekers.com/courses/Design-and-Analysis-of-Algorithms--FULL-SYLLABUS--For-Placement-Preparations-Very-Important---Full-Mid-Sem-End-Sem-6975cddfcbf54f7e05ec38ff",
      "fullText": "69% OFF Hrehaan Ahuja Design and Analysis of Algorithms - FULL SYLLABUS - Placement & Exam Prep Complete DAA mastery for both Bennett University semester exams and competitive technical placement rounds, covering divide-and-conquer, greedy, dynamic programming, and graphs. Asymptotic Analysis & Recurrences Greedy, DP & Graph Algorithms Placement & BU Semester Exams ₹499 ₹1599 Enroll"
    },
    {
      "title": "Operating Systems (Mid + End) Term Express Crash Course",
      "canonicalSubject": "Operating Systems",
      "subjects": [
        "Operating Systems"
      ],
      "semesters": [
        4
      ],
      "isPackage": false,
      "educator": "Vansh Malhotra",
      "discount": "27% OFF",
      "price": "₹549",
      "description": "Comprehensive semester crash course covering processes, threads, synchronization, memory management, file systems, disk scheduling, and solved BU papers.",
      "url": "https://www.skillsseekers.com/courses/Operating-Systems-Mid-Term-Express-Crash-Course-695d4f66949d112b79278602",
      "fullText": "27% OFF Vansh Malhotra Operating Systems (Mid + End) Term Express Crash Course Comprehensive semester crash course covering processes, threads, synchronization, memory management, file systems, disk scheduling, and solved BU papers. Process Sync & Semaphores CPU Scheduling & Deadlocks Memory Management & Page Faults ₹549 ₹749 Enroll"
    },
    {
      "title": "Computer Network Mid + End-Sem Course (Theory + Practice + PYQs)",
      "canonicalSubject": "Computer Networks",
      "subjects": [
        "Computer Networks"
      ],
      "semesters": [
        4
      ],
      "isPackage": false,
      "educator": "Pratham Kocher",
      "discount": "50% OFF",
      "price": "₹499",
      "description": "Full BU syllabus mapping covering physical to application layers, routing algorithms, transport protocols (TCP/UDP), congestion control, and solved numerical problems.",
      "url": "https://www.skillsseekers.com/courses/Computer-Network-End-Sem-Course--THEORY--PRACTICE--PYQS-67fbad4d1712547038d3df19",
      "fullText": "50% OFF Pratham Kocher Computer Network Mid + End-Sem Course (Theory + Practice + PYQs) Full BU syllabus mapping covering physical to application layers, routing algorithms, transport protocols (TCP/UDP), congestion control, and solved numerical problems. OSI & TCP/IP Layer Deep-Dive IP Addressing & Subnetting Socket & Protocol Numerical Problems ₹499 ₹999 Enroll"
    },
    {
      "title": "Artificial Intelligence & Machine Learning (AI-ML) (Core) End Term Express Crash Course",
      "canonicalSubject": "AI & ML",
      "subjects": [
        "AI & ML"
      ],
      "semesters": [
        5,
        4
      ],
      "isPackage": false,
      "educator": "Pratham Kocher & Vansh Malhotra",
      "discount": "31% OFF",
      "price": "₹549",
      "description": "Comprehensive BU syllabus crash course covering search strategies, supervised/unsupervised machine learning, deep neural nets, loss functions, and verified end-term question papers.",
      "url": "https://www.skillsseekers.com/courses/Artificial-Intelligence-and-Machine-Learning-AI-ML-End-Term-Express-Crash-Course-6a95a23c75430a992a01d943",
      "fullText": "31% OFF Pratham Kocher & Vansh Malhotra Artificial Intelligence & Machine Learning (AI-ML) (Core) End Term Express Crash Course Comprehensive BU syllabus crash course covering search strategies, supervised/unsupervised machine learning, deep neural nets, loss functions, and verified end-term question papers. Core AI & ML Foundations Neural Architectures & Learning Fully Solved BU End-Sem PYQs ₹549 ₹799 Enroll"
    },
    {
      "title": "Intelligent Model Design using AI (Mid + End) Term Express Crash Course",
      "canonicalSubject": "Intelligent Model Design",
      "subjects": [
        "Intelligent Model Design"
      ],
      "semesters": [
        5,
        4
      ],
      "isPackage": false,
      "educator": "Vansh Malhotra",
      "discount": "8% OFF",
      "price": "₹549",
      "description": "End & Mid-Term master course covering Neural Network architectures, supervised/unsupervised pipelines, hyperparameter tuning, model evaluation, and verified BU exam papers.",
      "url": "https://www.skillsseekers.com/courses/Intelligent-Model-Design-using-AI-Mid--End-Term-Express-Crash-Course-6a842303a33bff187396bfde",
      "fullText": "8% OFF Vansh Malhotra Intelligent Model Design using AI (Mid + End) Term Express Crash Course End & Mid-Term master course covering Neural Network architectures, supervised/unsupervised pipelines, hyperparameter tuning, model evaluation, and verified BU exam papers. Neural Architectures & Fine-Tuning Hyperparameter Optimization Mid & End Solved PYQs ₹549 ₹599 Enroll"
    },
    {
      "title": "CSET 312 - AI/ML End SEM Prep",
      "canonicalSubject": "AI & ML",
      "subjects": [
        "AI & ML"
      ],
      "semesters": [
        5,
        4
      ],
      "isPackage": false,
      "educator": "Vinayak Gupta",
      "discount": "17% OFF",
      "price": "₹499",
      "description": "BU syllabus-mapped prep for CSET 312: Supervised/Unsupervised models, Neural networks, Convolutional filters, NLP basics, and exam-focused question walk-throughs.",
      "url": "https://www.skillsseekers.com/courses/CSET-312---AIML-End-SEM-Prep-69d7eae1c8ed5dbf5d44f309",
      "fullText": "17% OFF Vinayak Gupta CSET 312 - AI/ML End SEM Prep BU syllabus-mapped prep for CSET 312: Supervised/Unsupervised models, Neural networks, Convolutional filters, NLP basics, and exam-focused question walk-throughs. CSET 312 Specific Syllabus Supervised/Unsupervised Models CNNs & Exam-Focused Problems ₹499 ₹599 Enroll"
    },
    {
      "title": "Automata Theory and Computability (Mid + End-Sem Sprint)",
      "canonicalSubject": "Automata / Theory of Computation",
      "subjects": [
        "Automata / Theory of Computation"
      ],
      "semesters": [
        5
      ],
      "isPackage": false,
      "educator": "Pratham Kocher",
      "discount": "45% OFF",
      "price": "₹549",
      "description": "Master theory of computation for BU Semester 5: finite automata, regular expressions, context-free grammars, pushdown automata, Turing machines, and solved end-term sprints.",
      "url": "https://www.skillsseekers.com/courses/Automata-Theory-and-Computability--End-Sem-Sprint--6912054225c39a250b05a0e2",
      "fullText": "45% OFF Pratham Kocher Automata Theory and Computability (Mid + End-Sem Sprint) Master theory of computation for BU Semester 5: finite automata, regular expressions, context-free grammars, pushdown automata, Turing machines, and solved end-term sprints. DFA/NFA Construction & Minimization CFGs & Pushdown Automata Turing Machines & Decidability ₹549 ₹999 Enroll"
    },
    {
      "title": "Automata Theory and Computability (Mid-Sem Sprint)",
      "canonicalSubject": "Automata / Theory of Computation",
      "subjects": [
        "Automata / Theory of Computation"
      ],
      "semesters": [
        5
      ],
      "isPackage": false,
      "educator": "Pratham Kocher",
      "discount": "40% OFF",
      "price": "₹299",
      "description": "Focused sprint course targeting the mid-term syllabus of Automata: DFA, NFA, epsilon transitions, regex conversions, pumping lemma, and practice problems.",
      "url": "https://www.skillsseekers.com/courses/Automata-Theory-and-Computability--Mid-Sem-Sprint--68c0425bc9ae602969c092b2",
      "fullText": "40% OFF Pratham Kocher Automata Theory and Computability (Mid-Sem Sprint) Focused sprint course targeting the mid-term syllabus of Automata: DFA, NFA, epsilon transitions, regex conversions, pumping lemma, and practice problems. Deterministic & Non-deterministic FA Regular Languages & Pumping Lemma Solved BU Mid-Sem Papers ₹299 ₹499 Enroll"
    },
    {
      "title": "1 - 1 Live Class (Personal Mentorship & Doubt Clearing)",
      "canonicalSubject": "1 - 1 Live Class (Personal Mentorship & Doubt Clearing)",
      "subjects": [
        "1 - 1 Live Class (Personal Mentorship & Doubt Clearing)"
      ],
      "semesters": [],
      "isPackage": false,
      "educator": "Pratham Kocher",
      "discount": "25% OFF",
      "price": "₹14999",
      "description": "Dedicated individual live coaching tailored to your exact pace and needs, covering tough concepts, assignment guidance, and personalized exam preparation.",
      "url": "https://www.skillsseekers.com/courses/1---1-live-Class-69e76bd21b1eb847ee042c2c",
      "fullText": "25% OFF Pratham Kocher 1 - 1 Live Class (Personal Mentorship & Doubt Clearing) Dedicated individual live coaching tailored to your exact pace and needs, covering tough concepts, assignment guidance, and personalized exam preparation. 1-on-1 Personalized Live Sessions Custom Syllabus Pace & Prep Direct 1-on-1 Doubt Resolution ₹14999 ₹19999 Enroll"
    },
    {
      "title": "One to One Live Class (Academic & Placement Coaching)",
      "canonicalSubject": "One to One Live Class (Academic & Placement Coaching)",
      "subjects": [
        "One to One Live Class (Academic & Placement Coaching)"
      ],
      "semesters": [],
      "isPackage": false,
      "educator": "Pratham Kocher",
      "discount": "25% OFF",
      "price": "₹14999",
      "description": "Premium interactive mentorship session with expert instructors for in-depth mastery of core engineering subjects, placement readiness, and guaranteed conceptual clarity.",
      "url": "https://www.skillsseekers.com/courses/One-to-One-Live-Class-698449f7522d9c0cbe02e9be",
      "fullText": "25% OFF Pratham Kocher One to One Live Class (Academic & Placement Coaching) Premium interactive mentorship session with expert instructors for in-depth mastery of core engineering subjects, placement readiness, and guaranteed conceptual clarity. Live 1-on-1 Interactive Tutoring Comprehensive Subject Review Tailored Strategy & Feedback ₹14999 ₹19999 Enroll"
    },
    {
      "title": "Linear Algebra END-SEM Theory + Tutorial Sheets + PYQ",
      "canonicalSubject": "Linear Algebra & ODE",
      "subjects": [
        "Linear Algebra & ODE"
      ],
      "semesters": [
        2
      ],
      "isPackage": false,
      "educator": "Skills Seekers Faculty",
      "discount": "Special Offer",
      "price": "",
      "description": "Complete BU syllabus coverage for Linear Algebra & ODE (Vector spaces, matrix decompositions, eigenvalues, and ordinary differential equations.) with theory lectures, tutorial sheets, and solved PYQs.",
      "url": "https://www.skillsseekers.com/courses/Linear-Algebra-END-SEM-THEORY-LECTURE-TUTORIAL-SHEETS--PYQ-2025-69c506916b8037fc81a925f6",
      "fullText": "Linear Algebra END-SEM Theory + Tutorial Sheets + PYQ Linear Algebra & ODE Linear Algebra & ODE Vector spaces, matrix decompositions, eigenvalues, and ordinary differential equations. Skills Seekers Faculty"
    },
    {
      "title": "Discrete Mathematics END-SEM Theory + Tutorial Sheets + PYQ",
      "canonicalSubject": "Discrete Mathematics",
      "subjects": [
        "Discrete Mathematics"
      ],
      "semesters": [
        2
      ],
      "isPackage": false,
      "educator": "Skills Seekers Faculty",
      "discount": "Special Offer",
      "price": "",
      "description": "Complete BU syllabus coverage for Discrete Mathematics (Set theory, formal propositional logic, graph theory, combinatorics, and recurrence relations.) with theory lectures, tutorial sheets, and solved PYQs.",
      "url": "https://www.skillsseekers.com/courses/Discrete-Mathematics-END-SEM-THEORY-LECTURE-TUTORIAL-SHEETS--PYQ-2026-69c50b274d4eacd62847e3ad",
      "fullText": "Discrete Mathematics END-SEM Theory + Tutorial Sheets + PYQ Discrete Mathematics Discrete Mathematics Set theory, formal propositional logic, graph theory, combinatorics, and recurrence relations. Skills Seekers Faculty"
    }
  ],
  "library": [
    {
      "subject": "Computational Thinking",
      "displaySubject": "Computational Thinking",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "Computational Thinking — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/SEM1-CT/Computational-Thinking/End-Term/2024/SEM1-CT_EndTerm_2024.pdf",
      "driveId": "1Cbq7R0_-KIqCVwqC4ZqorlfBo80XLct8",
      "id": "sem1-computational-thinking-end-term-2024",
      "courseCode": "SEM1-CT",
      "examType": "End-Term",
      "localPath": "/papers/SEM1-CT/Computational-Thinking/End-Term/2024/SEM1-CT_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1Cbq7R0_-KIqCVwqC4ZqorlfBo80XLct8/view?usp=sharing",
      "pageCount": 5,
      "fileSizeBytes": 875595,
      "sha256": "26d83f01f417b0fabe08877f0c2466e06de5627e66d4407f7cf9ee0af344b4fd",
      "status": "ready"
    },
    {
      "subject": "Computational Thinking",
      "displaySubject": "Computational Thinking",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Midsem",
      "year": "2024",
      "title": "Computational Thinking — Midsem 2024",
      "paperTitle": "Midsem 2024",
      "url": "/papers/SEM1-CT/Computational-Thinking/Mid-Term/2024/SEM1-CT_MidTerm_2024.pdf",
      "driveId": "1Pke5DVHy7qIniFMi55JAy6AmK8eWEU4E",
      "id": "sem1-computational-thinking-mid-term-2024",
      "courseCode": "SEM1-CT",
      "examType": "Mid-Term",
      "localPath": "/papers/SEM1-CT/Computational-Thinking/Mid-Term/2024/SEM1-CT_MidTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1Pke5DVHy7qIniFMi55JAy6AmK8eWEU4E/view?usp=drive_link",
      "pageCount": 3,
      "fileSizeBytes": 408360,
      "sha256": "6008aeba9375ce1870d1a0cea98634f7d4cbae176714e96692f244c0f7c8d7f7",
      "status": "ready"
    },
    {
      "subject": "Computational Thinking",
      "displaySubject": "Computational Thinking",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Computational Thinking — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM1-CT/Computational-Thinking/End-Term/2025/SEM1-CT_EndTerm_2025.pdf",
      "driveId": "1HuFUwJ8cvv1Kp_VnCw-ikW01U8XKj0GE",
      "id": "sem1-computational-thinking-end-term-2025",
      "courseCode": "SEM1-CT",
      "examType": "End-Term",
      "localPath": "/papers/SEM1-CT/Computational-Thinking/End-Term/2025/SEM1-CT_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1HuFUwJ8cvv1Kp_VnCw-ikW01U8XKj0GE/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 190915,
      "sha256": "e81c14070f9d55c68bbfa9ae6ba6900cea8b8e352c47be7e2f0fbdf0721c4af0",
      "status": "ready"
    },
    {
      "subject": "Digital Design",
      "displaySubject": "Digital Design",
      "semester": 1,
      "semesters": [
        1,
        2
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Digital Design — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM1-DD/Digital-Design/End-Term/2025/SEM1-DD_EndTerm_2025.pdf",
      "driveId": "1DKzexsBewTV76jxaXU37a9OuSk8idAAz",
      "id": "sem1-digital-design-end-term-2025",
      "courseCode": "SEM1-DD",
      "examType": "End-Term",
      "localPath": "/papers/SEM1-DD/Digital-Design/End-Term/2025/SEM1-DD_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1DKzexsBewTV76jxaXU37a9OuSk8idAAz/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 234839,
      "sha256": "05ad00d9a463d65d3ea9f668b58346e552e21eaa770c18e69090adba483bcb20",
      "status": "ready"
    },
    {
      "subject": "Digital Design",
      "displaySubject": "Digital Design",
      "semester": 1,
      "semesters": [
        1,
        2
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "Digital Design — Midsem 2025",
      "paperTitle": "Midsem 2025",
      "url": "/papers/SEM1-DD/Digital-Design/Mid-Term/2025/SEM1-DD_MidTerm_2025.pdf",
      "driveId": "1vjMd4MCW-zTtIYiHhhWVeyhMEd6Yvj-T",
      "id": "sem1-digital-design-mid-term-2025",
      "courseCode": "SEM1-DD",
      "examType": "Mid-Term",
      "localPath": "/papers/SEM1-DD/Digital-Design/Mid-Term/2025/SEM1-DD_MidTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1vjMd4MCW-zTtIYiHhhWVeyhMEd6Yvj-T/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 134648,
      "sha256": "b1cc08115db099640c40daba590e91cf4c5dc1cdf2fff7cd9ab19de1372832fc",
      "status": "ready"
    },
    {
      "subject": "Digital Design",
      "displaySubject": "Digital Design",
      "semester": 1,
      "semesters": [
        1,
        2
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "Digital Design — End term 2026",
      "paperTitle": "End term 2026",
      "url": "/papers/SEM1-DD/Digital-Design/End-Term/2026/SEM1-DD_EndTerm_2026.pdf",
      "driveId": "1n6-tERlti9IYtHL4dswtZOv9tGGFg2D4",
      "id": "sem1-digital-design-end-term-2026",
      "courseCode": "SEM1-DD",
      "examType": "End-Term",
      "localPath": "/papers/SEM1-DD/Digital-Design/End-Term/2026/SEM1-DD_EndTerm_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1n6-tERlti9IYtHL4dswtZOv9tGGFg2D4/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 313627,
      "sha256": "5507c13c7d5c56f5c2800bb1a49a4d1e7311003978075b76f6794d004e6385d7",
      "status": "ready"
    },
    {
      "subject": "Electronics",
      "displaySubject": "Electronics",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "Electronics — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/SEM1-ELECT/Electronics/End-Term/2024/SEM1-ELECT_EndTerm_2024.pdf",
      "driveId": "1CM6ttww-zcjEqPNeqMOOFF3Bj7V7XYDt",
      "id": "sem1-electronics-end-term-2024",
      "courseCode": "SEM1-ELECT",
      "examType": "End-Term",
      "localPath": "/papers/SEM1-ELECT/Electronics/End-Term/2024/SEM1-ELECT_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1CM6ttww-zcjEqPNeqMOOFF3Bj7V7XYDt/view?usp=drivesdk",
      "pageCount": 3,
      "fileSizeBytes": 377724,
      "sha256": "8f867436f5aa56b9ef59c09d85bbc235d5f1d883ce8b815e25afe8885853bd05",
      "status": "ready"
    },
    {
      "subject": "Electronics",
      "displaySubject": "Electronics",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Midsem",
      "year": "2024",
      "title": "Electronics — Midsem 2024",
      "paperTitle": "Midsem 2024",
      "url": "/papers/SEM1-ELECT/Electronics/Mid-Term/2024/SEM1-ELECT_MidTerm_2024.pdf",
      "driveId": "1Ml3dKyHPQBlWB3jP4qx6EGES0qBx-IyF",
      "id": "sem1-electronics-mid-term-2024",
      "courseCode": "SEM1-ELECT",
      "examType": "Mid-Term",
      "localPath": "/papers/SEM1-ELECT/Electronics/Mid-Term/2024/SEM1-ELECT_MidTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1Ml3dKyHPQBlWB3jP4qx6EGES0qBx-IyF/view?usp=drivesdk",
      "pageCount": 2,
      "fileSizeBytes": 123464,
      "sha256": "0f6ef6ed0ad17088d7c52cc04f3b90e0a08f94162f1e60a88c1cbca268b024ed",
      "status": "ready"
    },
    {
      "subject": "Engineering Calculus",
      "displaySubject": "Engineering Calculus",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "Engineering Calculus — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/SEM1-EC/Engineering-Calculus/End-Term/2024/SEM1-EC_EndTerm_2024.pdf",
      "driveId": "1DzjJG5-6xhz7j9cLQQnK8rUSUXU1N_7q",
      "id": "sem1-engineering-calculus-end-term-2024",
      "courseCode": "SEM1-EC",
      "examType": "End-Term",
      "localPath": "/papers/SEM1-EC/Engineering-Calculus/End-Term/2024/SEM1-EC_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1DzjJG5-6xhz7j9cLQQnK8rUSUXU1N_7q/view?usp=drivesdk",
      "pageCount": 2,
      "fileSizeBytes": 184024,
      "sha256": "338a9088b7861db87ca65cc6df07f8b20e6e0c6bd2d2ccac85df20f59539970e",
      "status": "ready"
    },
    {
      "subject": "Engineering Calculus",
      "displaySubject": "Engineering Calculus",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Midsem",
      "year": "2024",
      "title": "Engineering Calculus — Midsem 2024",
      "paperTitle": "Midsem 2024",
      "url": "/papers/SEM1-EC/Engineering-Calculus/Mid-Term/2024/SEM1-EC_MidTerm_2024.pdf",
      "driveId": "1G7kTYB2ltfbacOX7oZ2SONjCZHeRx8Ic",
      "id": "sem1-engineering-calculus-mid-term-2024",
      "courseCode": "SEM1-EC",
      "examType": "Mid-Term",
      "localPath": "/papers/SEM1-EC/Engineering-Calculus/Mid-Term/2024/SEM1-EC_MidTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1G7kTYB2ltfbacOX7oZ2SONjCZHeRx8Ic/view?usp=drivesdk",
      "pageCount": 2,
      "fileSizeBytes": 270966,
      "sha256": "282a79867ad303e27b39a524eee824f9d0d15c6e66a9d138a56baaf9d7e30210",
      "status": "ready"
    },
    {
      "subject": "Engineering Calculus",
      "displaySubject": "Engineering Calculus",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Engineering Calculus — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM1-EC/Engineering-Calculus/End-Term/2025/SEM1-EC_EndTerm_2025.pdf",
      "driveId": "1Xe82-7_5BJOEz4NdQSGBqHQJJVtHjCxp",
      "id": "sem1-engineering-calculus-end-term-2025",
      "courseCode": "SEM1-EC",
      "examType": "End-Term",
      "localPath": "/papers/SEM1-EC/Engineering-Calculus/End-Term/2025/SEM1-EC_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1Xe82-7_5BJOEz4NdQSGBqHQJJVtHjCxp/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 203710,
      "sha256": "31ecdaa61da2595d68a902a548eb02d8f98523387422122e79f0da3f26175e22",
      "status": "ready"
    },
    {
      "subject": "Mechanics & Electromagnetism",
      "displaySubject": "Mechanics & Electromagnetism",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "Mechanics & Electromagnetism — Endsem 2024 (Odd Sem)",
      "paperTitle": "Endsem 2024 (Odd Sem)",
      "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2024/EPHY111L_EndTerm_2024_OddSem.pdf",
      "driveId": "1buhBRDH5djgNx3tQII4sqC9I4GnopLUq",
      "id": "sem1-mechanics-and-electromagnetism-end-term-2024-oddsem",
      "courseCode": "EPHY111L",
      "examType": "End-Term",
      "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2024/EPHY111L_EndTerm_2024_OddSem.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1buhBRDH5djgNx3tQII4sqC9I4GnopLUq/view?usp=drivesdk",
      "pageCount": 3,
      "fileSizeBytes": 1496793,
      "sha256": "2e1cc36850d8e5d00920dc2757f7ee1ef940d0531043ff845db9dcfebe533eef",
      "status": "ready"
    },
    {
      "subject": "Mechanics & Electromagnetism",
      "displaySubject": "Mechanics & Electromagnetism",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Midsem",
      "year": "2024",
      "title": "Mechanics & Electromagnetism — Midsem 2024 (Odd Sem)",
      "paperTitle": "Midsem 2024 (Odd Sem)",
      "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2024/EPHY111L_MidTerm_2024_OddSem.pdf",
      "driveId": "1MgC1o9PMD7c1GwXKlLSHMdzEWkgmALrg",
      "id": "sem1-mechanics-and-electromagnetism-mid-term-2024-oddsem",
      "courseCode": "EPHY111L",
      "examType": "Mid-Term",
      "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2024/EPHY111L_MidTerm_2024_OddSem.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1MgC1o9PMD7c1GwXKlLSHMdzEWkgmALrg/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 264129,
      "sha256": "1abdd848a5968d19f1fb55baaeb631cfec6832746efdda2d7db00c2e87a47e0d",
      "status": "ready"
    },
    {
      "subject": "Mechanics & Electromagnetism",
      "displaySubject": "Mechanics & Electromagnetism",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Mechanics & Electromagnetism — End Sem 2025 (Even Sem)",
      "paperTitle": "End Sem 2025 (Even Sem)",
      "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2025/EPHY111L_EndTerm_2025_EvenSem.pdf",
      "driveId": "1rprKwmB0OCkahjtfK9d76bT1uzVyt4O_",
      "id": "sem1-mechanics-and-electromagnetism-end-term-2025-evensem",
      "courseCode": "EPHY111L",
      "examType": "End-Term",
      "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2025/EPHY111L_EndTerm_2025_EvenSem.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1rprKwmB0OCkahjtfK9d76bT1uzVyt4O_/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 247556,
      "sha256": "35f0a335b891a1d9a827f794cee42724033f55fa0f83707fd78c7e977f333f3e",
      "status": "ready"
    },
    {
      "subject": "Mechanics & Electromagnetism",
      "displaySubject": "Mechanics & Electromagnetism",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Mechanics & Electromagnetism — Endsem 2025 (Odd Sem)",
      "paperTitle": "Endsem 2025 (Odd Sem)",
      "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2025/EPHY111L_EndTerm_2025_OddSem.pdf",
      "driveId": "1UWf5gaybZCcKtpskBGFPwIugUyA9boDd",
      "id": "sem1-mechanics-and-electromagnetism-end-term-2025-oddsem",
      "courseCode": "EPHY111L",
      "examType": "End-Term",
      "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2025/EPHY111L_EndTerm_2025_OddSem.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1UWf5gaybZCcKtpskBGFPwIugUyA9boDd/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 263813,
      "sha256": "5a9b88a2fc764f593c417ee3b2a5a31d9a60abab5cc578d8d9dfa1a30b6e956c",
      "status": "ready"
    },
    {
      "subject": "Mechanics & Electromagnetism",
      "displaySubject": "Mechanics & Electromagnetism",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "Mechanics & Electromagnetism — Mid Sem 2025 (Even Sem)",
      "paperTitle": "Mid Sem 2025 (Even Sem)",
      "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2025/EPHY111L_MidTerm_2025_EvenSem.pdf",
      "driveId": "1QOClSCi5Om52XD_q0PGB4hIw6fLEb1L3",
      "id": "sem1-mechanics-and-electromagnetism-mid-term-2025-evensem",
      "courseCode": "EPHY111L",
      "examType": "Mid-Term",
      "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2025/EPHY111L_MidTerm_2025_EvenSem.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1QOClSCi5Om52XD_q0PGB4hIw6fLEb1L3/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 201263,
      "sha256": "344a5bb6f879533379f78257ea5ed62334fbcdeaca2f85cf34567db2d64473d0",
      "status": "ready"
    },
    {
      "subject": "Mechanics & Electromagnetism",
      "displaySubject": "Mechanics & Electromagnetism",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "Mechanics & Electromagnetism — Midsem 2025 (Odd Sem)",
      "paperTitle": "Midsem 2025 (Odd Sem)",
      "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2025/EPHY111L_MidTerm_2025_OddSem.pdf",
      "driveId": "1Id_Ekv-DUxUG024g-MkrLRubGjaime2Q",
      "id": "sem1-mechanics-and-electromagnetism-mid-term-2025-oddsem",
      "courseCode": "EPHY111L",
      "examType": "Mid-Term",
      "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2025/EPHY111L_MidTerm_2025_OddSem.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1Id_Ekv-DUxUG024g-MkrLRubGjaime2Q/view?usp=sharing",
      "pageCount": 1,
      "fileSizeBytes": 202806,
      "sha256": "86031b81cedb60ab1d107bd74b89ffdf74b6a28ed77762b4efee21432af6b4cd",
      "status": "ready"
    },
    {
      "subject": "Mechanics & Electromagnetism",
      "displaySubject": "Mechanics & Electromagnetism",
      "semester": 1,
      "semesters": [
        1
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "Mechanics & Electromagnetism — End Sem 2026 (Even Sem)",
      "paperTitle": "End Sem 2026 (Even Sem)",
      "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2026/EPHY111L_EndTerm_2026_EvenSem.pdf",
      "driveId": "1Q7eYBs1Ho59uLGFvKchWIQ1ubDUHfk6d",
      "id": "sem1-mechanics-and-electromagnetism-end-term-2026-evensem",
      "courseCode": "EPHY111L",
      "examType": "End-Term",
      "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2026/EPHY111L_EndTerm_2026_EvenSem.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1Q7eYBs1Ho59uLGFvKchWIQ1ubDUHfk6d/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 378580,
      "sha256": "c7d25b4b5fd8cc319e5e8905f0a96d9b7136fea70f7699da0e7628af7009407b",
      "status": "ready"
    },
    {
      "subject": "Discrete Mathematics",
      "displaySubject": "Discrete Mathematics",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Discrete Mathematics — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM2-DM/Discrete-Mathematics/End-Term/2025/SEM2-DM_EndTerm_2025.pdf",
      "driveId": "1_gly7-DpAawLIXP2ww8JIzREj_Nivs4_",
      "id": "sem2-discrete-mathematics-end-term-2025",
      "courseCode": "SEM2-DM",
      "examType": "End-Term",
      "localPath": "/papers/SEM2-DM/Discrete-Mathematics/End-Term/2025/SEM2-DM_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1_gly7-DpAawLIXP2ww8JIzREj_Nivs4_/view?usp=sharing",
      "pageCount": 4,
      "fileSizeBytes": 678315,
      "sha256": "41c9cec64cb792fb719c0124a10bc99d6386031aa7cfe875cd3ddae33abdde52",
      "status": "ready"
    },
    {
      "subject": "Discrete Mathematics",
      "displaySubject": "Discrete Mathematics",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "Discrete Mathematics — Midsem 2025",
      "paperTitle": "Midsem 2025",
      "url": "/papers/SEM2-DM/Discrete-Mathematics/Mid-Term/2025/SEM2-DM_MidTerm_2025.pdf",
      "driveId": "1r1XboDX46bJAZzneDSZvVb9Fry_MWQPm",
      "id": "sem2-discrete-mathematics-mid-term-2025",
      "courseCode": "SEM2-DM",
      "examType": "Mid-Term",
      "localPath": "/papers/SEM2-DM/Discrete-Mathematics/Mid-Term/2025/SEM2-DM_MidTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1r1XboDX46bJAZzneDSZvVb9Fry_MWQPm/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 304852,
      "sha256": "c3548ea4923d0fac0479a39ac9b44d484369450b6cc047fed17bb45b834dee2f",
      "status": "ready"
    },
    {
      "subject": "Discrete Mathematics",
      "displaySubject": "Discrete Mathematics",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "Discrete Mathematics — End term 2026",
      "paperTitle": "End term 2026",
      "url": "/papers/SEM2-DM/Discrete-Mathematics/End-Term/2026/SEM2-DM_EndTerm_2026.pdf",
      "driveId": "1Gqj5Otz3WURQLrSRG2DMsv2E4cD3JbfE",
      "id": "sem2-discrete-mathematics-end-term-2026",
      "courseCode": "SEM2-DM",
      "examType": "End-Term",
      "localPath": "/papers/SEM2-DM/Discrete-Mathematics/End-Term/2026/SEM2-DM_EndTerm_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1Gqj5Otz3WURQLrSRG2DMsv2E4cD3JbfE/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 369264,
      "sha256": "78c22cd89ae02b69b98b2c405af7cadf399d7e8b56422597b30bef1396e9dadf",
      "status": "ready"
    },
    {
      "subject": "Environment",
      "displaySubject": "Environment",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Environment — Endsem 2025 (Even Sem)",
      "paperTitle": "Endsem 2025 (Even Sem)",
      "url": "/papers/SEM2-ENVIR/Environment/End-Term/2025/SEM2-ENVIR_EndTerm_2025_EvenSem.pdf",
      "driveId": "1UzcSvKVfFLgzh5JMG4H1oVvKV3aCkoGd",
      "id": "sem2-environment-end-term-2025-evensem",
      "courseCode": "SEM2-ENVIR",
      "examType": "End-Term",
      "localPath": "/papers/SEM2-ENVIR/Environment/End-Term/2025/SEM2-ENVIR_EndTerm_2025_EvenSem.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1UzcSvKVfFLgzh5JMG4H1oVvKV3aCkoGd/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 1869415,
      "sha256": "4bd0a63570f8c48d623a0b40e0dee40707ab46c9f8c9d13eecee742d0bd6043d",
      "status": "ready"
    },
    {
      "subject": "Linear Algebra & ODE",
      "displaySubject": "Linear Algebra & ODE",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Linear Algebra & ODE — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/End-Term/2025/SEM2-LAO_EndTerm_2025.pdf",
      "driveId": "1CmXBWHDVf-Op_GciNYj25-azKBALmszM",
      "id": "sem2-linear-algebra-and-ode-end-term-2025",
      "courseCode": "SEM2-LAO",
      "examType": "End-Term",
      "localPath": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/End-Term/2025/SEM2-LAO_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1CmXBWHDVf-Op_GciNYj25-azKBALmszM/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 161497,
      "sha256": "34fb0a324d8a3f39ebb96dddaf472e6d5fdad570b5473a7b4be4cc03376bcc9f",
      "status": "ready"
    },
    {
      "subject": "Linear Algebra & ODE",
      "displaySubject": "Linear Algebra & ODE",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "Linear Algebra & ODE — Midsem 2025",
      "paperTitle": "Midsem 2025",
      "url": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/Mid-Term/2025/SEM2-LAO_MidTerm_2025.pdf",
      "driveId": "15CNwqP5J05qldXExn55SuVtj2VbrcnyI",
      "id": "sem2-linear-algebra-and-ode-mid-term-2025",
      "courseCode": "SEM2-LAO",
      "examType": "Mid-Term",
      "localPath": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/Mid-Term/2025/SEM2-LAO_MidTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/15CNwqP5J05qldXExn55SuVtj2VbrcnyI/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 72527,
      "sha256": "0d9732ea10f8c676099b9c8c3d910a03274fadda27867fdf160ac3809c9dfd19",
      "status": "ready"
    },
    {
      "subject": "Linear Algebra & ODE",
      "displaySubject": "Linear Algebra & ODE",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "Linear Algebra & ODE — Endsem 2026",
      "paperTitle": "Endsem 2026",
      "url": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/End-Term/2026/SEM2-LAO_EndTerm_2026.pdf",
      "driveId": "1k2jCLTIFOwLTY5zr-qyLH_orGYshrA7k",
      "id": "sem2-linear-algebra-and-ode-end-term-2026",
      "courseCode": "SEM2-LAO",
      "examType": "End-Term",
      "localPath": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/End-Term/2026/SEM2-LAO_EndTerm_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1k2jCLTIFOwLTY5zr-qyLH_orGYshrA7k/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 290504,
      "sha256": "14934b566fb8c26d354f134886a06033babb7342093a90c0a19ee94881f6617f",
      "status": "ready"
    },
    {
      "subject": "OOP (Java)",
      "displaySubject": "OOP (Java)",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Endsem",
      "year": "2022",
      "title": "OOP (Java) — Endsem 2022",
      "paperTitle": "Endsem 2022",
      "url": "/papers/CSET104/OOP-Java/End-Term/2022/CSET104_EndTerm_2022.pdf",
      "driveId": "1G5LglKzccvjlnjF2Ny4rzJrDsvkHPL3d",
      "id": "sem2-oop-java-end-term-2022",
      "courseCode": "CSET104",
      "examType": "End-Term",
      "localPath": "/papers/CSET104/OOP-Java/End-Term/2022/CSET104_EndTerm_2022.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1G5LglKzccvjlnjF2Ny4rzJrDsvkHPL3d/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 1353720,
      "sha256": "3330a7dc3243e07970edb0b963391e54454741b54daee07c07cb9485e764efbf",
      "status": "ready"
    },
    {
      "subject": "OOP (Java)",
      "displaySubject": "OOP (Java)",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "OOP (Java) — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/CSET104/OOP-Java/End-Term/2024/CSET104_EndTerm_2024.pdf",
      "driveId": "1oJvzswQH_DC-DSmRapfQKke3hc-b3lW0",
      "id": "sem2-oop-java-end-term-2024",
      "courseCode": "CSET104",
      "examType": "End-Term",
      "localPath": "/papers/CSET104/OOP-Java/End-Term/2024/CSET104_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1oJvzswQH_DC-DSmRapfQKke3hc-b3lW0/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 2222429,
      "sha256": "e0aa832c4d79398181c40e1001967e1618d7b26978ceba49bf26f422921331af",
      "status": "ready"
    },
    {
      "subject": "OOP (Java)",
      "displaySubject": "OOP (Java)",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Midsem",
      "year": "2024",
      "title": "OOP (Java) — Midsem 2024",
      "paperTitle": "Midsem 2024",
      "url": "/papers/CSET109/OOP-Java/Mid-Term/2024/CSET109_MidTerm_2024.pdf",
      "driveId": "1q4Obylb2K5HdqMWKiHBVoQyWuv4GUAc4",
      "id": "sem2-oop-java-mid-term-2024",
      "courseCode": "CSET109",
      "examType": "Mid-Term",
      "localPath": "/papers/CSET109/OOP-Java/Mid-Term/2024/CSET109_MidTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1q4Obylb2K5HdqMWKiHBVoQyWuv4GUAc4/view?usp=sharing",
      "pageCount": 4,
      "fileSizeBytes": 3397683,
      "sha256": "1473647369199d0d659cc2bb505b264881b4b23c8c3ed011986e6ecd913b849a",
      "status": "ready"
    },
    {
      "subject": "OOP (Java)",
      "displaySubject": "OOP (Java)",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "OOP (Java) — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/CSET104/OOP-Java/End-Term/2025/CSET104_EndTerm_2025.pdf",
      "driveId": "10KvtV3E2rOIo6W7nUgUyaQDYm2kq0tcF",
      "id": "sem2-oop-java-end-term-2025",
      "courseCode": "CSET104",
      "examType": "End-Term",
      "localPath": "/papers/CSET104/OOP-Java/End-Term/2025/CSET104_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/10KvtV3E2rOIo6W7nUgUyaQDYm2kq0tcF/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 310841,
      "sha256": "ece16d7be9799180212e48bed9dc46ee2c0bbe6f17c6bb6c9c5849cdc2a36429",
      "status": "ready"
    },
    {
      "subject": "OOP (Java)",
      "displaySubject": "OOP (Java)",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "OOP (Java) — Midsem 2025",
      "paperTitle": "Midsem 2025",
      "url": "/papers/CSET104/OOP-Java/Mid-Term/2025/CSET104_MidTerm_2025.pdf",
      "driveId": "1yTouWtGyNqnBKW-UqJQvLyXNeBF1HIpM",
      "id": "sem2-oop-java-mid-term-2025",
      "courseCode": "CSET104",
      "examType": "Mid-Term",
      "localPath": "/papers/CSET104/OOP-Java/Mid-Term/2025/CSET104_MidTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1yTouWtGyNqnBKW-UqJQvLyXNeBF1HIpM/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 1362994,
      "sha256": "647072b2ddc04e7507c93d2566399176d5b8010d07aa1e61bc72dd395b698246",
      "status": "ready"
    },
    {
      "subject": "OOP (Java)",
      "displaySubject": "OOP (Java)",
      "semester": 2,
      "semesters": [
        2
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "OOP (Java) — Endsem 2026",
      "paperTitle": "Endsem 2026",
      "url": "/papers/CSET104/OOP-Java/End-Term/2026/CSET104_EndTerm_2026.pdf",
      "driveId": "1XDh1JohF5X1p5J9UrjMbdIZbchmtOsBz",
      "id": "sem2-oop-java-end-term-2026",
      "courseCode": "CSET104",
      "examType": "End-Term",
      "localPath": "/papers/CSET104/OOP-Java/End-Term/2026/CSET104_EndTerm_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1XDh1JohF5X1p5J9UrjMbdIZbchmtOsBz/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 434742,
      "sha256": "59137fd1462dad4676549b6c66a420c5a4f6c3febad4438e18d4a74f507a9af1",
      "status": "ready"
    },
    {
      "subject": "DBMS",
      "displaySubject": "DBMS",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2023",
      "title": "DBMS — Endsem 2023",
      "paperTitle": "Endsem 2023",
      "url": "/papers/CSET201/DBMS/End-Term/2023/CSET201_EndTerm_2023.pdf",
      "driveId": "1FwAqbJQHQqxKSe_ECr22tGqrdbnml7ZH",
      "id": "sem3-dbms-end-term-2023",
      "courseCode": "CSET201",
      "examType": "End-Term",
      "localPath": "/papers/CSET201/DBMS/End-Term/2023/CSET201_EndTerm_2023.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1FwAqbJQHQqxKSe_ECr22tGqrdbnml7ZH/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 761030,
      "sha256": "c1049c98f1555ec4756d91308196a13d5e4804fd269cf82ae78f1e1d089de73d",
      "status": "ready"
    },
    {
      "subject": "DBMS",
      "displaySubject": "DBMS",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "DBMS — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/CSET201/DBMS/End-Term/2024/CSET201_EndTerm_2024.pdf",
      "driveId": "1fTS5rRy1XAGfM3PlvxqTDTN1hLT7vj_s",
      "id": "sem3-dbms-end-term-2024",
      "courseCode": "CSET201",
      "examType": "End-Term",
      "localPath": "/papers/CSET201/DBMS/End-Term/2024/CSET201_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1fTS5rRy1XAGfM3PlvxqTDTN1hLT7vj_s/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 673771,
      "sha256": "9b7d7e9da095104d2f1a0877e7250d1730789a931581dd78f1bd664c451b2234",
      "status": "ready"
    },
    {
      "subject": "DBMS",
      "displaySubject": "DBMS",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "DBMS — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/CSET201/DBMS/End-Term/2025/CSET201_EndTerm_2025.pdf",
      "driveId": "1SrKFLVaqVcxe1XtE9P369_AfdO8v6WiN",
      "id": "sem3-dbms-end-term-2025",
      "courseCode": "CSET201",
      "examType": "End-Term",
      "localPath": "/papers/CSET201/DBMS/End-Term/2025/CSET201_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1SrKFLVaqVcxe1XtE9P369_AfdO8v6WiN/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 287843,
      "sha256": "f0b4bbaff894d45a05672c907b3e1dcf84ea4f89ef4d5aae6ed1d6be9579db08",
      "status": "ready"
    },
    {
      "subject": "Data Analysis (Python)",
      "displaySubject": "Data Analysis (Python)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "Data Analysis (Python) — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/SEM3-DAP/Data-Analysis-Python/End-Term/2024/SEM3-DAP_EndTerm_2024.pdf",
      "driveId": "1lFRhQCmM50S-yMpFPa_nNH995EJtnrVf",
      "id": "sem3-data-analysis-python-end-term-2024",
      "courseCode": "SEM3-DAP",
      "examType": "End-Term",
      "localPath": "/papers/SEM3-DAP/Data-Analysis-Python/End-Term/2024/SEM3-DAP_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1lFRhQCmM50S-yMpFPa_nNH995EJtnrVf/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 771597,
      "sha256": "1404151d423b6dcf23736a3280637eb03f2082cf728f173e9ad313ad8534ae38",
      "status": "ready"
    },
    {
      "subject": "Data Structures (C++)",
      "displaySubject": "Data Structures (C++)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2023",
      "title": "Data Structures (C++) — Endsem 2023",
      "paperTitle": "Endsem 2023",
      "url": "/papers/CSET202/Data-Structures-C/End-Term/2023/CSET202_EndTerm_2023.pdf",
      "driveId": "1uCOQrQEfoHrUS3B5taPsQ4Tw_noEEx7t",
      "id": "sem3-data-structures-c-end-term-2023",
      "courseCode": "CSET202",
      "examType": "End-Term",
      "localPath": "/papers/CSET202/Data-Structures-C/End-Term/2023/CSET202_EndTerm_2023.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1uCOQrQEfoHrUS3B5taPsQ4Tw_noEEx7t/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 1439967,
      "sha256": "2670e2f4f75f4e5d5c4d546d412d2e744294e2520ab79e53ef41849eb3fd0b6e",
      "status": "ready"
    },
    {
      "subject": "Data Structures (C++)",
      "displaySubject": "Data Structures (C++)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "Data Structures (C++) — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/CSET202/Data-Structures-C/End-Term/2024/CSET202_EndTerm_2024.pdf",
      "driveId": "11Eap3PBtVLqDbGxg5vnMG6DGrHCHfx7X",
      "id": "sem3-data-structures-c-end-term-2024",
      "courseCode": "CSET202",
      "examType": "End-Term",
      "localPath": "/papers/CSET202/Data-Structures-C/End-Term/2024/CSET202_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/11Eap3PBtVLqDbGxg5vnMG6DGrHCHfx7X/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 998817,
      "sha256": "f0ec8d8ad80879758bdae93ba0b39cdfa631f701c43d4eb2915a3647b15b6c12",
      "status": "ready"
    },
    {
      "subject": "Data Structures (C++)",
      "displaySubject": "Data Structures (C++)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Midsem",
      "year": "2024",
      "title": "Data Structures (C++) — Midsem 2024",
      "paperTitle": "Midsem 2024",
      "url": "/papers/CSET202/Data-Structures-C/Mid-Term/2024/CSET202_MidTerm_2024.pdf",
      "driveId": "10rEneAEOVP-wKHaIU_Pk0G0RWDMW6p6N",
      "id": "sem3-data-structures-c-mid-term-2024",
      "courseCode": "CSET202",
      "examType": "Mid-Term",
      "localPath": "/papers/CSET202/Data-Structures-C/Mid-Term/2024/CSET202_MidTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/10rEneAEOVP-wKHaIU_Pk0G0RWDMW6p6N/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 1244883,
      "sha256": "42622bf8afaeeb5faa0b0c9cd0bff15bf4099d5e44c1b942e82ddd2967d77d63",
      "status": "ready"
    },
    {
      "subject": "Data Structures (C++)",
      "displaySubject": "Data Structures (C++)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Data Structures (C++) — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/CSET202/Data-Structures-C/End-Term/2025/CSET202_EndTerm_2025.pdf",
      "driveId": "1L7wssCE1dwLPfqUROTE9MMkDVzSjeAiJ",
      "id": "sem3-data-structures-c-end-term-2025",
      "courseCode": "CSET202",
      "examType": "End-Term",
      "localPath": "/papers/CSET202/Data-Structures-C/End-Term/2025/CSET202_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1L7wssCE1dwLPfqUROTE9MMkDVzSjeAiJ/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 395028,
      "sha256": "afb58452e0649aa70c7387c18f9aeea9875ac43ff755ed1d11d346766cd577b1",
      "status": "ready"
    },
    {
      "subject": "Data Structures (C++)",
      "displaySubject": "Data Structures (C++)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "Data Structures (C++) — Midsem 2025",
      "paperTitle": "Midsem 2025",
      "url": "/papers/CSET202/Data-Structures-C/Mid-Term/2025/CSET202_MidTerm_2025.pdf",
      "driveId": "1-O748iAfoXZ2_-oXyok-nlm6Ftbz_RBS",
      "id": "sem3-data-structures-c-mid-term-2025",
      "courseCode": "CSET202",
      "examType": "Mid-Term",
      "localPath": "/papers/CSET202/Data-Structures-C/Mid-Term/2025/CSET202_MidTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1-O748iAfoXZ2_-oXyok-nlm6Ftbz_RBS/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 1598653,
      "sha256": "1d153205a46d418ee958c19ab2b6f934f41a7b9b5c12a7ba5437cff92ef0ac0d",
      "status": "ready"
    },
    {
      "subject": "Microprocessors & CA",
      "displaySubject": "Microprocessors & CA",
      "semester": 3,
      "semesters": [
        3,
        4
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "Microprocessors & CA — End term 2026",
      "paperTitle": "End term 2026",
      "url": "/papers/SEM3-MC/Microprocessors-and-CA/End-Term/2026/SEM3-MC_EndTerm_2026.pdf",
      "driveId": "1LWsyMtQCvoksa-k-39JomyNYNapLJp73",
      "id": "sem3-microprocessors-and-ca-end-term-2026",
      "courseCode": "SEM3-MC",
      "examType": "End-Term",
      "localPath": "/papers/SEM3-MC/Microprocessors-and-CA/End-Term/2026/SEM3-MC_EndTerm_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1LWsyMtQCvoksa-k-39JomyNYNapLJp73/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 984410,
      "sha256": "caa8a7355eef466316c969634509796f71cd7788fe2d881d4d96078ee3e33fda",
      "status": "ready"
    },
    {
      "subject": "Probability & Statistics",
      "displaySubject": "Probability & Statistics",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2023",
      "title": "Probability & Statistics — Endsem 2023",
      "paperTitle": "Endsem 2023",
      "url": "/papers/CSET240/Probability-and-Statistics/End-Term/2023/CSET240_EndTerm_2023.pdf",
      "driveId": "1Oh2HJtIoFri-A0wyicq5wA4yG5S8G8x6",
      "id": "sem3-probability-and-statistics-end-term-2023",
      "courseCode": "CSET240",
      "examType": "End-Term",
      "localPath": "/papers/CSET240/Probability-and-Statistics/End-Term/2023/CSET240_EndTerm_2023.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1Oh2HJtIoFri-A0wyicq5wA4yG5S8G8x6/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 576377,
      "sha256": "db694acec1ba6d1f8394060a7a66515d6b0359f425f89d3ddee9bf223534abb3",
      "status": "ready"
    },
    {
      "subject": "Probability & Statistics",
      "displaySubject": "Probability & Statistics",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "Probability & Statistics — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/CSET240/Probability-and-Statistics/End-Term/2024/CSET240_EndTerm_2024.pdf",
      "driveId": "1imLBE8EBO7L_uJwY9NDYFY7j2gjhWU3C",
      "id": "sem3-probability-and-statistics-end-term-2024",
      "courseCode": "CSET240",
      "examType": "End-Term",
      "localPath": "/papers/CSET240/Probability-and-Statistics/End-Term/2024/CSET240_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1imLBE8EBO7L_uJwY9NDYFY7j2gjhWU3C/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 778213,
      "sha256": "003d705ff6d53859daf966fc547fa14b1c279bd12350a20b63f7dc8855254f9b",
      "status": "ready"
    },
    {
      "subject": "Probability & Statistics",
      "displaySubject": "Probability & Statistics",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Probability & Statistics — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/CSET240/Probability-and-Statistics/End-Term/2025/CSET240_EndTerm_2025.pdf",
      "driveId": "1U8e7TExeu7m0b3Dg7GPfTwjNQeEB0U_U",
      "id": "sem3-probability-and-statistics-end-term-2025",
      "courseCode": "CSET240",
      "examType": "End-Term",
      "localPath": "/papers/CSET240/Probability-and-Statistics/End-Term/2025/CSET240_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1U8e7TExeu7m0b3Dg7GPfTwjNQeEB0U_U/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 555115,
      "sha256": "4ecd2d802fede1573514eaef5b497ad736781ef42b311074a3ae65a32beb41ef",
      "status": "ready"
    },
    {
      "subject": "Probability & Statistics",
      "displaySubject": "Probability & Statistics",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "Probability & Statistics — Midsem 2025",
      "paperTitle": "Midsem 2025",
      "url": "/papers/CSET240/Probability-and-Statistics/Mid-Term/2025/CSET240_MidTerm_2025.pdf",
      "driveId": "1WDe8cIwQRBrPo1jwi8xtVNUtmWvENg6C",
      "id": "sem3-probability-and-statistics-mid-term-2025",
      "courseCode": "CSET240",
      "examType": "Mid-Term",
      "localPath": "/papers/CSET240/Probability-and-Statistics/Mid-Term/2025/CSET240_MidTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1WDe8cIwQRBrPo1jwi8xtVNUtmWvENg6C/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 1372585,
      "sha256": "9db8726373aee458c981e2ce916b7e856b5e3879b3ab53945b9fdb1ac9f0c604",
      "status": "ready"
    },
    {
      "subject": "Statistical Machine Learning (SML)",
      "displaySubject": "SML (Machine Learning)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Midsem",
      "year": "2023",
      "title": "SML (Machine Learning) — Midsem 2023",
      "paperTitle": "Midsem 2023",
      "url": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2023/CSET211_MidTerm_2023.pdf",
      "driveId": "10cGKB3K0xUcnFiRBHzD2I2f7dkl8yMJV",
      "id": "sem3-statistical-machine-learning-sml-mid-term-2023",
      "courseCode": "CSET211",
      "examType": "Mid-Term",
      "localPath": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2023/CSET211_MidTerm_2023.pdf",
      "sourceUrl": "https://drive.google.com/file/d/10cGKB3K0xUcnFiRBHzD2I2f7dkl8yMJV/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 681854,
      "sha256": "6d7ecb9607223a8bcbb8e9a8b324605db80ffb7c282111268f1181b25bd12e31",
      "status": "ready"
    },
    {
      "subject": "Statistical Machine Learning (SML)",
      "displaySubject": "SML (Machine Learning)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "SML (Machine Learning) — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/CSET211/Statistical-Machine-Learning-SML/End-Term/2024/CSET211_EndTerm_2024.pdf",
      "driveId": "1F9TsTDMAQfjn4WPN830HOfCU-xWJNiSZ",
      "id": "sem3-statistical-machine-learning-sml-end-term-2024",
      "courseCode": "CSET211",
      "examType": "End-Term",
      "localPath": "/papers/CSET211/Statistical-Machine-Learning-SML/End-Term/2024/CSET211_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1F9TsTDMAQfjn4WPN830HOfCU-xWJNiSZ/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 183510,
      "sha256": "fc04f7773272644601c72ac46d88297a45edc64b2ddb0c98131cb1a2d3049a0b",
      "status": "ready"
    },
    {
      "subject": "Statistical Machine Learning (SML)",
      "displaySubject": "SML (Machine Learning)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Midsem",
      "year": "2024",
      "title": "SML (Machine Learning) — Midsem 2024",
      "paperTitle": "Midsem 2024",
      "url": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2024/CSET211_MidTerm_2024.pdf",
      "driveId": "11A2Wtm_Bwli_8ovEcMbcLcJYMebwkBfc",
      "id": "sem3-statistical-machine-learning-sml-mid-term-2024",
      "courseCode": "CSET211",
      "examType": "Mid-Term",
      "localPath": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2024/CSET211_MidTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/11A2Wtm_Bwli_8ovEcMbcLcJYMebwkBfc/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 332498,
      "sha256": "4883e6dc3e2ddfcef647ff4bb3933758e02494cd0e796dcf589f88e01a54241d",
      "status": "ready"
    },
    {
      "subject": "Statistical Machine Learning (SML)",
      "displaySubject": "SML (Machine Learning)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "SML (Machine Learning) — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/CSET211/Statistical-Machine-Learning-SML/End-Term/2025/CSET211_EndTerm_2025.pdf",
      "driveId": "1Rrh0qLWPu2QzioSMjUWieqLb3G7arwqt",
      "id": "sem3-statistical-machine-learning-sml-end-term-2025",
      "courseCode": "CSET211",
      "examType": "End-Term",
      "localPath": "/papers/CSET211/Statistical-Machine-Learning-SML/End-Term/2025/CSET211_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1Rrh0qLWPu2QzioSMjUWieqLb3G7arwqt/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 1723460,
      "sha256": "193219d9fe2bee33cd7b786253112fda06bbabe1b2083c5678531255d8411558",
      "status": "ready"
    },
    {
      "subject": "Statistical Machine Learning (SML)",
      "displaySubject": "SML (Machine Learning)",
      "semester": 3,
      "semesters": [
        3
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "SML (Machine Learning) — Midsem 2025",
      "paperTitle": "Midsem 2025",
      "url": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2025/CSET211_MidTerm_2025.pdf",
      "driveId": "1epuRQ9YcexCGA3MtUi-u0mnlv352_291",
      "id": "sem3-statistical-machine-learning-sml-mid-term-2025",
      "courseCode": "CSET211",
      "examType": "Mid-Term",
      "localPath": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2025/CSET211_MidTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1epuRQ9YcexCGA3MtUi-u0mnlv352_291/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 1333341,
      "sha256": "9dcddaddff7fc4b06d1472f84807560016b9745ce84509dca07b3892811f1731",
      "status": "ready"
    },
    {
      "subject": "AI & ML",
      "displaySubject": "AI & ML",
      "semester": 4,
      "semesters": [
        4,
        5
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "AI & ML — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/CSET312/AI-and-ML/End-Term/2025/CSET312_EndTerm_2025.pdf",
      "driveId": "1dTHrJ9yhpnMNJo6A21wVUlBeIwvFu5il",
      "id": "sem4-ai-and-ml-end-term-2025",
      "courseCode": "CSET312",
      "examType": "End-Term",
      "localPath": "/papers/CSET312/AI-and-ML/End-Term/2025/CSET312_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1dTHrJ9yhpnMNJo6A21wVUlBeIwvFu5il/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 135237,
      "sha256": "37b57601d6703c57fee127a954a3144d5e2c92783b81198944492b37877272e9",
      "status": "ready"
    },
    {
      "subject": "AI & ML",
      "displaySubject": "AI & ML",
      "semester": 4,
      "semesters": [
        4,
        5
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "AI & ML — End term 2026",
      "paperTitle": "End term 2026",
      "url": "/papers/CSET312/AI-and-ML/End-Term/2026/CSET312_EndTerm_2026.pdf",
      "driveId": "1sAXT5qoytXRol2tzBbhjNY3UTzUuhgPa",
      "id": "sem4-ai-and-ml-end-term-2026",
      "courseCode": "CSET312",
      "examType": "End-Term",
      "localPath": "/papers/CSET312/AI-and-ML/End-Term/2026/CSET312_EndTerm_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1sAXT5qoytXRol2tzBbhjNY3UTzUuhgPa/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 2070081,
      "sha256": "c044061f01fb101e29854ccd64dec7efd6e1263d801e5971bcf79b397129c7ea",
      "status": "ready"
    },
    {
      "subject": "Computer Networks",
      "displaySubject": "Computer Networks",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "Computer Networks — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/SEM4-CN/Computer-Networks/End-Term/2024/SEM4-CN_EndTerm_2024.pdf",
      "driveId": "1SHJgwwiGQuNXJkuwyQkjut6tW1VzV2tK",
      "id": "sem4-computer-networks-end-term-2024",
      "courseCode": "SEM4-CN",
      "examType": "End-Term",
      "localPath": "/papers/SEM4-CN/Computer-Networks/End-Term/2024/SEM4-CN_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1SHJgwwiGQuNXJkuwyQkjut6tW1VzV2tK/view?usp=sharing",
      "pageCount": 4,
      "fileSizeBytes": 180760,
      "sha256": "fad48836ce1cc3e226a68f2d67732be85c1c67829e81a7f3097ae413a6c74d77",
      "status": "ready"
    },
    {
      "subject": "Computer Networks",
      "displaySubject": "Computer Networks",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Computer Networks — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM4-CN/Computer-Networks/End-Term/2025/SEM4-CN_EndTerm_2025.pdf",
      "driveId": "1U2-B5376Q6-N8LgSGYV6u2BTbUvzk7Pk",
      "id": "sem4-computer-networks-end-term-2025",
      "courseCode": "SEM4-CN",
      "examType": "End-Term",
      "localPath": "/papers/SEM4-CN/Computer-Networks/End-Term/2025/SEM4-CN_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1U2-B5376Q6-N8LgSGYV6u2BTbUvzk7Pk/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 417588,
      "sha256": "55ebf8081088bc7075900c4b7399225b855ceb74805c7976569cf6db4c2eb6bc",
      "status": "ready"
    },
    {
      "subject": "Computer Networks",
      "displaySubject": "Computer Networks",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "Computer Networks — End term 2026",
      "paperTitle": "End term 2026",
      "url": "/papers/SEM4-CN/Computer-Networks/End-Term/2026/SEM4-CN_EndTerm_2026.pdf",
      "driveId": "1qQDvtyUuQVG0hKlxbWJRdeD5aVEhlBNJ",
      "id": "sem4-computer-networks-end-term-2026",
      "courseCode": "SEM4-CN",
      "examType": "End-Term",
      "localPath": "/papers/SEM4-CN/Computer-Networks/End-Term/2026/SEM4-CN_EndTerm_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1qQDvtyUuQVG0hKlxbWJRdeD5aVEhlBNJ/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 1261723,
      "sha256": "827798052264bac4f80f4409b8d0f8d1ce405da9d87f2398b1c43e6e7a8fc52a",
      "status": "ready"
    },
    {
      "subject": "DAA (Algorithms)",
      "displaySubject": "DAA (Algorithms)",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Endsem",
      "year": "2022",
      "title": "DAA (Algorithms) — Endsem 2022",
      "paperTitle": "Endsem 2022",
      "url": "/papers/CSET244/DAA-Algorithms/End-Term/2022/CSET244_EndTerm_2022.pdf",
      "driveId": "1yNlqHDXXRdIPY6Qr-EjMYuU_HDgD9YFL",
      "id": "sem4-daa-algorithms-end-term-2022",
      "courseCode": "CSET244",
      "examType": "End-Term",
      "localPath": "/papers/CSET244/DAA-Algorithms/End-Term/2022/CSET244_EndTerm_2022.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1yNlqHDXXRdIPY6Qr-EjMYuU_HDgD9YFL/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 84738,
      "sha256": "11bce086107f5baee296a6cf774707afd1eb6422f1a0d6dbcfdd1c4d64653c12",
      "status": "ready"
    },
    {
      "subject": "DAA (Algorithms)",
      "displaySubject": "DAA (Algorithms)",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "DAA (Algorithms) — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/CSET244/DAA-Algorithms/End-Term/2024/CSET244_EndTerm_2024.pdf",
      "driveId": "1PVAItD43AyObK3AiawS81vTaHfG3esI3",
      "id": "sem4-daa-algorithms-end-term-2024",
      "courseCode": "CSET244",
      "examType": "End-Term",
      "localPath": "/papers/CSET244/DAA-Algorithms/End-Term/2024/CSET244_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1PVAItD43AyObK3AiawS81vTaHfG3esI3/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 139452,
      "sha256": "123011cd661859f9233a263faf49a843186797ae8f7b5f260b084c0274392eb4",
      "status": "ready"
    },
    {
      "subject": "DAA (Algorithms)",
      "displaySubject": "DAA (Algorithms)",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "DAA (Algorithms) — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/CSET244/DAA-Algorithms/End-Term/2025/CSET244_EndTerm_2025.pdf",
      "driveId": "1UAHDHrSzsIjdrEqXJ7Hgb2Vm1zisqil_",
      "id": "sem4-daa-algorithms-end-term-2025",
      "courseCode": "CSET244",
      "examType": "End-Term",
      "localPath": "/papers/CSET244/DAA-Algorithms/End-Term/2025/CSET244_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1UAHDHrSzsIjdrEqXJ7Hgb2Vm1zisqil_/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 1010019,
      "sha256": "91a65af2226c412d62ab4eb89d6a376b231b0717f297f2a6066ac3caf9d04528",
      "status": "ready"
    },
    {
      "subject": "DAA (Algorithms)",
      "displaySubject": "DAA (Algorithms)",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "DAA (Algorithms) — Midsem 2025",
      "paperTitle": "Midsem 2025",
      "url": "/papers/CSET244/DAA-Algorithms/Mid-Term/2025/CSET244_MidTerm_2025.pdf",
      "driveId": "18ETcd7jKEqxBbxtZoANfeJmPpsJ4Apun",
      "id": "sem4-daa-algorithms-mid-term-2025",
      "courseCode": "CSET244",
      "examType": "Mid-Term",
      "localPath": "/papers/CSET244/DAA-Algorithms/Mid-Term/2025/CSET244_MidTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/18ETcd7jKEqxBbxtZoANfeJmPpsJ4Apun/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 142475,
      "sha256": "1288255af3dadb35f1276621efa9e46d43defc0a7dd3d7b0a40c49b521430469",
      "status": "ready"
    },
    {
      "subject": "DAA (Algorithms)",
      "displaySubject": "DAA (Algorithms)",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "DAA (Algorithms) — End term 2026",
      "paperTitle": "End term 2026",
      "url": "/papers/CSET244/DAA-Algorithms/End-Term/2026/CSET244_EndTerm_2026.pdf",
      "driveId": "1Nvqp4hiuyNzVmfBA5fAB2SCoTQY02aGI",
      "id": "sem4-daa-algorithms-end-term-2026",
      "courseCode": "CSET244",
      "examType": "End-Term",
      "localPath": "/papers/CSET244/DAA-Algorithms/End-Term/2026/CSET244_EndTerm_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1Nvqp4hiuyNzVmfBA5fAB2SCoTQY02aGI/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 1347589,
      "sha256": "7136b6777b602acc6739a7efbc535ee927c3be3f8b614e6461b1ae1de4126f93",
      "status": "ready"
    },
    {
      "subject": "Operating Systems",
      "displaySubject": "Operating Systems",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "Operating Systems — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/SEM4-OS/Operating-Systems/End-Term/2024/SEM4-OS_EndTerm_2024.pdf",
      "driveId": "1TZtoSwUg7jL0wZ3OFNHMCR6SZx9D9zxS",
      "id": "sem4-operating-systems-end-term-2024",
      "courseCode": "SEM4-OS",
      "examType": "End-Term",
      "localPath": "/papers/SEM4-OS/Operating-Systems/End-Term/2024/SEM4-OS_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1TZtoSwUg7jL0wZ3OFNHMCR6SZx9D9zxS/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 125891,
      "sha256": "4075be3a7118003a23b8765b288e44514d3be282d5fc65929fd6728cdb99a935",
      "status": "ready"
    },
    {
      "subject": "Operating Systems",
      "displaySubject": "Operating Systems",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Operating Systems — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM4-OS/Operating-Systems/End-Term/2025/SEM4-OS_EndTerm_2025.pdf",
      "driveId": "1rvJEAu89tVDL9LwRdXkfrCBN46guXdPj",
      "id": "sem4-operating-systems-end-term-2025",
      "courseCode": "SEM4-OS",
      "examType": "End-Term",
      "localPath": "/papers/SEM4-OS/Operating-Systems/End-Term/2025/SEM4-OS_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1rvJEAu89tVDL9LwRdXkfrCBN46guXdPj/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 214986,
      "sha256": "62381ae2f5260aff9177cf71985ce7ce052c5ad7fc094f4bfbeb5f41ad18a4f7",
      "status": "ready"
    },
    {
      "subject": "Operating Systems",
      "displaySubject": "Operating Systems",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Midsem",
      "year": "2025",
      "title": "Operating Systems — Midsem 2025",
      "paperTitle": "Midsem 2025",
      "url": "/papers/SEM4-OS/Operating-Systems/Mid-Term/2025/SEM4-OS_MidTerm_2025.pdf",
      "driveId": "1hBUt2Q60kvYlU4pjlaLTNVkYKkYu-ES4",
      "id": "sem4-operating-systems-mid-term-2025",
      "courseCode": "SEM4-OS",
      "examType": "Mid-Term",
      "localPath": "/papers/SEM4-OS/Operating-Systems/Mid-Term/2025/SEM4-OS_MidTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1hBUt2Q60kvYlU4pjlaLTNVkYKkYu-ES4/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 112671,
      "sha256": "b86942207d48cbfa6756d649af4a53c4bfe3fac276af793098f09a423827b4d0",
      "status": "ready"
    },
    {
      "subject": "Operating Systems",
      "displaySubject": "Operating Systems",
      "semester": 4,
      "semesters": [
        4
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "Operating Systems — End term 2026",
      "paperTitle": "End term 2026",
      "url": "/papers/SEM4-OS/Operating-Systems/End-Term/2026/SEM4-OS_EndTerm_2026.pdf",
      "driveId": "1kSwk8vuuqFWTG-Q1-mKxGb5xp9XVxdM0",
      "id": "sem4-operating-systems-end-term-2026",
      "courseCode": "SEM4-OS",
      "examType": "End-Term",
      "localPath": "/papers/SEM4-OS/Operating-Systems/End-Term/2026/SEM4-OS_EndTerm_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1kSwk8vuuqFWTG-Q1-mKxGb5xp9XVxdM0/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 2355738,
      "sha256": "c9423ae852b9b835e82bef30ded57e4612641064dc01fe67b2cbfe8cc88c4f99",
      "status": "ready"
    },
    {
      "subject": "AI and Society",
      "displaySubject": "AI and Society",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "AI and Society — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM5-AAS/AI-and-Society/End-Term/2025/SEM5-AAS_EndTerm_2025.pdf",
      "driveId": "1dLTKHuVJXyuihGFqqCODWG1sjIIki-43",
      "id": "sem5-ai-and-society-end-term-2025",
      "courseCode": "SEM5-AAS",
      "examType": "End-Term",
      "localPath": "/papers/SEM5-AAS/AI-and-Society/End-Term/2025/SEM5-AAS_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1dLTKHuVJXyuihGFqqCODWG1sjIIki-43/view?usp=sharing",
      "pageCount": 6,
      "fileSizeBytes": 108549,
      "sha256": "7c9c69f2129b82787d674280215597e618ae621d42bf24b776569af1c15ae0a9",
      "status": "ready"
    },
    {
      "subject": "Automata / Theory of Computation",
      "displaySubject": "Automata / Theory of Computation",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem",
      "year": "2023",
      "title": "Automata / Theory of Computation — Endsem 2023",
      "paperTitle": "Endsem 2023",
      "url": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term/2023/SEM5-ATOC_EndTerm_2023.pdf",
      "driveId": "1p5vDyW6TGMV7UJ4wjmmezP4y8Ob-r2jC",
      "id": "sem5-automata-theory-of-computation-end-term-2023",
      "courseCode": "SEM5-ATOC",
      "examType": "End-Term",
      "localPath": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term/2023/SEM5-ATOC_EndTerm_2023.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1p5vDyW6TGMV7UJ4wjmmezP4y8Ob-r2jC/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 111241,
      "sha256": "42a0beff5b4aa7c87f6f150c73df06f38af4f23aadee6d08c61771d23c137e4f",
      "status": "ready"
    },
    {
      "subject": "Automata / Theory of Computation",
      "displaySubject": "Automata / Theory of Computation",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem (Make-up)",
      "year": "2024",
      "title": "Automata / Theory of Computation — Make-up 2024",
      "paperTitle": "Make-up 2024",
      "url": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2024/SEM5-ATOC_EndTerm_Makeup_2024.pdf",
      "driveId": "1u8XCY6Sf5WFQKjTqbubhNXRossb8PgKM",
      "id": "sem5-automata-theory-of-computation-end-term-makeup-2024",
      "courseCode": "SEM5-ATOC",
      "examType": "End-Term-Makeup",
      "localPath": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2024/SEM5-ATOC_EndTerm_Makeup_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1u8XCY6Sf5WFQKjTqbubhNXRossb8PgKM/view?usp=sharing",
      "pageCount": 4,
      "fileSizeBytes": 134823,
      "sha256": "837839d980bb6209cf3d3ca501f8e74d75ed3db8aed7074ae5f9b68650d8bbca",
      "status": "ready"
    },
    {
      "subject": "Automata / Theory of Computation",
      "displaySubject": "Automata / Theory of Computation",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem (Make-up)",
      "year": "2025",
      "title": "Automata / Theory of Computation — Endsem (Make-up 2025)",
      "paperTitle": "Endsem (Make-up 2025)",
      "url": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2025/SEM5-ATOC_EndTerm_Makeup_2025.pdf",
      "driveId": "19TLWwUraBxzcfVXLM8JOQ0LLQMBQHkHy",
      "id": "sem5-automata-theory-of-computation-end-term-makeup-2025",
      "courseCode": "SEM5-ATOC",
      "examType": "End-Term-Makeup",
      "localPath": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2025/SEM5-ATOC_EndTerm_Makeup_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/19TLWwUraBxzcfVXLM8JOQ0LLQMBQHkHy/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 66362,
      "sha256": "e51c89e24c50d3132348d60111b75b3a152388546a2b58e3719fcf7adf9c4f65",
      "status": "ready"
    },
    {
      "subject": "Automata / Theory of Computation",
      "displaySubject": "Automata / Theory of Computation",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem (Make-up)",
      "year": "2025",
      "title": "Automata / Theory of Computation — Endsem Makeup (2025)",
      "paperTitle": "Endsem Makeup (2025)",
      "url": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2025/SEM5-ATOC_EndTerm_Makeup_2025_Set2.pdf",
      "driveId": "1dBE6i66r0QHmnWakzENjhoYAVlEwzPea",
      "id": "sem5-automata-theory-of-computation-end-term-makeup-2025-ewzpea",
      "courseCode": "SEM5-ATOC",
      "examType": "End-Term-Makeup",
      "localPath": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2025/SEM5-ATOC_EndTerm_Makeup_2025_Set2.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1dBE6i66r0QHmnWakzENjhoYAVlEwzPea/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 103657,
      "sha256": "b3f0bce75595f4b253edf2b02ef7431acb9e3e69e00dc99169bf060da1f620a5",
      "status": "ready"
    },
    {
      "subject": "Automata / Theory of Computation",
      "displaySubject": "Automata / Theory of Computation",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem",
      "year": "2026",
      "title": "Automata / Theory of Computation — End Sem Suppli (2026)",
      "paperTitle": "End Sem Suppli (2026)",
      "url": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Supplementary/2026/SEM5-ATOC_EndTerm_Suppli_2026.pdf",
      "driveId": "1nHSCIy8B4AYvLyKOrEKk8OdcgJHBf2p_",
      "id": "sem5-automata-theory-of-computation-end-term-supplementary-2026",
      "courseCode": "SEM5-ATOC",
      "examType": "End-Term-Supplementary",
      "localPath": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Supplementary/2026/SEM5-ATOC_EndTerm_Suppli_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1nHSCIy8B4AYvLyKOrEKk8OdcgJHBf2p_/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 81014,
      "sha256": "fb3e36e877137123525268e681cad19a6e4b453d6176d15a04453cd63fca75fe",
      "status": "ready"
    },
    {
      "subject": "Image Video Processing",
      "displaySubject": "Image Video Processing",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem",
      "year": "2024",
      "title": "Image Video Processing — Endsem 2024",
      "paperTitle": "Endsem 2024",
      "url": "/papers/SEM5-IVP/Image-Video-Processing/End-Term/2024/SEM5-IVP_EndTerm_2024.pdf",
      "driveId": "1F5NlNx3lCaYZui5DRtPTYWTLtaXjq4Pa",
      "id": "sem5-image-video-processing-end-term-2024",
      "courseCode": "SEM5-IVP",
      "examType": "End-Term",
      "localPath": "/papers/SEM5-IVP/Image-Video-Processing/End-Term/2024/SEM5-IVP_EndTerm_2024.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1F5NlNx3lCaYZui5DRtPTYWTLtaXjq4Pa/view?usp=sharing",
      "pageCount": 5,
      "fileSizeBytes": 149435,
      "sha256": "6d39e87ab66a49adacb64d0d345fdf1a5d3072519e21a9a5045dcce8c5b010b3",
      "status": "ready"
    },
    {
      "subject": "Image Video Processing",
      "displaySubject": "Image Video Processing",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem (Make-up)",
      "year": "2025",
      "title": "Image Video Processing — Endsem Makeup (2025)",
      "paperTitle": "Endsem Makeup (2025)",
      "url": "/papers/SEM5-IVP/Image-Video-Processing/End-Term-Makeup/2025/SEM5-IVP_EndTerm_Makeup_2025.pdf",
      "driveId": "1GELxbzSnpqhWrTk9PNX83kcd-l-ASk0k",
      "id": "sem5-image-video-processing-end-term-makeup-2025",
      "courseCode": "SEM5-IVP",
      "examType": "End-Term-Makeup",
      "localPath": "/papers/SEM5-IVP/Image-Video-Processing/End-Term-Makeup/2025/SEM5-IVP_EndTerm_Makeup_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1GELxbzSnpqhWrTk9PNX83kcd-l-ASk0k/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 91946,
      "sha256": "127d7deb6af81ced32288aa35044fd0b691a8507d2c4d7c438f60da3322f066b",
      "status": "ready"
    },
    {
      "subject": "Intelligent Model Design",
      "displaySubject": "Intelligent Model Design",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Intelligent Model Design — End Sem Suppli (2025)",
      "paperTitle": "End Sem Suppli (2025)",
      "url": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term-Supplementary/2025/SEM5-IMD_EndTerm_Suppli_2025.pdf",
      "driveId": "1dGzjZ4eHzMH6tGS0848TDJ8sEjLOS9zY",
      "id": "sem5-intelligent-model-design-end-term-supplementary-2025",
      "courseCode": "SEM5-IMD",
      "examType": "End-Term-Supplementary",
      "localPath": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term-Supplementary/2025/SEM5-IMD_EndTerm_Suppli_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1dGzjZ4eHzMH6tGS0848TDJ8sEjLOS9zY/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 167771,
      "sha256": "c25df5527be0ccabcf2fa43d26f9c32d64667c7d9fb2b19c4b842ce6ed3cac4e",
      "status": "ready"
    },
    {
      "subject": "Intelligent Model Design",
      "displaySubject": "Intelligent Model Design",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Intelligent Model Design — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term/2025/SEM5-IMD_EndTerm_2025.pdf",
      "driveId": "1xisrO46-NtE5IErXG9dOZdmWDhhLHkRx",
      "id": "sem5-intelligent-model-design-end-term-2025",
      "courseCode": "SEM5-IMD",
      "examType": "End-Term",
      "localPath": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term/2025/SEM5-IMD_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1xisrO46-NtE5IErXG9dOZdmWDhhLHkRx/view?usp=sharing",
      "pageCount": 3,
      "fileSizeBytes": 154901,
      "sha256": "c0af495e4764a8192d3352259c7fe4589d51b823d56a3c54c77d2ab2aa48358d",
      "status": "ready"
    },
    {
      "subject": "Intelligent Model Design",
      "displaySubject": "Intelligent Model Design",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem (Make-up)",
      "year": "2026",
      "title": "Intelligent Model Design — End Term Makeup (2026)",
      "paperTitle": "End Term Makeup (2026)",
      "url": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term-Makeup/2026/SEM5-IMD_EndTerm_Makeup_2026.pdf",
      "driveId": "1-DAKfGhCfiJ5Wbeb47Rejj2G0i2CzrIc",
      "id": "sem5-intelligent-model-design-end-term-makeup-2026",
      "courseCode": "SEM5-IMD",
      "examType": "End-Term-Makeup",
      "localPath": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term-Makeup/2026/SEM5-IMD_EndTerm_Makeup_2026.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1-DAKfGhCfiJ5Wbeb47Rejj2G0i2CzrIc/view?usp=sharing",
      "pageCount": 2,
      "fileSizeBytes": 167180,
      "sha256": "4313a62f1f173a9db6079d00f449b5ed16c80ebec80797f0f9c595dcdd6eb8e2",
      "status": "ready"
    },
    {
      "subject": "Natural Language Processing",
      "displaySubject": "Natural Language Processing",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Natural Language Processing — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM5-NLP/Natural-Language-Processing/End-Term/2025/SEM5-NLP_EndTerm_2025.pdf",
      "driveId": "1HTUo1APE9vdvpR9wAskpVN_rF5jUnuo_",
      "id": "sem5-natural-language-processing-end-term-2025",
      "courseCode": "SEM5-NLP",
      "examType": "End-Term",
      "localPath": "/papers/SEM5-NLP/Natural-Language-Processing/End-Term/2025/SEM5-NLP_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1HTUo1APE9vdvpR9wAskpVN_rF5jUnuo_/view?usp=sharing",
      "pageCount": 5,
      "fileSizeBytes": 291565,
      "sha256": "72f5da5b7f0921610a2d3af1091d9c2297ac867688e3d07dabd400699bc65dc4",
      "status": "ready"
    },
    {
      "subject": "Software Project Management",
      "displaySubject": "Software Project Management",
      "semester": 5,
      "semesters": [
        5
      ],
      "type": "Endsem",
      "year": "2025",
      "title": "Software Project Management — Endsem 2025",
      "paperTitle": "Endsem 2025",
      "url": "/papers/SEM5-SPM/Software-Project-Management/End-Term/2025/SEM5-SPM_EndTerm_2025.pdf",
      "driveId": "1J0OxjiHK8XAQ766XuYZiB8Or-QFKvbuG",
      "id": "sem5-software-project-management-end-term-2025",
      "courseCode": "SEM5-SPM",
      "examType": "End-Term",
      "localPath": "/papers/SEM5-SPM/Software-Project-Management/End-Term/2025/SEM5-SPM_EndTerm_2025.pdf",
      "sourceUrl": "https://drive.google.com/file/d/1J0OxjiHK8XAQ766XuYZiB8Or-QFKvbuG/view?usp=sharing",
      "pageCount": 4,
      "fileSizeBytes": 102608,
      "sha256": "cf1693ee2e1167e487604a148d29ab9c39009bbd8ee99fba81996012b937746b",
      "status": "ready"
    }
  ],
  "semesters": {
    "sem1": [
      {
        "name": "Engineering Calculus",
        "canonicalSubject": "Engineering Calculus",
        "code": "",
        "credits": "4 Credits",
        "description": "Limits, derivatives, single and multivariable integrals, and their rigorous engineering applications.",
        "semester": 1,
        "status": "Available",
        "papers": [
          {
            "title": "Midsem 2024",
            "type": "Midsem",
            "year": "2024",
            "url": "/papers/SEM1-EC/Engineering-Calculus/Mid-Term/2024/SEM1-EC_MidTerm_2024.pdf",
            "id": "sem1-engineering-calculus-mid-term-2024",
            "driveId": "1G7kTYB2ltfbacOX7oZ2SONjCZHeRx8Ic",
            "courseCode": "SEM1-EC",
            "localPath": "/papers/SEM1-EC/Engineering-Calculus/Mid-Term/2024/SEM1-EC_MidTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1G7kTYB2ltfbacOX7oZ2SONjCZHeRx8Ic/view?usp=drivesdk",
            "pageCount": 2
          },
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/SEM1-EC/Engineering-Calculus/End-Term/2024/SEM1-EC_EndTerm_2024.pdf",
            "id": "sem1-engineering-calculus-end-term-2024",
            "driveId": "1DzjJG5-6xhz7j9cLQQnK8rUSUXU1N_7q",
            "courseCode": "SEM1-EC",
            "localPath": "/papers/SEM1-EC/Engineering-Calculus/End-Term/2024/SEM1-EC_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1DzjJG5-6xhz7j9cLQQnK8rUSUXU1N_7q/view?usp=drivesdk",
            "pageCount": 2
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM1-EC/Engineering-Calculus/End-Term/2025/SEM1-EC_EndTerm_2025.pdf",
            "id": "sem1-engineering-calculus-end-term-2025",
            "driveId": "1Xe82-7_5BJOEz4NdQSGBqHQJJVtHjCxp",
            "courseCode": "SEM1-EC",
            "localPath": "/papers/SEM1-EC/Engineering-Calculus/End-Term/2025/SEM1-EC_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1Xe82-7_5BJOEz4NdQSGBqHQJJVtHjCxp/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Engineering-Calculus--6a9c33c23281b0338cfbb9a9"
      },
      {
        "name": "Electronics",
        "canonicalSubject": "Electronics",
        "code": "",
        "credits": "4 Credits",
        "description": "Fundamental circuit theory, diode circuits, BJT/MOSFET transistors, and logic gate architectures.",
        "semester": 1,
        "status": "Available",
        "papers": [
          {
            "title": "Midsem 2024",
            "type": "Midsem",
            "year": "2024",
            "url": "/papers/SEM1-ELECT/Electronics/Mid-Term/2024/SEM1-ELECT_MidTerm_2024.pdf",
            "id": "sem1-electronics-mid-term-2024",
            "driveId": "1Ml3dKyHPQBlWB3jP4qx6EGES0qBx-IyF",
            "courseCode": "SEM1-ELECT",
            "localPath": "/papers/SEM1-ELECT/Electronics/Mid-Term/2024/SEM1-ELECT_MidTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1Ml3dKyHPQBlWB3jP4qx6EGES0qBx-IyF/view?usp=drivesdk",
            "pageCount": 2
          },
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/SEM1-ELECT/Electronics/End-Term/2024/SEM1-ELECT_EndTerm_2024.pdf",
            "id": "sem1-electronics-end-term-2024",
            "driveId": "1CM6ttww-zcjEqPNeqMOOFF3Bj7V7XYDt",
            "courseCode": "SEM1-ELECT",
            "localPath": "/papers/SEM1-ELECT/Electronics/End-Term/2024/SEM1-ELECT_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1CM6ttww-zcjEqPNeqMOOFF3Bj7V7XYDt/view?usp=drivesdk",
            "pageCount": 3
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/ECE-END-TERM-EXPRESS-TUTORIAL-SHEETS--PYQ-SOLVED--6aa528bbd7479e875f3051ac"
      },
      {
        "name": "Mechanics & Electromagnetism",
        "canonicalSubject": "Mechanics & Electromagnetism",
        "code": "",
        "credits": "4 Credits",
        "description": "Newtonian dynamics, Maxwell's field equations, wave mechanics, and oscillatory systems.",
        "semester": 1,
        "status": "Available",
        "papers": [
          {
            "title": "Midsem 2024 (Odd Sem)",
            "type": "Midsem",
            "year": "2024",
            "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2024/EPHY111L_MidTerm_2024_OddSem.pdf",
            "id": "sem1-mechanics-and-electromagnetism-mid-term-2024-oddsem",
            "driveId": "1MgC1o9PMD7c1GwXKlLSHMdzEWkgmALrg",
            "courseCode": "EPHY111L",
            "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2024/EPHY111L_MidTerm_2024_OddSem.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1MgC1o9PMD7c1GwXKlLSHMdzEWkgmALrg/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Endsem 2024 (Odd Sem)",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2024/EPHY111L_EndTerm_2024_OddSem.pdf",
            "id": "sem1-mechanics-and-electromagnetism-end-term-2024-oddsem",
            "driveId": "1buhBRDH5djgNx3tQII4sqC9I4GnopLUq",
            "courseCode": "EPHY111L",
            "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2024/EPHY111L_EndTerm_2024_OddSem.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1buhBRDH5djgNx3tQII4sqC9I4GnopLUq/view?usp=drivesdk",
            "pageCount": 3
          },
          {
            "title": "Mid Sem 2025 (Even Sem)",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2025/EPHY111L_MidTerm_2025_EvenSem.pdf",
            "id": "sem1-mechanics-and-electromagnetism-mid-term-2025-evensem",
            "driveId": "1QOClSCi5Om52XD_q0PGB4hIw6fLEb1L3",
            "courseCode": "EPHY111L",
            "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2025/EPHY111L_MidTerm_2025_EvenSem.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1QOClSCi5Om52XD_q0PGB4hIw6fLEb1L3/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "End Sem 2025 (Even Sem)",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2025/EPHY111L_EndTerm_2025_EvenSem.pdf",
            "id": "sem1-mechanics-and-electromagnetism-end-term-2025-evensem",
            "driveId": "1rprKwmB0OCkahjtfK9d76bT1uzVyt4O_",
            "courseCode": "EPHY111L",
            "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2025/EPHY111L_EndTerm_2025_EvenSem.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1rprKwmB0OCkahjtfK9d76bT1uzVyt4O_/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Midsem 2025 (Odd Sem)",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2025/EPHY111L_MidTerm_2025_OddSem.pdf",
            "id": "sem1-mechanics-and-electromagnetism-mid-term-2025-oddsem",
            "driveId": "1Id_Ekv-DUxUG024g-MkrLRubGjaime2Q",
            "courseCode": "EPHY111L",
            "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/Mid-Term/2025/EPHY111L_MidTerm_2025_OddSem.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1Id_Ekv-DUxUG024g-MkrLRubGjaime2Q/view?usp=sharing",
            "pageCount": 1
          },
          {
            "title": "Endsem 2025 (Odd Sem)",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2025/EPHY111L_EndTerm_2025_OddSem.pdf",
            "id": "sem1-mechanics-and-electromagnetism-end-term-2025-oddsem",
            "driveId": "1UWf5gaybZCcKtpskBGFPwIugUyA9boDd",
            "courseCode": "EPHY111L",
            "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2025/EPHY111L_EndTerm_2025_OddSem.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1UWf5gaybZCcKtpskBGFPwIugUyA9boDd/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "End Sem 2026 (Even Sem)",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2026/EPHY111L_EndTerm_2026_EvenSem.pdf",
            "id": "sem1-mechanics-and-electromagnetism-end-term-2026-evensem",
            "driveId": "1Q7eYBs1Ho59uLGFvKchWIQ1ubDUHfk6d",
            "courseCode": "EPHY111L",
            "localPath": "/papers/EPHY111L/Mechanics-and-Electromagnetism/End-Term/2026/EPHY111L_EndTerm_2026_EvenSem.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1Q7eYBs1Ho59uLGFvKchWIQ1ubDUHfk6d/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Mechanics-End-Term-Express-Crash-Course-67c81c40eadd7267af53e1ad"
      },
      {
        "name": "Computational Thinking",
        "canonicalSubject": "Computational Thinking",
        "code": "",
        "credits": "4 Credits",
        "description": "Algorithmic logic, control flow, functions, OOP concepts, and Python problem solving.",
        "semester": 1,
        "status": "Available",
        "papers": [
          {
            "title": "Midsem 2024",
            "type": "Midsem",
            "year": "2024",
            "url": "/papers/SEM1-CT/Computational-Thinking/Mid-Term/2024/SEM1-CT_MidTerm_2024.pdf",
            "id": "sem1-computational-thinking-mid-term-2024",
            "driveId": "1Pke5DVHy7qIniFMi55JAy6AmK8eWEU4E",
            "courseCode": "SEM1-CT",
            "localPath": "/papers/SEM1-CT/Computational-Thinking/Mid-Term/2024/SEM1-CT_MidTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1Pke5DVHy7qIniFMi55JAy6AmK8eWEU4E/view?usp=drive_link",
            "pageCount": 3
          },
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/SEM1-CT/Computational-Thinking/End-Term/2024/SEM1-CT_EndTerm_2024.pdf",
            "id": "sem1-computational-thinking-end-term-2024",
            "driveId": "1Cbq7R0_-KIqCVwqC4ZqorlfBo80XLct8",
            "courseCode": "SEM1-CT",
            "localPath": "/papers/SEM1-CT/Computational-Thinking/End-Term/2024/SEM1-CT_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1Cbq7R0_-KIqCVwqC4ZqorlfBo80XLct8/view?usp=sharing",
            "pageCount": 5
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM1-CT/Computational-Thinking/End-Term/2025/SEM1-CT_EndTerm_2025.pdf",
            "id": "sem1-computational-thinking-end-term-2025",
            "driveId": "1HuFUwJ8cvv1Kp_VnCw-ikW01U8XKj0GE",
            "courseCode": "SEM1-CT",
            "localPath": "/papers/SEM1-CT/Computational-Thinking/End-Term/2025/SEM1-CT_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1HuFUwJ8cvv1Kp_VnCw-ikW01U8XKj0GE/view?usp=sharing",
            "pageCount": 3
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Computational-Thinking--Programming-Python--End-Term-Express--Theory--Fully-Solved-Tutorials-6aa14fb0e357b92628dea76d"
      },
      {
        "name": "Digital Design",
        "canonicalSubject": "Digital Design",
        "code": "",
        "credits": "4 Credits",
        "description": "Boolean algebra, K-maps, combinational logic, flip-flops, and sequential state machines.",
        "semester": 1,
        "status": "Available",
        "papers": [
          {
            "title": "Midsem 2025",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/SEM1-DD/Digital-Design/Mid-Term/2025/SEM1-DD_MidTerm_2025.pdf",
            "id": "sem1-digital-design-mid-term-2025",
            "driveId": "1vjMd4MCW-zTtIYiHhhWVeyhMEd6Yvj-T",
            "courseCode": "SEM1-DD",
            "localPath": "/papers/SEM1-DD/Digital-Design/Mid-Term/2025/SEM1-DD_MidTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1vjMd4MCW-zTtIYiHhhWVeyhMEd6Yvj-T/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM1-DD/Digital-Design/End-Term/2025/SEM1-DD_EndTerm_2025.pdf",
            "id": "sem1-digital-design-end-term-2025",
            "driveId": "1DKzexsBewTV76jxaXU37a9OuSk8idAAz",
            "courseCode": "SEM1-DD",
            "localPath": "/papers/SEM1-DD/Digital-Design/End-Term/2025/SEM1-DD_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1DKzexsBewTV76jxaXU37a9OuSk8idAAz/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "End term 2026",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/SEM1-DD/Digital-Design/End-Term/2026/SEM1-DD_EndTerm_2026.pdf",
            "id": "sem1-digital-design-end-term-2026",
            "driveId": "1n6-tERlti9IYtHL4dswtZOv9tGGFg2D4",
            "courseCode": "SEM1-DD",
            "localPath": "/papers/SEM1-DD/Digital-Design/End-Term/2026/SEM1-DD_EndTerm_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1n6-tERlti9IYtHL4dswtZOv9tGGFg2D4/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Digital-Design--Lectures--Notes--Question-Banks--PYP--65f3c32854bc821a1192472f"
      }
    ],
    "sem2": [
      {
        "name": "Linear Algebra & ODE",
        "canonicalSubject": "Linear Algebra & ODE",
        "code": "",
        "credits": "4 Credits",
        "description": "Vector spaces, matrix decompositions, eigenvalues, and ordinary differential equations.",
        "semester": 2,
        "status": "Available",
        "papers": [
          {
            "title": "Midsem 2025",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/Mid-Term/2025/SEM2-LAO_MidTerm_2025.pdf",
            "id": "sem2-linear-algebra-and-ode-mid-term-2025",
            "driveId": "15CNwqP5J05qldXExn55SuVtj2VbrcnyI",
            "courseCode": "SEM2-LAO",
            "localPath": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/Mid-Term/2025/SEM2-LAO_MidTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/15CNwqP5J05qldXExn55SuVtj2VbrcnyI/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/End-Term/2025/SEM2-LAO_EndTerm_2025.pdf",
            "id": "sem2-linear-algebra-and-ode-end-term-2025",
            "driveId": "1CmXBWHDVf-Op_GciNYj25-azKBALmszM",
            "courseCode": "SEM2-LAO",
            "localPath": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/End-Term/2025/SEM2-LAO_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1CmXBWHDVf-Op_GciNYj25-azKBALmszM/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Endsem 2026",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/End-Term/2026/SEM2-LAO_EndTerm_2026.pdf",
            "id": "sem2-linear-algebra-and-ode-end-term-2026",
            "driveId": "1k2jCLTIFOwLTY5zr-qyLH_orGYshrA7k",
            "courseCode": "SEM2-LAO",
            "localPath": "/papers/SEM2-LAO/Linear-Algebra-and-ODE/End-Term/2026/SEM2-LAO_EndTerm_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1k2jCLTIFOwLTY5zr-qyLH_orGYshrA7k/view?usp=sharing",
            "pageCount": 3
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Linear-Algebra-END-SEM-THEORY-LECTURE-TUTORIAL-SHEETS--PYQ-2025-69c506916b8037fc81a925f6"
      },
      {
        "name": "OOP (Java)",
        "canonicalSubject": "OOP (Java)",
        "code": "",
        "credits": "4 Credits",
        "description": "Object-Oriented Programming, Polymorphism, Abstract classes, Interfaces, and Exception Handling.",
        "semester": 2,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2022",
            "type": "Endsem",
            "year": "2022",
            "url": "/papers/CSET104/OOP-Java/End-Term/2022/CSET104_EndTerm_2022.pdf",
            "id": "sem2-oop-java-end-term-2022",
            "driveId": "1G5LglKzccvjlnjF2Ny4rzJrDsvkHPL3d",
            "courseCode": "CSET104",
            "localPath": "/papers/CSET104/OOP-Java/End-Term/2022/CSET104_EndTerm_2022.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1G5LglKzccvjlnjF2Ny4rzJrDsvkHPL3d/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Midsem 2024",
            "type": "Midsem",
            "year": "2024",
            "url": "/papers/CSET109/OOP-Java/Mid-Term/2024/CSET109_MidTerm_2024.pdf",
            "id": "sem2-oop-java-mid-term-2024",
            "driveId": "1q4Obylb2K5HdqMWKiHBVoQyWuv4GUAc4",
            "courseCode": "CSET109",
            "localPath": "/papers/CSET109/OOP-Java/Mid-Term/2024/CSET109_MidTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1q4Obylb2K5HdqMWKiHBVoQyWuv4GUAc4/view?usp=sharing",
            "pageCount": 4
          },
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/CSET104/OOP-Java/End-Term/2024/CSET104_EndTerm_2024.pdf",
            "id": "sem2-oop-java-end-term-2024",
            "driveId": "1oJvzswQH_DC-DSmRapfQKke3hc-b3lW0",
            "courseCode": "CSET104",
            "localPath": "/papers/CSET104/OOP-Java/End-Term/2024/CSET104_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1oJvzswQH_DC-DSmRapfQKke3hc-b3lW0/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Midsem 2025",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/CSET104/OOP-Java/Mid-Term/2025/CSET104_MidTerm_2025.pdf",
            "id": "sem2-oop-java-mid-term-2025",
            "driveId": "1yTouWtGyNqnBKW-UqJQvLyXNeBF1HIpM",
            "courseCode": "CSET104",
            "localPath": "/papers/CSET104/OOP-Java/Mid-Term/2025/CSET104_MidTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1yTouWtGyNqnBKW-UqJQvLyXNeBF1HIpM/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/CSET104/OOP-Java/End-Term/2025/CSET104_EndTerm_2025.pdf",
            "id": "sem2-oop-java-end-term-2025",
            "driveId": "10KvtV3E2rOIo6W7nUgUyaQDYm2kq0tcF",
            "courseCode": "CSET104",
            "localPath": "/papers/CSET104/OOP-Java/End-Term/2025/CSET104_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/10KvtV3E2rOIo6W7nUgUyaQDYm2kq0tcF/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2026",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/CSET104/OOP-Java/End-Term/2026/CSET104_EndTerm_2026.pdf",
            "id": "sem2-oop-java-end-term-2026",
            "driveId": "1XDh1JohF5X1p5J9UrjMbdIZbchmtOsBz",
            "courseCode": "CSET104",
            "localPath": "/papers/CSET104/OOP-Java/End-Term/2026/CSET104_EndTerm_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1XDh1JohF5X1p5J9UrjMbdIZbchmtOsBz/view?usp=sharing",
            "pageCount": 3
          }
        ],
        "courseLink": null
      },
      {
        "name": "Discrete Mathematics",
        "canonicalSubject": "Discrete Mathematics",
        "code": "",
        "credits": "4 Credits",
        "description": "Set theory, formal propositional logic, graph theory, combinatorics, and recurrence relations.",
        "semester": 2,
        "status": "Available",
        "papers": [
          {
            "title": "Midsem 2025",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/SEM2-DM/Discrete-Mathematics/Mid-Term/2025/SEM2-DM_MidTerm_2025.pdf",
            "id": "sem2-discrete-mathematics-mid-term-2025",
            "driveId": "1r1XboDX46bJAZzneDSZvVb9Fry_MWQPm",
            "courseCode": "SEM2-DM",
            "localPath": "/papers/SEM2-DM/Discrete-Mathematics/Mid-Term/2025/SEM2-DM_MidTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1r1XboDX46bJAZzneDSZvVb9Fry_MWQPm/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM2-DM/Discrete-Mathematics/End-Term/2025/SEM2-DM_EndTerm_2025.pdf",
            "id": "sem2-discrete-mathematics-end-term-2025",
            "driveId": "1_gly7-DpAawLIXP2ww8JIzREj_Nivs4_",
            "courseCode": "SEM2-DM",
            "localPath": "/papers/SEM2-DM/Discrete-Mathematics/End-Term/2025/SEM2-DM_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1_gly7-DpAawLIXP2ww8JIzREj_Nivs4_/view?usp=sharing",
            "pageCount": 4
          },
          {
            "title": "End term 2026",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/SEM2-DM/Discrete-Mathematics/End-Term/2026/SEM2-DM_EndTerm_2026.pdf",
            "id": "sem2-discrete-mathematics-end-term-2026",
            "driveId": "1Gqj5Otz3WURQLrSRG2DMsv2E4cD3JbfE",
            "courseCode": "SEM2-DM",
            "localPath": "/papers/SEM2-DM/Discrete-Mathematics/End-Term/2026/SEM2-DM_EndTerm_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1Gqj5Otz3WURQLrSRG2DMsv2E4cD3JbfE/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Discrete-Mathematics-END-SEM-THEORY-LECTURE-TUTORIAL-SHEETS--PYQ-2026-69c50b274d4eacd62847e3ad"
      },
      {
        "name": "Environment",
        "canonicalSubject": "Environment",
        "code": "",
        "credits": "4 Credits",
        "description": "Ecology, biodiversity conservation, pollution control technologies, and sustainable development.",
        "semester": 2,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2025 (Even Sem)",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM2-ENVIR/Environment/End-Term/2025/SEM2-ENVIR_EndTerm_2025_EvenSem.pdf",
            "id": "sem2-environment-end-term-2025-evensem",
            "driveId": "1UzcSvKVfFLgzh5JMG4H1oVvKV3aCkoGd",
            "courseCode": "SEM2-ENVIR",
            "localPath": "/papers/SEM2-ENVIR/Environment/End-Term/2025/SEM2-ENVIR_EndTerm_2025_EvenSem.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1UzcSvKVfFLgzh5JMG4H1oVvKV3aCkoGd/view?usp=sharing",
            "pageCount": 3
          }
        ],
        "courseLink": null
      }
    ],
    "sem3": [
      {
        "name": "Data Structures (C++)",
        "canonicalSubject": "Data Structures (C++)",
        "code": "",
        "credits": "4 Credits",
        "description": "Arrays, Linked Lists, Stacks, Queues, Binary Trees, AVL Trees, Heaps, and Graph Traversals.",
        "semester": 3,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2023",
            "type": "Endsem",
            "year": "2023",
            "url": "/papers/CSET202/Data-Structures-C/End-Term/2023/CSET202_EndTerm_2023.pdf",
            "id": "sem3-data-structures-c-end-term-2023",
            "driveId": "1uCOQrQEfoHrUS3B5taPsQ4Tw_noEEx7t",
            "courseCode": "CSET202",
            "localPath": "/papers/CSET202/Data-Structures-C/End-Term/2023/CSET202_EndTerm_2023.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1uCOQrQEfoHrUS3B5taPsQ4Tw_noEEx7t/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Midsem 2024",
            "type": "Midsem",
            "year": "2024",
            "url": "/papers/CSET202/Data-Structures-C/Mid-Term/2024/CSET202_MidTerm_2024.pdf",
            "id": "sem3-data-structures-c-mid-term-2024",
            "driveId": "10rEneAEOVP-wKHaIU_Pk0G0RWDMW6p6N",
            "courseCode": "CSET202",
            "localPath": "/papers/CSET202/Data-Structures-C/Mid-Term/2024/CSET202_MidTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/10rEneAEOVP-wKHaIU_Pk0G0RWDMW6p6N/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Midsem 2025",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/CSET202/Data-Structures-C/Mid-Term/2025/CSET202_MidTerm_2025.pdf",
            "id": "sem3-data-structures-c-mid-term-2025",
            "driveId": "1-O748iAfoXZ2_-oXyok-nlm6Ftbz_RBS",
            "courseCode": "CSET202",
            "localPath": "/papers/CSET202/Data-Structures-C/Mid-Term/2025/CSET202_MidTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1-O748iAfoXZ2_-oXyok-nlm6Ftbz_RBS/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/CSET202/Data-Structures-C/End-Term/2024/CSET202_EndTerm_2024.pdf",
            "id": "sem3-data-structures-c-end-term-2024",
            "driveId": "11Eap3PBtVLqDbGxg5vnMG6DGrHCHfx7X",
            "courseCode": "CSET202",
            "localPath": "/papers/CSET202/Data-Structures-C/End-Term/2024/CSET202_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/11Eap3PBtVLqDbGxg5vnMG6DGrHCHfx7X/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/CSET202/Data-Structures-C/End-Term/2025/CSET202_EndTerm_2025.pdf",
            "id": "sem3-data-structures-c-end-term-2025",
            "driveId": "1L7wssCE1dwLPfqUROTE9MMkDVzSjeAiJ",
            "courseCode": "CSET202",
            "localPath": "/papers/CSET202/Data-Structures-C/End-Term/2025/CSET202_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1L7wssCE1dwLPfqUROTE9MMkDVzSjeAiJ/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Data-Structures-using-Cpp-Express-Crash-Course-6a84b55b3c9a5e1bd7515ef0"
      },
      {
        "name": "SML (Machine Learning)",
        "canonicalSubject": "Statistical Machine Learning (SML)",
        "code": "",
        "credits": "4 Credits",
        "description": "Statistical learning theory, regression models, classification, clustering, and PCA dimensionality reduction.",
        "semester": 3,
        "status": "Available",
        "papers": [
          {
            "title": "Midsem 2023",
            "type": "Midsem",
            "year": "2023",
            "url": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2023/CSET211_MidTerm_2023.pdf",
            "id": "sem3-statistical-machine-learning-sml-mid-term-2023",
            "driveId": "10cGKB3K0xUcnFiRBHzD2I2f7dkl8yMJV",
            "courseCode": "CSET211",
            "localPath": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2023/CSET211_MidTerm_2023.pdf",
            "sourceUrl": "https://drive.google.com/file/d/10cGKB3K0xUcnFiRBHzD2I2f7dkl8yMJV/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Midsem 2024",
            "type": "Midsem",
            "year": "2024",
            "url": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2024/CSET211_MidTerm_2024.pdf",
            "id": "sem3-statistical-machine-learning-sml-mid-term-2024",
            "driveId": "11A2Wtm_Bwli_8ovEcMbcLcJYMebwkBfc",
            "courseCode": "CSET211",
            "localPath": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2024/CSET211_MidTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/11A2Wtm_Bwli_8ovEcMbcLcJYMebwkBfc/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/CSET211/Statistical-Machine-Learning-SML/End-Term/2024/CSET211_EndTerm_2024.pdf",
            "id": "sem3-statistical-machine-learning-sml-end-term-2024",
            "driveId": "1F9TsTDMAQfjn4WPN830HOfCU-xWJNiSZ",
            "courseCode": "CSET211",
            "localPath": "/papers/CSET211/Statistical-Machine-Learning-SML/End-Term/2024/CSET211_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1F9TsTDMAQfjn4WPN830HOfCU-xWJNiSZ/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/CSET211/Statistical-Machine-Learning-SML/End-Term/2025/CSET211_EndTerm_2025.pdf",
            "id": "sem3-statistical-machine-learning-sml-end-term-2025",
            "driveId": "1Rrh0qLWPu2QzioSMjUWieqLb3G7arwqt",
            "courseCode": "CSET211",
            "localPath": "/papers/CSET211/Statistical-Machine-Learning-SML/End-Term/2025/CSET211_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1Rrh0qLWPu2QzioSMjUWieqLb3G7arwqt/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Midsem 2025",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2025/CSET211_MidTerm_2025.pdf",
            "id": "sem3-statistical-machine-learning-sml-mid-term-2025",
            "driveId": "1epuRQ9YcexCGA3MtUi-u0mnlv352_291",
            "courseCode": "CSET211",
            "localPath": "/papers/CSET211/Statistical-Machine-Learning-SML/Mid-Term/2025/CSET211_MidTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1epuRQ9YcexCGA3MtUi-u0mnlv352_291/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Statistical-Machine-Learning-Mid-End-Term-Crash-Course-6a8422844b93a4aeead5c37e"
      },
      {
        "name": "Probability & Statistics",
        "canonicalSubject": "Probability & Statistics",
        "code": "",
        "credits": "4 Credits",
        "description": "Discrete and continuous probability, Bayes theorem, hypothesis testing, and confidence intervals.",
        "semester": 3,
        "status": "Available",
        "papers": [
          {
            "title": "Midsem 2025",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/CSET240/Probability-and-Statistics/Mid-Term/2025/CSET240_MidTerm_2025.pdf",
            "id": "sem3-probability-and-statistics-mid-term-2025",
            "driveId": "1WDe8cIwQRBrPo1jwi8xtVNUtmWvENg6C",
            "courseCode": "CSET240",
            "localPath": "/papers/CSET240/Probability-and-Statistics/Mid-Term/2025/CSET240_MidTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1WDe8cIwQRBrPo1jwi8xtVNUtmWvENg6C/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2023",
            "type": "Endsem",
            "year": "2023",
            "url": "/papers/CSET240/Probability-and-Statistics/End-Term/2023/CSET240_EndTerm_2023.pdf",
            "id": "sem3-probability-and-statistics-end-term-2023",
            "driveId": "1Oh2HJtIoFri-A0wyicq5wA4yG5S8G8x6",
            "courseCode": "CSET240",
            "localPath": "/papers/CSET240/Probability-and-Statistics/End-Term/2023/CSET240_EndTerm_2023.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1Oh2HJtIoFri-A0wyicq5wA4yG5S8G8x6/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/CSET240/Probability-and-Statistics/End-Term/2024/CSET240_EndTerm_2024.pdf",
            "id": "sem3-probability-and-statistics-end-term-2024",
            "driveId": "1imLBE8EBO7L_uJwY9NDYFY7j2gjhWU3C",
            "courseCode": "CSET240",
            "localPath": "/papers/CSET240/Probability-and-Statistics/End-Term/2024/CSET240_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1imLBE8EBO7L_uJwY9NDYFY7j2gjhWU3C/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/CSET240/Probability-and-Statistics/End-Term/2025/CSET240_EndTerm_2025.pdf",
            "id": "sem3-probability-and-statistics-end-term-2025",
            "driveId": "1U8e7TExeu7m0b3Dg7GPfTwjNQeEB0U_U",
            "courseCode": "CSET240",
            "localPath": "/papers/CSET240/Probability-and-Statistics/End-Term/2025/CSET240_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1U8e7TExeu7m0b3Dg7GPfTwjNQeEB0U_U/view?usp=sharing",
            "pageCount": 3
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Probability-and-Statistics-End-Term-Express-Crash-Course-68f24c05943a5543bdb86135"
      },
      {
        "name": "Data Analysis (Python)",
        "canonicalSubject": "Data Analysis (Python)",
        "code": "",
        "credits": "4 Credits",
        "description": "Pandas, NumPy, Matplotlib, exploratory data analysis, data wrangling, and statistical pipelines.",
        "semester": 3,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/SEM3-DAP/Data-Analysis-Python/End-Term/2024/SEM3-DAP_EndTerm_2024.pdf",
            "id": "sem3-data-analysis-python-end-term-2024",
            "driveId": "1lFRhQCmM50S-yMpFPa_nNH995EJtnrVf",
            "courseCode": "SEM3-DAP",
            "localPath": "/papers/SEM3-DAP/Data-Analysis-Python/End-Term/2024/SEM3-DAP_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1lFRhQCmM50S-yMpFPa_nNH995EJtnrVf/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Data-Analysis-Using-Python-End--Term-Course-2026-6a8bd1747013957d7e8ec6ef"
      },
      {
        "name": "DBMS",
        "canonicalSubject": "DBMS",
        "code": "",
        "credits": "4 Credits",
        "description": "Relational databases, SQL queries, normalization, ER diagrams, and information security models.",
        "semester": 3,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2023",
            "type": "Endsem",
            "year": "2023",
            "url": "/papers/CSET201/DBMS/End-Term/2023/CSET201_EndTerm_2023.pdf",
            "id": "sem3-dbms-end-term-2023",
            "driveId": "1FwAqbJQHQqxKSe_ECr22tGqrdbnml7ZH",
            "courseCode": "CSET201",
            "localPath": "/papers/CSET201/DBMS/End-Term/2023/CSET201_EndTerm_2023.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1FwAqbJQHQqxKSe_ECr22tGqrdbnml7ZH/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/CSET201/DBMS/End-Term/2024/CSET201_EndTerm_2024.pdf",
            "id": "sem3-dbms-end-term-2024",
            "driveId": "1fTS5rRy1XAGfM3PlvxqTDTN1hLT7vj_s",
            "courseCode": "CSET201",
            "localPath": "/papers/CSET201/DBMS/End-Term/2024/CSET201_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1fTS5rRy1XAGfM3PlvxqTDTN1hLT7vj_s/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/CSET201/DBMS/End-Term/2025/CSET201_EndTerm_2025.pdf",
            "id": "sem3-dbms-end-term-2025",
            "driveId": "1SrKFLVaqVcxe1XtE9P369_AfdO8v6WiN",
            "courseCode": "CSET201",
            "localPath": "/papers/CSET201/DBMS/End-Term/2025/CSET201_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1SrKFLVaqVcxe1XtE9P369_AfdO8v6WiN/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/IMS-End-Sem-Course--Theory--Questions-Practice-67499a62a0101406538b095b"
      },
      {
        "name": "Microprocessors & CA",
        "canonicalSubject": "Microprocessors & CA",
        "code": "",
        "credits": "4 Credits",
        "description": "8086 micro-architecture, assembly programming, pipelining, cache memory, and hardware interfacing.",
        "semester": 3,
        "status": "Available",
        "papers": [
          {
            "title": "End term 2026",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/SEM3-MC/Microprocessors-and-CA/End-Term/2026/SEM3-MC_EndTerm_2026.pdf",
            "id": "sem3-microprocessors-and-ca-end-term-2026",
            "driveId": "1LWsyMtQCvoksa-k-39JomyNYNapLJp73",
            "courseCode": "SEM3-MC",
            "localPath": "/papers/SEM3-MC/Microprocessors-and-CA/End-Term/2026/SEM3-MC_EndTerm_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1LWsyMtQCvoksa-k-39JomyNYNapLJp73/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Microprocessors-and-Computer-Architecture-Mid-Term-Express-Crash-Course-69628f196254b83697fd78e7"
      }
    ],
    "sem4": [
      {
        "name": "DAA (Algorithms)",
        "canonicalSubject": "DAA (Algorithms)",
        "code": "",
        "credits": "7 Credits",
        "description": "Divide & Conquer, Dynamic Programming, Greedy approaches, Backtracking, and NP-Completeness.",
        "semester": 4,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2022",
            "type": "Endsem",
            "year": "2022",
            "url": "/papers/CSET244/DAA-Algorithms/End-Term/2022/CSET244_EndTerm_2022.pdf",
            "id": "sem4-daa-algorithms-end-term-2022",
            "driveId": "1yNlqHDXXRdIPY6Qr-EjMYuU_HDgD9YFL",
            "courseCode": "CSET244",
            "localPath": "/papers/CSET244/DAA-Algorithms/End-Term/2022/CSET244_EndTerm_2022.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1yNlqHDXXRdIPY6Qr-EjMYuU_HDgD9YFL/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Midsem 2025",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/CSET244/DAA-Algorithms/Mid-Term/2025/CSET244_MidTerm_2025.pdf",
            "id": "sem4-daa-algorithms-mid-term-2025",
            "driveId": "18ETcd7jKEqxBbxtZoANfeJmPpsJ4Apun",
            "courseCode": "CSET244",
            "localPath": "/papers/CSET244/DAA-Algorithms/Mid-Term/2025/CSET244_MidTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/18ETcd7jKEqxBbxtZoANfeJmPpsJ4Apun/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/CSET244/DAA-Algorithms/End-Term/2024/CSET244_EndTerm_2024.pdf",
            "id": "sem4-daa-algorithms-end-term-2024",
            "driveId": "1PVAItD43AyObK3AiawS81vTaHfG3esI3",
            "courseCode": "CSET244",
            "localPath": "/papers/CSET244/DAA-Algorithms/End-Term/2024/CSET244_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1PVAItD43AyObK3AiawS81vTaHfG3esI3/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/CSET244/DAA-Algorithms/End-Term/2025/CSET244_EndTerm_2025.pdf",
            "id": "sem4-daa-algorithms-end-term-2025",
            "driveId": "1UAHDHrSzsIjdrEqXJ7Hgb2Vm1zisqil_",
            "courseCode": "CSET244",
            "localPath": "/papers/CSET244/DAA-Algorithms/End-Term/2025/CSET244_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1UAHDHrSzsIjdrEqXJ7Hgb2Vm1zisqil_/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "End term 2026",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/CSET244/DAA-Algorithms/End-Term/2026/CSET244_EndTerm_2026.pdf",
            "id": "sem4-daa-algorithms-end-term-2026",
            "driveId": "1Nvqp4hiuyNzVmfBA5fAB2SCoTQY02aGI",
            "courseCode": "CSET244",
            "localPath": "/papers/CSET244/DAA-Algorithms/End-Term/2026/CSET244_EndTerm_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1Nvqp4hiuyNzVmfBA5fAB2SCoTQY02aGI/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Design-and-Analysis-of-Algorithms--FULL-SYLLABUS--For-Placement-Preparations-Very-Important---Full-Mid-Sem-End-Sem-6975cddfcbf54f7e05ec38ff"
      },
      {
        "name": "Operating Systems",
        "canonicalSubject": "Operating Systems",
        "code": "",
        "credits": "4 Credits",
        "description": "Process synchronization, Semaphores, CPU scheduling algorithms, Deadlocks, and Paging.",
        "semester": 4,
        "status": "Available",
        "papers": [
          {
            "title": "Midsem 2025",
            "type": "Midsem",
            "year": "2025",
            "url": "/papers/SEM4-OS/Operating-Systems/Mid-Term/2025/SEM4-OS_MidTerm_2025.pdf",
            "id": "sem4-operating-systems-mid-term-2025",
            "driveId": "1hBUt2Q60kvYlU4pjlaLTNVkYKkYu-ES4",
            "courseCode": "SEM4-OS",
            "localPath": "/papers/SEM4-OS/Operating-Systems/Mid-Term/2025/SEM4-OS_MidTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1hBUt2Q60kvYlU4pjlaLTNVkYKkYu-ES4/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/SEM4-OS/Operating-Systems/End-Term/2024/SEM4-OS_EndTerm_2024.pdf",
            "id": "sem4-operating-systems-end-term-2024",
            "driveId": "1TZtoSwUg7jL0wZ3OFNHMCR6SZx9D9zxS",
            "courseCode": "SEM4-OS",
            "localPath": "/papers/SEM4-OS/Operating-Systems/End-Term/2024/SEM4-OS_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1TZtoSwUg7jL0wZ3OFNHMCR6SZx9D9zxS/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM4-OS/Operating-Systems/End-Term/2025/SEM4-OS_EndTerm_2025.pdf",
            "id": "sem4-operating-systems-end-term-2025",
            "driveId": "1rvJEAu89tVDL9LwRdXkfrCBN46guXdPj",
            "courseCode": "SEM4-OS",
            "localPath": "/papers/SEM4-OS/Operating-Systems/End-Term/2025/SEM4-OS_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1rvJEAu89tVDL9LwRdXkfrCBN46guXdPj/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "End term 2026",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/SEM4-OS/Operating-Systems/End-Term/2026/SEM4-OS_EndTerm_2026.pdf",
            "id": "sem4-operating-systems-end-term-2026",
            "driveId": "1kSwk8vuuqFWTG-Q1-mKxGb5xp9XVxdM0",
            "courseCode": "SEM4-OS",
            "localPath": "/papers/SEM4-OS/Operating-Systems/End-Term/2026/SEM4-OS_EndTerm_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1kSwk8vuuqFWTG-Q1-mKxGb5xp9XVxdM0/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Operating-Systems-Mid-Term-Express-Crash-Course-695d4f66949d112b79278602"
      },
      {
        "name": "Computer Networks",
        "canonicalSubject": "Computer Networks",
        "code": "",
        "credits": "4 Credits",
        "description": "OSI & TCP/IP stack, Data link framing, IP subnetting, Distance Vector & Link State routing.",
        "semester": 4,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/SEM4-CN/Computer-Networks/End-Term/2024/SEM4-CN_EndTerm_2024.pdf",
            "id": "sem4-computer-networks-end-term-2024",
            "driveId": "1SHJgwwiGQuNXJkuwyQkjut6tW1VzV2tK",
            "courseCode": "SEM4-CN",
            "localPath": "/papers/SEM4-CN/Computer-Networks/End-Term/2024/SEM4-CN_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1SHJgwwiGQuNXJkuwyQkjut6tW1VzV2tK/view?usp=sharing",
            "pageCount": 4
          },
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM4-CN/Computer-Networks/End-Term/2025/SEM4-CN_EndTerm_2025.pdf",
            "id": "sem4-computer-networks-end-term-2025",
            "driveId": "1U2-B5376Q6-N8LgSGYV6u2BTbUvzk7Pk",
            "courseCode": "SEM4-CN",
            "localPath": "/papers/SEM4-CN/Computer-Networks/End-Term/2025/SEM4-CN_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1U2-B5376Q6-N8LgSGYV6u2BTbUvzk7Pk/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "End term 2026",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/SEM4-CN/Computer-Networks/End-Term/2026/SEM4-CN_EndTerm_2026.pdf",
            "id": "sem4-computer-networks-end-term-2026",
            "driveId": "1qQDvtyUuQVG0hKlxbWJRdeD5aVEhlBNJ",
            "courseCode": "SEM4-CN",
            "localPath": "/papers/SEM4-CN/Computer-Networks/End-Term/2026/SEM4-CN_EndTerm_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1qQDvtyUuQVG0hKlxbWJRdeD5aVEhlBNJ/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Computer-Network-End-Sem-Course--THEORY--PRACTICE--PYQS-67fbad4d1712547038d3df19"
      },
      {
        "name": "AI & ML",
        "canonicalSubject": "AI & ML",
        "code": "",
        "credits": "4 Credits",
        "description": "State space search, A* heuristic, minimax game theory, neural networks, and decision trees.",
        "semester": 4,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/CSET312/AI-and-ML/End-Term/2025/CSET312_EndTerm_2025.pdf",
            "id": "sem4-ai-and-ml-end-term-2025",
            "driveId": "1dTHrJ9yhpnMNJo6A21wVUlBeIwvFu5il",
            "courseCode": "CSET312",
            "localPath": "/papers/CSET312/AI-and-ML/End-Term/2025/CSET312_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1dTHrJ9yhpnMNJo6A21wVUlBeIwvFu5il/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "End term 2026",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/CSET312/AI-and-ML/End-Term/2026/CSET312_EndTerm_2026.pdf",
            "id": "sem4-ai-and-ml-end-term-2026",
            "driveId": "1sAXT5qoytXRol2tzBbhjNY3UTzUuhgPa",
            "courseCode": "CSET312",
            "localPath": "/papers/CSET312/AI-and-ML/End-Term/2026/CSET312_EndTerm_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1sAXT5qoytXRol2tzBbhjNY3UTzUuhgPa/view?usp=sharing",
            "pageCount": 3
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Artificial-Intelligence-and-Machine-Learning-AI-ML-End-Term-Express-Crash-Course-6a95a23c75430a992a01d943"
      }
    ],
    "sem5": [
      {
        "name": "Intelligent Model Design",
        "canonicalSubject": "Intelligent Model Design",
        "code": "",
        "credits": "4 Credits",
        "description": "Deep learning architectures, neural model design patterns, transfer learning, fine-tuning, hyperparameter optimization & model compression.",
        "semester": 5,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term/2025/SEM5-IMD_EndTerm_2025.pdf",
            "id": "sem5-intelligent-model-design-end-term-2025",
            "driveId": "1xisrO46-NtE5IErXG9dOZdmWDhhLHkRx",
            "courseCode": "SEM5-IMD",
            "localPath": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term/2025/SEM5-IMD_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1xisrO46-NtE5IErXG9dOZdmWDhhLHkRx/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "End Term Makeup (2026)",
            "type": "Endsem (Make-up)",
            "year": "2026",
            "url": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term-Makeup/2026/SEM5-IMD_EndTerm_Makeup_2026.pdf",
            "id": "sem5-intelligent-model-design-end-term-makeup-2026",
            "driveId": "1-DAKfGhCfiJ5Wbeb47Rejj2G0i2CzrIc",
            "courseCode": "SEM5-IMD",
            "localPath": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term-Makeup/2026/SEM5-IMD_EndTerm_Makeup_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1-DAKfGhCfiJ5Wbeb47Rejj2G0i2CzrIc/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "End Sem Suppli (2025)",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term-Supplementary/2025/SEM5-IMD_EndTerm_Suppli_2025.pdf",
            "id": "sem5-intelligent-model-design-end-term-supplementary-2025",
            "driveId": "1dGzjZ4eHzMH6tGS0848TDJ8sEjLOS9zY",
            "courseCode": "SEM5-IMD",
            "localPath": "/papers/SEM5-IMD/Intelligent-Model-Design/End-Term-Supplementary/2025/SEM5-IMD_EndTerm_Suppli_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1dGzjZ4eHzMH6tGS0848TDJ8sEjLOS9zY/view?usp=sharing",
            "pageCount": 3
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Intelligent-Model-Design-using-AI-Mid--End-Term-Express-Crash-Course-6a842303a33bff187396bfde"
      },
      {
        "name": "Automata / Theory of Computation",
        "canonicalSubject": "Automata / Theory of Computation",
        "code": "",
        "credits": "4 Credits",
        "description": "Finite Automata (DFA/NFA), Regular Expressions, Context-Free Grammars, Pushdown Automata, Turing Machines & Decidability.",
        "semester": 5,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2023",
            "type": "Endsem",
            "year": "2023",
            "url": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term/2023/SEM5-ATOC_EndTerm_2023.pdf",
            "id": "sem5-automata-theory-of-computation-end-term-2023",
            "driveId": "1p5vDyW6TGMV7UJ4wjmmezP4y8Ob-r2jC",
            "courseCode": "SEM5-ATOC",
            "localPath": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term/2023/SEM5-ATOC_EndTerm_2023.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1p5vDyW6TGMV7UJ4wjmmezP4y8Ob-r2jC/view?usp=sharing",
            "pageCount": 3
          },
          {
            "title": "Make-up 2024",
            "type": "Endsem (Make-up)",
            "year": "2024",
            "url": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2024/SEM5-ATOC_EndTerm_Makeup_2024.pdf",
            "id": "sem5-automata-theory-of-computation-end-term-makeup-2024",
            "driveId": "1u8XCY6Sf5WFQKjTqbubhNXRossb8PgKM",
            "courseCode": "SEM5-ATOC",
            "localPath": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2024/SEM5-ATOC_EndTerm_Makeup_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1u8XCY6Sf5WFQKjTqbubhNXRossb8PgKM/view?usp=sharing",
            "pageCount": 4
          },
          {
            "title": "Endsem (Make-up 2025)",
            "type": "Endsem (Make-up)",
            "year": "2025",
            "url": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2025/SEM5-ATOC_EndTerm_Makeup_2025.pdf",
            "id": "sem5-automata-theory-of-computation-end-term-makeup-2025",
            "driveId": "19TLWwUraBxzcfVXLM8JOQ0LLQMBQHkHy",
            "courseCode": "SEM5-ATOC",
            "localPath": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2025/SEM5-ATOC_EndTerm_Makeup_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/19TLWwUraBxzcfVXLM8JOQ0LLQMBQHkHy/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "Endsem Makeup (2025)",
            "type": "Endsem (Make-up)",
            "year": "2025",
            "url": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2025/SEM5-ATOC_EndTerm_Makeup_2025_Set2.pdf",
            "id": "sem5-automata-theory-of-computation-end-term-makeup-2025-ewzpea",
            "driveId": "1dBE6i66r0QHmnWakzENjhoYAVlEwzPea",
            "courseCode": "SEM5-ATOC",
            "localPath": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Makeup/2025/SEM5-ATOC_EndTerm_Makeup_2025_Set2.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1dBE6i66r0QHmnWakzENjhoYAVlEwzPea/view?usp=sharing",
            "pageCount": 2
          },
          {
            "title": "End Sem Suppli (2026)",
            "type": "Endsem",
            "year": "2026",
            "url": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Supplementary/2026/SEM5-ATOC_EndTerm_Suppli_2026.pdf",
            "id": "sem5-automata-theory-of-computation-end-term-supplementary-2026",
            "driveId": "1nHSCIy8B4AYvLyKOrEKk8OdcgJHBf2p_",
            "courseCode": "SEM5-ATOC",
            "localPath": "/papers/SEM5-ATOC/Automata-Theory-of-Computation/End-Term-Supplementary/2026/SEM5-ATOC_EndTerm_Suppli_2026.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1nHSCIy8B4AYvLyKOrEKk8OdcgJHBf2p_/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": "https://www.skillsseekers.com/courses/Automata-Theory-and-Computability--End-Sem-Sprint--6912054225c39a250b05a0e2"
      },
      {
        "name": "Natural Language Processing",
        "canonicalSubject": "Natural Language Processing",
        "code": "",
        "credits": "3 Credits",
        "description": "Tokenization, Word Embeddings (Word2Vec, GloVe), RNN/LSTM sequence models, Attention mechanisms & Transformer architectures.",
        "semester": 5,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM5-NLP/Natural-Language-Processing/End-Term/2025/SEM5-NLP_EndTerm_2025.pdf",
            "id": "sem5-natural-language-processing-end-term-2025",
            "driveId": "1HTUo1APE9vdvpR9wAskpVN_rF5jUnuo_",
            "courseCode": "SEM5-NLP",
            "localPath": "/papers/SEM5-NLP/Natural-Language-Processing/End-Term/2025/SEM5-NLP_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1HTUo1APE9vdvpR9wAskpVN_rF5jUnuo_/view?usp=sharing",
            "pageCount": 5
          }
        ],
        "courseLink": null
      },
      {
        "name": "Image Video Processing",
        "canonicalSubject": "Image Video Processing",
        "code": "",
        "credits": "3 Credits",
        "description": "Spatial & frequency filtering, edge detection, morphological transforms, video compression, motion estimation & OpenCV vision.",
        "semester": 5,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2024",
            "type": "Endsem",
            "year": "2024",
            "url": "/papers/SEM5-IVP/Image-Video-Processing/End-Term/2024/SEM5-IVP_EndTerm_2024.pdf",
            "id": "sem5-image-video-processing-end-term-2024",
            "driveId": "1F5NlNx3lCaYZui5DRtPTYWTLtaXjq4Pa",
            "courseCode": "SEM5-IVP",
            "localPath": "/papers/SEM5-IVP/Image-Video-Processing/End-Term/2024/SEM5-IVP_EndTerm_2024.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1F5NlNx3lCaYZui5DRtPTYWTLtaXjq4Pa/view?usp=sharing",
            "pageCount": 5
          },
          {
            "title": "Endsem Makeup (2025)",
            "type": "Endsem (Make-up)",
            "year": "2025",
            "url": "/papers/SEM5-IVP/Image-Video-Processing/End-Term-Makeup/2025/SEM5-IVP_EndTerm_Makeup_2025.pdf",
            "id": "sem5-image-video-processing-end-term-makeup-2025",
            "driveId": "1GELxbzSnpqhWrTk9PNX83kcd-l-ASk0k",
            "courseCode": "SEM5-IVP",
            "localPath": "/papers/SEM5-IVP/Image-Video-Processing/End-Term-Makeup/2025/SEM5-IVP_EndTerm_Makeup_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1GELxbzSnpqhWrTk9PNX83kcd-l-ASk0k/view?usp=sharing",
            "pageCount": 2
          }
        ],
        "courseLink": null
      },
      {
        "name": "Software Project Management",
        "canonicalSubject": "Software Project Management",
        "code": "",
        "credits": "3 Credits",
        "description": "Project planning, cost estimation (COCOMO), CPM/PERT critical path scheduling, risk mitigation & software quality metrics.",
        "semester": 5,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM5-SPM/Software-Project-Management/End-Term/2025/SEM5-SPM_EndTerm_2025.pdf",
            "id": "sem5-software-project-management-end-term-2025",
            "driveId": "1J0OxjiHK8XAQ766XuYZiB8Or-QFKvbuG",
            "courseCode": "SEM5-SPM",
            "localPath": "/papers/SEM5-SPM/Software-Project-Management/End-Term/2025/SEM5-SPM_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1J0OxjiHK8XAQ766XuYZiB8Or-QFKvbuG/view?usp=sharing",
            "pageCount": 4
          }
        ],
        "courseLink": null
      },
      {
        "name": "AI and Society",
        "canonicalSubject": "AI and Society",
        "code": "",
        "credits": "3 Credits",
        "description": "Ethical AI governance, algorithmic fairness, bias mitigation, differential privacy, intellectual property & policy frameworks.",
        "semester": 5,
        "status": "Available",
        "papers": [
          {
            "title": "Endsem 2025",
            "type": "Endsem",
            "year": "2025",
            "url": "/papers/SEM5-AAS/AI-and-Society/End-Term/2025/SEM5-AAS_EndTerm_2025.pdf",
            "id": "sem5-ai-and-society-end-term-2025",
            "driveId": "1dLTKHuVJXyuihGFqqCODWG1sjIIki-43",
            "courseCode": "SEM5-AAS",
            "localPath": "/papers/SEM5-AAS/AI-and-Society/End-Term/2025/SEM5-AAS_EndTerm_2025.pdf",
            "sourceUrl": "https://drive.google.com/file/d/1dLTKHuVJXyuihGFqqCODWG1sjIIki-43/view?usp=sharing",
            "pageCount": 6
          }
        ],
        "courseLink": null
      },
      {
        "name": "Agile Software Development",
        "canonicalSubject": "Agile Software Development",
        "code": "",
        "credits": "3 Credits",
        "description": "Scrum & Kanban methodologies, sprint planning, user stories, Test-Driven Development (TDD), CI/CD pipelines & agile velocity.",
        "semester": 5,
        "status": "Coming Soon",
        "papers": [],
        "courseLink": null
      },
      {
        "name": "MLOps",
        "canonicalSubject": "MLOps",
        "code": "",
        "credits": "3 Credits",
        "description": "End-to-end ML lifecycle, model registries & versioning (MLflow/DVC), feature stores, Docker containerization & production monitoring.",
        "semester": 5,
        "status": "Coming Soon",
        "papers": [],
        "courseLink": null
      },
      {
        "name": "Artificial Intelligence & ML (Core)",
        "canonicalSubject": "AI & ML",
        "code": "",
        "credits": "4 Credits",
        "description": "State-space search, heuristic evaluations, supervised & unsupervised machine learning, deep learning foundations, neural network architectures, and loss optimization (CSET 312 mapped).",
        "semester": 5,
        "status": "Coming Soon",
        "papers": [],
        "courseLink": "https://www.skillsseekers.com/courses/Artificial-Intelligence-and-Machine-Learning-AI-ML-End-Term-Express-Crash-Course-6a95a23c75430a992a01d943"
      }
    ]
  },
  "tools": [
    {
      "id": "pomodoro",
      "name": "Pomodoro Focus Timer",
      "description": "Customizable study timer with 25-minute focus intervals and 5-minute restorative breaks. Includes sound notifications, start/pause/reset controls, and session streak tracking.",
      "url": "/tools#pomodoro",
      "features": [
        "25 min focus / 5 min break",
        "Audio alerts",
        "Session streak counter",
        "Clean circular visual indicator"
      ]
    },
    {
      "id": "cgpa",
      "name": "SGPA & CGPA Grade Calculator",
      "description": "Bennett University grading system calculator. Calculate semester SGPA and cumulative CGPA by entering credit hours and grades (O=10, A+=9, A=8, B+=7, B=6, C=5, P=4, F=0). Supports multiple semesters.",
      "url": "/tools#cgpa",
      "features": [
        "BU 10-point scale support",
        "SGPA calculation with course credits",
        "Cumulative CGPA forecasting",
        "Instant recalculation"
      ]
    },
    {
      "id": "countdown",
      "name": "Exam Target Countdown",
      "description": "Live real-time timer tracking days, hours, minutes, and seconds until Bennett University mid-term and end-term exams.",
      "url": "/tools#countdown",
      "features": [
        "Live days/hours/minutes/seconds counter",
        "Target exam date customization",
        "Motivational exam tips"
      ]
    },
    {
      "id": "scratchpad",
      "name": "Study Scratchpad & Quick Notes",
      "description": "In-browser quick markdown notepad that automatically saves formulas, key definitions, and quick revision notes locally in your browser.",
      "url": "/tools#scratchpad",
      "features": [
        "Instant local autosave",
        "Quick note deletion",
        "Accessible anywhere on the platform"
      ]
    },
    {
      "id": "bookmarks",
      "name": "Saved Bookmarks",
      "description": "1-click bookmarking system to save frequently visited subjects, PYQ links, and courses for fast one-tap navigation from the side panel.",
      "url": "/tools#bookmarks",
      "features": [
        "1-click bookmark from any card",
        "Persistent storage",
        "Side-panel quick drawer access"
      ]
    }
  ],
  "labs": {
    "dsa": {
      "name": "Visual DSA Lab",
      "url": "/dsa",
      "description": "Interactive visualizer for learning Data Structures and Algorithms with step-by-step playback, code highlights, and time/space complexity analysis.",
      "algorithms": [
        {
          "name": "Binary Search",
          "category": "Searching",
          "time": "O(log N)",
          "space": "O(1)",
          "url": "/dsa/dsa-binary-search.html"
        },
        {
          "name": "Bubble Sort",
          "category": "Sorting",
          "time": "O(N^2)",
          "space": "O(1)",
          "url": "/dsa/dsa-bubble-sort.html"
        },
        {
          "name": "Selection Sort",
          "category": "Sorting",
          "time": "O(N^2)",
          "space": "O(1)",
          "url": "/dsa/dsa-selection-sort.html"
        },
        {
          "name": "Insertion Sort",
          "category": "Sorting",
          "time": "O(N^2)",
          "space": "O(1)",
          "url": "/dsa/dsa-insertion-sort.html"
        },
        {
          "name": "Merge Sort",
          "category": "Sorting",
          "time": "O(N log N)",
          "space": "O(N)",
          "url": "/dsa/dsa-merge-sort.html"
        },
        {
          "name": "Quick Sort",
          "category": "Sorting",
          "time": "O(N log N)",
          "space": "O(log N)",
          "url": "/dsa/dsa-quick-sort.html"
        },
        {
          "name": "Radix Sort",
          "category": "Sorting",
          "time": "O(d(N+K))",
          "space": "O(N+K)",
          "url": "/dsa/dsa-radix-sort.html"
        },
        {
          "name": "Bucket Sort",
          "category": "Sorting",
          "time": "O(N+K)",
          "space": "O(N+K)",
          "url": "/dsa/dsa-bucket-sort.html"
        },
        {
          "name": "Fractional / Greedy Knapsack",
          "category": "Greedy",
          "time": "O(N log N)",
          "space": "O(1)",
          "url": "/dsa/dsa-greedy-knapsack.html"
        },
        {
          "name": "Huffman Coding",
          "category": "Greedy",
          "time": "O(N log N)",
          "space": "O(N)",
          "url": "/dsa/dsa-huffman.html"
        },
        {
          "name": "Activity Selection",
          "category": "Greedy",
          "time": "O(N log N)",
          "space": "O(1)",
          "url": "/dsa/dsa-activity-selection.html"
        },
        {
          "name": "Dijkstra's Algorithm",
          "category": "Graphs",
          "time": "O((V+E) log V)",
          "space": "O(V)",
          "url": "/dsa/dsa-dijkstra-algo.html"
        },
        {
          "name": "Prim's Algorithm",
          "category": "Graphs",
          "time": "O(E log V)",
          "space": "O(V)",
          "url": "/dsa/dsa-prims-algo.html"
        },
        {
          "name": "Kruskal's Algorithm",
          "category": "Graphs",
          "time": "O(E log E)",
          "space": "O(V+E)",
          "url": "/dsa/dsa-kruskal-algo.html"
        },
        {
          "name": "0/1 Knapsack (DP)",
          "category": "Dynamic Programming",
          "time": "O(N*W)",
          "space": "O(N*W)",
          "url": "/dsa/dsa-0-1-knapsack_dp.html"
        },
        {
          "name": "Longest Common Subsequence (LCS)",
          "category": "Dynamic Programming",
          "time": "O(M*N)",
          "space": "O(M*N)",
          "url": "/dsa/dsa-lcs.html"
        },
        {
          "name": "Matrix Chain Multiplication (MCM)",
          "category": "Dynamic Programming",
          "time": "O(N^3)",
          "space": "O(N^2)",
          "url": "/dsa/dsa-mcm.html"
        },
        {
          "name": "Floyd-Warshall Algorithm",
          "category": "Dynamic Programming",
          "time": "O(V^3)",
          "space": "O(V^2)",
          "url": "/dsa/dsa-floyd-warshall.html"
        },
        {
          "name": "DFS & Applications",
          "category": "Graphs",
          "time": "O(V+E)",
          "space": "O(V)",
          "url": "/dsa/dsa-dfs-applications.html"
        },
        {
          "name": "Ford-Fulkerson Max Flow",
          "category": "Graphs",
          "time": "O(E * max_flow)",
          "space": "O(V)",
          "url": "/dsa/dsa-ford-fulkerson.html"
        }
      ]
    },
    "os": {
      "name": "Visual OS Lab",
      "url": "/os",
      "description": "Interactive simulation of operating system concepts with live Gantt charts, process queues, and memory address mapping.",
      "simulations": [
        {
          "name": "Process States Lifecycle",
          "category": "Processes",
          "description": "New, Ready, Running, Blocked, and Terminated state transitions.",
          "url": "/os/os-process-states.html"
        },
        {
          "name": "FCFS Scheduling",
          "category": "CPU Scheduling",
          "description": "First-Come First-Served non-preemptive CPU scheduling with live Gantt chart.",
          "url": "/os/os-fcfs-scheduling.html"
        },
        {
          "name": "SJF (Non-Preemptive)",
          "category": "CPU Scheduling",
          "description": "Shortest Job First CPU scheduling minimizing average waiting time.",
          "url": "/os/os-sjf-non-preemptive.html"
        },
        {
          "name": "SRTF (Preemptive SJF)",
          "category": "CPU Scheduling",
          "description": "Shortest Remaining Time First optimal preemptive scheduling.",
          "url": "/os/os-sjf-preemptive.html"
        },
        {
          "name": "Round Robin Scheduling",
          "category": "CPU Scheduling",
          "description": "Time-slice / quantum based preemptive CPU scheduler.",
          "url": "/os/os-round-robin.html"
        },
        {
          "name": "Priority Scheduling (Non-Preemptive)",
          "category": "CPU Scheduling",
          "description": "Priority driven execution without preemption.",
          "url": "/os/os-priority-nonpreemptive.html"
        },
        {
          "name": "Priority Scheduling (Preemptive)",
          "category": "CPU Scheduling",
          "description": "Priority driven execution with immediate preemption.",
          "url": "/os/os-priority-preemptive.html"
        },
        {
          "name": "HRRN (Highest Response Ratio Next)",
          "category": "CPU Scheduling",
          "description": "Dynamic scheduling balancing burst time and waiting time to prevent starvation.",
          "url": "/os/os-hrrn.html"
        },
        {
          "name": "Paging Translation",
          "category": "Memory Management",
          "description": "Logical to physical memory address translation with TLB simulation.",
          "url": "/os/os-paging.html"
        },
        {
          "name": "Page Replacement",
          "category": "Memory Management",
          "description": "FIFO, LRU, and Optimal page replacement algorithms and page fault counter.",
          "url": "/os/os-page-replacement.html"
        },
        {
          "name": "Banker's Algorithm",
          "category": "Deadlocks",
          "description": "Deadlock avoidance safety algorithm with resource allocation matrix.",
          "url": "/os/os-bankers.html"
        },
        {
          "name": "Dining Philosophers",
          "category": "Concurrency",
          "description": "Classic synchronization problem using semaphores and mutex locks.",
          "url": "/os/os-dining-philosophers.html"
        },
        {
          "name": "Disk Scheduling",
          "category": "I/O Systems",
          "description": "FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK head movement simulation.",
          "url": "/os/os-disk-scheduling.html"
        }
      ]
    }
  },
  "faq": [
    {
      "question": "Who founded Skills Seekers?",
      "answer": "Skills Seekers was founded by Pratham Kocher, whose passion for teaching inspired him to create a personalized, outcome-driven academic platform to help college engineering students excel in semester exams and master foundational concepts with high grades.",
      "keywords": [
        "who founded",
        "founder",
        "pratham kocher",
        "who made skills seekers",
        "creator",
        "vision"
      ]
    },
    {
      "question": "What is the motto and vision of Skills Seekers?",
      "answer": "Skills Seekers' guiding motto is 'Skills mein dum hai to .. manzil door nahi...'. The vision is to make engineering exam preparation structured, high-yield, and accessible through expert sprints, solved tutorial sheets, and verified PYQs.",
      "keywords": [
        "motto",
        "slogan",
        "vision",
        "mission",
        "skills mein dum"
      ]
    },
    {
      "question": "What are Skills Seekers' achievements and learner stats?",
      "answer": "Skills Seekers has supported over 25,000+ happy learners, garnered 180,000+ views on its educational YouTube channel, and published 26+ semester crash courses and 50+ verified Bennett University question papers across all 5 semesters.",
      "keywords": [
        "stats",
        "achievements",
        "how many students",
        "views",
        "learners",
        "youtube",
        "numbers"
      ]
    },
    {
      "question": "What is Skills Seekers and BU Resource Hub?",
      "answer": "Skills Seekers is an educational platform providing high-yield crash courses, solved tutorial sheets, verified PYQs, and 1-on-1 mentorship for university engineering students. BU Resource Hub is the dedicated academic resource portal tailored directly to Bennett University curriculum.",
      "keywords": [
        "about",
        "what is",
        "skills seekers",
        "bu resource hub",
        "who are you"
      ]
    },
    {
      "question": "How do I sign up and create an account?",
      "answer": "You can sign up directly by clicking 'Sign Up' in the navigation bar and filling in your details, or by logging in through the official store at skillsseekers.com.",
      "keywords": [
        "sign up",
        "register",
        "create account",
        "how to login"
      ]
    },
    {
      "question": "What are the account and device limits?",
      "answer": "Course access is strictly limited to the purchasing device only. The device cannot be changed later, and accounts will be automatically blocked if concurrent access is attempted from another device.",
      "keywords": [
        "account limit",
        "device limit",
        "multiple devices",
        "sharing account",
        "blocked"
      ]
    },
    {
      "question": "Can I cancel an order or get a refund?",
      "answer": "Per Skills Seekers platform policy, order cancellation or refunds are not allowed once a purchase is completed. Please review course details carefully before enrolling.",
      "keywords": [
        "cancel order",
        "cancellation",
        "refund",
        "return policy",
        "money back"
      ]
    },
    {
      "question": "How do I contact customer support?",
      "answer": "You can reach customer support at skillsseekers16@gmail.com, via WhatsApp at +91 9588598168, or at vanshscholars2006@gmail.com for academic contributions.",
      "keywords": [
        "customer support",
        "email",
        "whatsapp",
        "helpline",
        "contact"
      ]
    },
    {
      "question": "Is 1:1 personal coaching or mentorship available?",
      "answer": "Yes! Dedicated 1:1 personal coaching is available with expert instructors like Pratham Kocher for personal doubt clearing, coding mastery (Java/Python/DSA), and exam sprint coaching. Contact Pratham Kocher via WhatsApp (+91 9588598168) or email to reserve your slot.",
      "keywords": [
        "1:1 coaching",
        "personal mentorship",
        "one to one",
        "private class",
        "live doubts"
      ]
    },
    {
      "question": "What do students say about Skills Seekers? (Testimonials)",
      "answer": "Students have rated Skills Seekers exceptionally: Rahul Verma credited the IMS course for acing college finals, Manya Bhatia scored an A+ in Java after 1-to-1 mentorship with Pratham Kocher, Siddharth Manchanda praised the minimal preparation time needed, and Amit Patel loved the intuitive teaching style.",
      "keywords": [
        "testimonials",
        "reviews",
        "ratings",
        "what students say",
        "feedback",
        "results"
      ]
    },
    {
      "question": "How do I download or view Previous Year Questions (PYQs)?",
      "answer": "You can browse verified papers across all 5 semesters in the Universal PYQ Library (/library) or by semester (/sem1 through /sem5). Every question paper has an instant 1-click built-in PDF preview and direct download.",
      "keywords": [
        "download pyq",
        "view pyq",
        "exam papers",
        "how to see question papers"
      ]
    },
    {
      "question": "How do I contribute or upload a new PYQ paper?",
      "answer": "You can share question papers via WhatsApp at +91 9588598168 or email vanshscholars2006@gmail.com with the Semester, Subject, and Exam Type (Midsem or Endsem). Photos or PDFs are welcome!",
      "keywords": [
        "contribute",
        "share",
        "upload",
        "submit pyq",
        "send paper"
      ]
    },
    {
      "question": "How does the CGPA Calculator work?",
      "answer": "The CGPA & SGPA Calculator (/tools) is configured for Bennett University's 10-point scale: O (10), A+ (9), A (8), B+ (7), B (6), C (5), P (4), and F (0). Simply add your subjects, enter credits and grade points, and it calculates your SGPA and projected CGPA instantly.",
      "keywords": [
        "cgpa calculator",
        "sgpa",
        "grading system",
        "calculate gpa",
        "grade scale"
      ]
    }
  ]
};

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = KB;
    }
    if (typeof window !== 'undefined') {
        window.CHATBOT_KB = KB;
    }
})();
