// ---------------------------
// DATA WITH IMPROVED NOTES
// ---------------------------
const data = [
  {
    subject: "Programming Fundamentals",
    lessons: [
      {
        title: "Lesson 1: Introduction to Programming",
        note: "Covers the concept of programming, how computers interpret instructions, and the role of compilers/interpreters.",
        pdf: "https://bcanpm.com/programming-fundamentals-using-c/"
      },
      {
        title: "Lesson 2: Variables & Data Types",
        note: "Explains variable declaration, memory allocation, and different primitive/non-primitive data types.",
        pdf: "https://bcanpm.com/programming-fundamentals-using-c/"
      },
      {
        title: "Lesson 3: Control Structures",
        note: "Detailed notes on decision making (if-else, switch) and loops (for, while, do-while).",
        pdf: "https://bcanpm.com/programming-fundamentals-using-c/"
      },
      {
        title: "Lesson 4: Functions & Modules",
        note: "Importance of modular programming, function definition, calling, recursion, and parameters.",
        pdf: "https://bcanpm.com/programming-fundamentals-using-c/"
      },
      {
        title: "Lesson 5: Debugging & Best Practices",
        note: "Explains common debugging techniques, use of breakpoints, and coding guidelines.",
        pdf: "https://bcanpm.com/programming-fundamentals-using-c/"
      }
    ]
  },

  {
    subject: "Data Structures & Algorithms",
    lessons: [
      {
        title: "Lesson 1: Arrays & Lists",
        note: "Basic structures, static vs dynamic memory, traversals, insertion, deletion.",
        pdf: "https://www.cl.cam.ac.uk/teaching/2001/DSAlgs/dsa.pdf"
      },
      {
        title: "Lesson 2: Stacks & Queues",
        note: "Real life applications, implementation using arrays & linked lists.",
        pdf: "https://www.geektonight.com/data-structures-and-algorithms-notes/"
      },
      {
        title: "Lesson 3: Trees & Graphs",
        note: "Binary trees, BST, graph traversal BFS & DFS explained clearly.",
        pdf: "https://www.geektonight.com/data-structures-and-algorithms-notes/"
      },
      {
        title: "Lesson 4: Searching & Sorting",
        note: "Bubble, selection, merge, quick sort along with their time complexity.",
        pdf: "https://www.geektonight.com/data-structures-and-algorithms-notes/"
      },
      {
        title: "Lesson 5: Algorithm Complexity & Big-O",
        note: "Time & space complexity explained with examples.",
        pdf: "https://www.noteslover.com/notes/data-structure-and-algorithm-notes"
      }
    ]
  },

  {
    subject: "Database Management Systems",
    lessons: [
      {
        title: "Lesson 1: Introduction to DBMS",
        note: "Explains data, metadata, schemas, and advantages of DBMS.",
        pdf: "https://bcanpm.com/database-management-systems-notes/"
      },
      {
        title: "Lesson 2: ER Diagrams & Modeling",
        note: "Entity types, relationships, cardinality, ER drawing rules.",
        pdf: "https://bcanpm.com/database-management-systems-notes/"
      },
      {
        title: "Lesson 3: SQL Basics",
        note: "Covers SELECT, INSERT, UPDATE, DELETE, JOIN operations.",
        pdf: "https://bcanpm.com/database-management-systems-notes/"
      },
      {
        title: "Lesson 4: Normalization",
        note: "1NF, 2NF, 3NF, BCNF with easy examples.",
        pdf: "https://instapdf.in/dbms-notes/"
      },
      {
        title: "Lesson 5: Transactions & Concurrency",
        note: "ACID properties, schedules, deadlocks.",
        pdf: "https://www.jntufastupdates.com/jntuk-r19-2-2-dbms-material-pdf/"
      }
    ]
  },

  {
    subject: "Computer Networks & Communications",
    lessons: [
      {
        title: "Lesson 1: Network Fundamentals",
        note: "Explains OSI model, LAN, WAN, topology and network devices.",
        pdf: "https://examupdates.in/fundamentals-of-computer-networks-notes/"
      },
      {
        title: "Lesson 2: IP Addressing & Routing",
        note: "IPv4, IPv6, subnetting, routing algorithms.",
        pdf: "https://examupdates.in/fundamentals-of-computer-networks-notes/"
      },
      {
        title: "Lesson 3: TCP/IP & Protocols",
        note: "Covers TCP, UDP, HTTP, FTP, SMTP in detail.",
        pdf: "https://examupdates.in/fundamentals-of-computer-networks-notes/"
      },
      {
        title: "Lesson 4: Wireless & Mobile Networks",
        note: "Wi-Fi standards, 4G/5G communication explained.",
        pdf: "https://examupdates.in/fundamentals-of-computer-networks-notes/"
      },
      {
        title: "Lesson 5: Network Security",
        note: "Firewalls, encryption, threats and attacks.",
        pdf: "https://examupdates.in/fundamentals-of-computer-networks-notes/"
      }
    ]
  },

  {
    subject: "Software Engineering & Project Management",
    lessons: [
      {
        title: "Lesson 1: SDLC",
        note: "Waterfall, Agile, Spiral models explained with diagrams.",
        pdf: "https://www.jntufastupdates.com/"
      },
      {
        title: "Lesson 2: Requirements Engineering",
        note: "Functional & non-functional requirements, SRS creation.",
        pdf: "https://www.jntufastupdates.com/"
      },
      {
        title: "Lesson 3: Design Patterns",
        note: "Singleton, Factory, MVC, architectural patterns.",
        pdf: "https://www.jntufastupdates.com/"
      },
      {
        title: "Lesson 4: Testing & QA",
        note: "Unit testing, white/black box testing, test cases.",
        pdf: "https://www.jntufastupdates.com/"
      },
      {
        title: "Lesson 5: Project Management",
        note: "Planning, scheduling, Gantt charts, cost estimation.",
        pdf: "https://www.jntufastupdates.com/"
      }
    ]
  }
];

// ---------------------------
// BUILD ACCORDION
// ---------------------------
const accordion = document.getElementById("subjectsAccordion");

data.forEach((subj, si) => {
  const id = `subj${si}`;

  const item = `
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button ${si !== 0 ? "collapsed" : ""}"
                data-bs-toggle="collapse" data-bs-target="#${id}">
          📘 ${subj.subject}
        </button>
      </h2>

      <div id="${id}" class="accordion-collapse collapse ${si === 0 ? "show" : ""}">
        <div class="accordion-body">
          ${subj.lessons.map(l =>
            `<div class="lesson-card mb-3">
              <h5><i class="fa-solid fa-book-open"></i> ${l.title}</h5>
              <p>${l.note}</p>
              <a href="${l.pdf}" target="_blank" class="btn btn-sm btn-primary">
                <i class="fa-solid fa-file-pdf"></i> View PDF
              </a>
            </div>`
          ).join("")}
        </div>
      </div>
    </div>
  `;

  accordion.innerHTML += item;
});

// ---------------------------
// SEARCH FUNCTION
// ---------------------------
document.getElementById("searchBox").addEventListener("input", function () {
  const text = this.value.toLowerCase();
  const cards = document.querySelectorAll(".lesson-card");

  cards.forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(text)
      ? "block"
      : "none";
  });
});

// ---------------------------
// DARK MODE
// ---------------------------
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("dark");
};

// ---------------------------
// BACK TO TOP BUTTON
// ---------------------------
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.onclick = () =>
  window.scrollTo({ top: 0, behavior: "smooth" });

