// Verified tertiary programme structure — Botho University Eswatini (official public catalogue).
// Retrieved 2026-12-19; official public bundle Last-Modified header: Wed, 02 Dec 2026 15:41:15 GMT.
// Botho publishes SEMESTER 1–8 only; no year labels or intake versions are inferred.
// Published rows include specialisation tracks and elective-choice alternatives. Do not treat every row as mandatory.
// Raw research extract with descriptions and source notes: workspace source-research/botho-eswatini-programs.json.

export type VerifiedModule = {
  code: string;
  title: string;
  type: string;
  groupLabel: string | null;
  credits: number;
  prerequisite: string | null;
  corequisite: string | null;
};

export type VerifiedSemester = {
  label: string;
  officialModuleCredits: number | null;
  modules: VerifiedModule[];
};

export type VerifiedProgramme = {
  id: string;
  institutionId: string;
  name: string;
  code: string;
  duration: string;
  totalCredits: number;
  totalRequiredModules: string | null;
  sourceUrl: string;
  semesters: VerifiedSemester[];
};

export const VERIFIED_PROGRAMME_SOURCES = {
  "institution": "Botho University",
  "campus": "Eswatini",
  "retrievedDate": "2026-12-19",
  "programmesPage": "https://www.bothouniversity.com/eswatini/programmes",
  "publicBundle": "https://www.bothouniversity.com/assets/index-Bn-XDYyf.js",
  "publicBundleLastModified": "Wed, 02 Dec 2026 15:41:15 GMT",
  "caveats": [
    "Semester labels are preserved exactly; no year labels are inferred.",
    "Published rows include mutually exclusive specialisation tracks and elective-choice alternatives.",
    "No curriculum approval or intake-effective date is claimed.",
    "Confirm current modules with Botho University before relying on them."
  ]
} as const;

export const VERIFIED_PROGRAMMES: VerifiedProgramme[] = [
  {
    "id": "com-7bo-23",
    "institutionId": "botho-eswatini",
    "name": "Bachelor of Science in Computing",
    "code": "COM-7BO-23",
    "duration": "4 years",
    "totalCredits": 480,
    "totalRequiredModules": "Software Engineering specialisation 31 (23 core + 8 specialisation), Network and Infrastructure Management specialisation 30 (23 core + 7 specialisation)",
    "sourceUrl": "https://www.bothouniversity.com/course/eswatini/BachelorofScienceinComputing",
    "semesters": [
      {
        "label": "SEMESTER 1",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "C5-CE1-20",
            "title": "Computer and its Essentials 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C5-MAT-20",
            "title": "Mathematics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C5-OSH-11",
            "title": "Operating Systems and Hardware",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C5-PLD-20",
            "title": "Programming Logic and Design",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D6-AWS-20",
            "title": "Academic Writing for STEM",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 2",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "C6-CE2-20",
            "title": "Computer and its Essentials 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C5-CE1-20",
            "corequisite": null
          },
          {
            "code": "C6-CSA-20",
            "title": "Computer System Architecture",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C6-DMA-19",
            "title": "Discrete Mathematics",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "C5-MAT-20",
            "corequisite": null
          },
          {
            "code": "C6-NEF-23",
            "title": "Networking Fundamentals",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C6-PIE-20",
            "title": "Professional Issues and Ethics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 3",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "C6-DMP-20",
            "title": "Database Management Practice Lab",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": "C6-DMS-23"
          },
          {
            "code": "C6-DMS-23",
            "title": "Database Management Systems",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": "C6-DMP-20"
          },
          {
            "code": "C6-IPC-11",
            "title": "Introduction to Programming using C++",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "C5-PLD-20",
            "corequisite": null
          },
          {
            "code": "C6-LIE-19",
            "title": "Linux Essentials",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 4",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "C6-DMO-11",
            "title": "Database Management Using Oracle",
            "type": "Software Engineering Specialisation",
            "groupLabel": "Software Engineering Specialisation",
            "credits": 20,
            "prerequisite": "C6-DMS-23",
            "corequisite": null
          },
          {
            "code": "C6-WDD-20",
            "title": "Web Design and Development",
            "type": "Software Engineering Specialisation",
            "groupLabel": "Software Engineering Specialisation",
            "credits": 10,
            "prerequisite": null,
            "corequisite": "C6-WDP-20"
          },
          {
            "code": "C6-WDP-20",
            "title": "Web Design Practice Lab",
            "type": "Software Engineering Specialisation",
            "groupLabel": "Software Engineering Specialisation",
            "credits": 10,
            "prerequisite": null,
            "corequisite": "C6-WDD-20"
          },
          {
            "code": "C7-SEN-11",
            "title": "Software Engineering",
            "type": "Software Engineering Specialisation",
            "groupLabel": "Software Engineering Specialisation",
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-MD2-11",
            "title": "Managing Business Desktops 2",
            "type": "Network and Infrastructure Management Specialisation",
            "groupLabel": "Network and Infrastructure Management Specialisation",
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-NH1-11",
            "title": "Managing Network Hardware 1",
            "type": "Network and Infrastructure Management Specialisation",
            "groupLabel": "Network and Infrastructure Management Specialisation",
            "credits": 20,
            "prerequisite": "C6-NEF-23",
            "corequisite": null
          },
          {
            "code": "C7-WN1-11",
            "title": "Windows Network Administration 1",
            "type": "Network and Infrastructure Management Specialisation",
            "groupLabel": "Network and Infrastructure Management Specialisation",
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 5",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "C7-ITE-20",
            "title": "Internet Technologies",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-JAV-11",
            "title": "Programming using Java",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "C5-PLD-20",
            "corequisite": null
          },
          {
            "code": "C7-RMS-20",
            "title": "Research Methods for STEM",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-PN1-11",
            "title": "Programming Using .NET 1",
            "type": "Software Engineering Specialisation",
            "groupLabel": "Software Engineering Specialisation",
            "credits": 20,
            "prerequisite": "C5-PLD-20",
            "corequisite": null
          },
          {
            "code": "C8-WN2-11",
            "title": "Windows Network Administration 2",
            "type": "Network and Infrastructure Management Specialisation",
            "groupLabel": "Network and Infrastructure Management Specialisation",
            "credits": 20,
            "prerequisite": "C7-WN1-11",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 6",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "C7-DSA-11",
            "title": "Data Structures and Algorithms",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "C6-IPC-11",
            "corequisite": null
          },
          {
            "code": "C7-ITP-11",
            "title": "IT Project Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-ADJ-11",
            "title": "Advanced Java",
            "type": "Software Engineering Specialisation",
            "groupLabel": "Software Engineering Specialisation",
            "credits": 20,
            "prerequisite": "C7-JAV-11",
            "corequisite": null
          },
          {
            "code": "C8-NH2-11",
            "title": "Managing Network Hardware 2",
            "type": "Network and Infrastructure Management Specialisation",
            "groupLabel": "Network and Infrastructure Management Specialisation",
            "credits": 20,
            "prerequisite": "C7-NH1-11",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 7",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "B8-ENI-20",
            "title": "Entrepreneurship and Innovation",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-RP1-20",
            "title": "Research Project 1: Proposal Writing",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C7-RMS-20",
            "corequisite": null
          },
          {
            "code": "C8-HCI-23",
            "title": "Human Computer Interaction",
            "type": "Software Engineering Specialisation",
            "groupLabel": "Software Engineering Specialisation",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C8-PN2-11",
            "title": "Programming Using .NET 2",
            "type": "Software Engineering Specialisation",
            "groupLabel": "Software Engineering Specialisation",
            "credits": 20,
            "prerequisite": "C7-PN1-11",
            "corequisite": null
          },
          {
            "code": "C6-NSE-20",
            "title": "Network Security",
            "type": "Network and Infrastructure Management Specialisation",
            "groupLabel": "Network and Infrastructure Management Specialisation",
            "credits": 10,
            "prerequisite": "C6-NEF-23",
            "corequisite": null
          },
          {
            "code": "C8-LNA-11",
            "title": "Linux Network Administration",
            "type": "Network and Infrastructure Management Specialisation",
            "groupLabel": "Network and Infrastructure Management Specialisation",
            "credits": 20,
            "prerequisite": "C6-LIE-19",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 8",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "C8-PPC-26",
            "title": "Professional Practice in Computing",
            "type": "Core",
            "groupLabel": null,
            "credits": 40,
            "prerequisite": "240 credits",
            "corequisite": null
          },
          {
            "code": "C8-RP2-20",
            "title": "Research Project 2: Dissertation",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "C7-RP1-20",
            "corequisite": null
          }
        ]
      }
    ]
  },
  {
    "id": "ncf-8bo-23",
    "institutionId": "botho-eswatini",
    "name": "BSc in Network Security and Computer Forensics",
    "code": "NCF-8BO-23",
    "duration": "4 years",
    "totalCredits": 480,
    "totalRequiredModules": "37 (35 core + 2 elective)",
    "sourceUrl": "https://www.bothouniversity.com/course/eswatini/BScinNetworkSecurityandComputerForensics",
    "semesters": [
      {
        "label": "SEMESTER 1",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "C5-CE1-20",
            "title": "Computer and its Essentials 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C5-MAT-20",
            "title": "Mathematics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C5-OSH-11",
            "title": "Operating Systems and Hardware",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C5-PLD-20",
            "title": "Programming Logic and Design",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D6-AWS-20",
            "title": "Academic Writing for STEM",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 2",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "C6-CE2-20",
            "title": "Computer and its Essentials 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C5-CE1-20",
            "corequisite": null
          },
          {
            "code": "C6-DBC-20",
            "title": "Database Concepts",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C6-EOL-20",
            "title": "Essentials of Linux",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C5-OSH-11",
            "corequisite": null
          },
          {
            "code": "C6-NEF-20",
            "title": "Networking Fundamentals",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C6-PIE-20",
            "title": "Professional Issues and Ethics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 3",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "C6-CFL-23",
            "title": "Computer Forensics Lab",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": "C6-CFO-23"
          },
          {
            "code": "C6-CFO-23",
            "title": "Computer Forensics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": "C6-CFL-23"
          },
          {
            "code": "C6-PUC-20",
            "title": "Programming Using C++",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "C5-PLD-20",
            "corequisite": null
          },
          {
            "code": "C6-RSL-20",
            "title": "Routing and Switching Lab",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C6-NEF-20",
            "corequisite": "C6-RSW-20"
          },
          {
            "code": "C6-RSW-20",
            "title": "Routing and Switching",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C6-NEF-20",
            "corequisite": "C6-RSL-20"
          }
        ]
      },
      {
        "label": "SEMESTER 4",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "C6-NSE-20",
            "title": "Network Security",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C6-NEF-20",
            "corequisite": null
          },
          {
            "code": "C6-OSF-23",
            "title": "Operating System Forensics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C6-CFO-23",
            "corequisite": null
          },
          {
            "code": "C6-PCS-23",
            "title": "Principles of Cyber Security",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C6-SCS-25",
            "title": "Scripting for Cyber Security",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "C6-PUC-20",
            "corequisite": null
          },
          {
            "code": "C6-WMS-23",
            "title": "Wireless and Mobile Security",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 5",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "C7-CGT-23",
            "title": "Cryptographic Techniques",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-EHK-13",
            "title": "Ethical Hacking",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "C6-PCS-23",
            "corequisite": null
          },
          {
            "code": "C7-FIT-23",
            "title": "Forensics Investigation Techniques",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C6-OSF-23",
            "corequisite": null
          },
          {
            "code": "C7-IDS-23",
            "title": "Information and Data Security",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-SDN-20",
            "title": "Software Defined Network Engineering",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C6-RSW-20, C6-RSL-20",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 6",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "C7-AEH-23",
            "title": "Advanced Ethical Hacking",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C7-EHK-13",
            "corequisite": null
          },
          {
            "code": "C7-MAN-13",
            "title": "Malware Analysis",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "C6-NSE-20",
            "corequisite": null
          },
          {
            "code": "C7-MFO-20",
            "title": "Mobile Forensics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C6-CFO-23",
            "corequisite": null
          },
          {
            "code": "C7-RMS-20",
            "title": "Research Methods for STEM",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-CCS-20",
            "title": "Cloud Computing and Security",
            "type": "Elective (Choose one)",
            "groupLabel": "Elective (Choose one)",
            "credits": 10,
            "prerequisite": "C6-NEF-20",
            "corequisite": null
          },
          {
            "code": "C7-IOT-23",
            "title": "Internet of Things",
            "type": "Elective (Choose one)",
            "groupLabel": "Elective (Choose one)",
            "credits": 10,
            "prerequisite": "C6-NEF-20",
            "corequisite": null
          },
          {
            "code": "C7-SDE-20",
            "title": "Security by Design",
            "type": "Elective (Choose one)",
            "groupLabel": "Elective (Choose one)",
            "credits": 10,
            "prerequisite": "C6-NSE-20",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 7",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "B8-ENI-20",
            "title": "Entrepreneurship and Innovation",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-CCI-25",
            "title": "Cyber Crime Investigation",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-CYL-23",
            "title": "Cyber Law",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C7-RP1-20",
            "title": "Research Project 1: Proposal Writing",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C7-RMS-20",
            "corequisite": null
          },
          {
            "code": "C8-ISG-23",
            "title": "Information Security Management and Governance",
            "type": "Elective (Choose one)",
            "groupLabel": "Elective (Choose one)",
            "credits": 10,
            "prerequisite": "C6-PIE-20",
            "corequisite": null
          },
          {
            "code": "C8-MAS-20",
            "title": "Media and Storage",
            "type": "Elective (Choose one)",
            "groupLabel": "Elective (Choose one)",
            "credits": 10,
            "prerequisite": "C6-CFO-23",
            "corequisite": null
          },
          {
            "code": "C8-MEF-23",
            "title": "Media Forensics",
            "type": "Elective (Choose one)",
            "groupLabel": "Elective (Choose one)",
            "credits": 10,
            "prerequisite": "C6-CFO-23",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 8",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "C7-PPC-20",
            "title": "Professional Practice in Computing",
            "type": "Core",
            "groupLabel": null,
            "credits": 40,
            "prerequisite": "240 credits",
            "corequisite": null
          },
          {
            "code": "C8-RP2-20",
            "title": "Research Project 2: Dissertation",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "C7-RP1-20",
            "corequisite": null
          }
        ]
      }
    ]
  },
  {
    "id": "bba-7bm-21",
    "institutionId": "botho-eswatini",
    "name": "Bachelor of Business Administration in Business Management",
    "code": "BBA-7BM-21",
    "duration": "4 years",
    "totalCredits": 490,
    "totalRequiredModules": "43 (39 core + 4 elective)",
    "sourceUrl": "https://www.bothouniversity.com/course/eswatini/BachelorofBusinessAdministrationinBusinessManagement",
    "semesters": [
      {
        "label": "SEMESTER 1",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A5-IFA-20",
            "title": "Introduction to Financial Accounting",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B5-BM1-20",
            "title": "Business Management 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B5-BS1-17",
            "title": "Business Mathematics and Statistics 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B5-LAB-20",
            "title": "Legal Aspects of Business",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C5-IMO-20",
            "title": "Introduction to MS Office",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D5-AWB-20",
            "title": "Academic Writing for Business",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 2",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A6-FA1-17",
            "title": "Financial Accounting 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "A5-IFA-20",
            "corequisite": null
          },
          {
            "code": "B5-BS2-17",
            "title": "Business Mathematics and Statistics 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B5-BS1-17",
            "corequisite": null
          },
          {
            "code": "B5-PMK-20",
            "title": "Principles of Marketing",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B6-BM2-20",
            "title": "Business Management 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B5-BM1-20",
            "corequisite": null
          },
          {
            "code": "B6-MIE-17",
            "title": "Microeconomics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-CRM-20",
            "title": "Customer Relationship Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 3",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A6-FA2-17",
            "title": "Financial Accounting 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "A6-FA1-17",
            "corequisite": null
          },
          {
            "code": "B6-BIS-20",
            "title": "Business Information Systems",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C5-IMO-20",
            "corequisite": null
          },
          {
            "code": "B6-FFM-20",
            "title": "Fundamentals of Financial Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B6-MAE-17",
            "title": "Macroeconomics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B6-MIE-17",
            "corequisite": null
          },
          {
            "code": "B6-OBE-20",
            "title": "Organisational Behaviour",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B6-SBM-21",
            "title": "Small Business Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 4",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A6-CAF-17",
            "title": "Computerised Accounting",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C5-IMO-20",
            "corequisite": null
          },
          {
            "code": "A6-COA-20",
            "title": "Cost Accounting",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B6-COB-21",
            "title": "Consumer Behaviour",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B6-MKT-20",
            "title": "Marketing Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B5-PMK-20",
            "corequisite": null
          },
          {
            "code": "B6-OPM-20",
            "title": "Operations Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B6-PMT-21",
            "title": "Purchasing Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 5",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "B7-CFI-21",
            "title": "Corporate Finance",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B6-FFM-20",
            "corequisite": null
          },
          {
            "code": "B7-IEM-20",
            "title": "Import and Export Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-PRM-20",
            "title": "Project Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-QUM-20",
            "title": "Quality Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-FBM-20",
            "title": "Family Business Management",
            "type": "Elective (Choose Two)",
            "groupLabel": "Elective (Choose Two)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-IBM-20",
            "title": "International Business Management",
            "type": "Elective (Choose Two)",
            "groupLabel": "Elective (Choose Two)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-MNC-21",
            "title": "Managing Consulting",
            "type": "Elective (Choose Two)",
            "groupLabel": "Elective (Choose Two)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 6",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "B7-EBS-20",
            "title": "E-Business",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-HRM-20",
            "title": "Human Resource Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-RMB-20",
            "title": "Research Methods in Business",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-TLM-21",
            "title": "Transport and Logistics Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-BEC-20",
            "title": "Business Ethics and Corporate Social Responsibility",
            "type": "Elective (Choose two)",
            "groupLabel": "Elective (Choose two)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-BMT-20",
            "title": "Brand Management",
            "type": "Elective (Choose Two)",
            "groupLabel": "Elective (Choose Two)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-CGV-20",
            "title": "Corporate Governance",
            "type": "Elective (Choose Two)",
            "groupLabel": "Elective (Choose Two)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-CHM-20",
            "title": "Change Management",
            "type": "Elective (Choose Two)",
            "groupLabel": "Elective (Choose Two)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 7",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "B6-SCM-26",
            "title": "Introduction to Supply Chain Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-KNM-21",
            "title": "Knowledge Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-RP1-20",
            "title": "Research Project 1: Proposal Writing",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B7-RMB-20",
            "corequisite": null
          },
          {
            "code": "B7-STM-20",
            "title": "Strategic Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B8-ENI-20",
            "title": "Entrepreneurship and Innovation",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 8",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "B7-PPB-20",
            "title": "Professional Practice in Business",
            "type": "Core",
            "groupLabel": null,
            "credits": 40,
            "prerequisite": "240 Credits",
            "corequisite": null
          },
          {
            "code": "B7-RP2-20",
            "title": "Research Project 2: Dissertation",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "B7-RP1-20",
            "corequisite": null
          }
        ]
      }
    ]
  },
  {
    "id": "bco-7bo-20",
    "institutionId": "botho-eswatini",
    "name": "Bachelor of Commerce in Accounting",
    "code": "BCO-7BO-20",
    "duration": "4 years",
    "totalCredits": 480,
    "totalRequiredModules": "38 (37 Core and 1 Elective)",
    "sourceUrl": "https://www.bothouniversity.com/course/eswatini/BachelorofCommerceinAccounting",
    "semesters": [
      {
        "label": "SEMESTER 1",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A5-FBF-20",
            "title": "Fundamentals of Business and Finance",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B5-BM1-20",
            "title": "Business Management 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B5-BS1-17",
            "title": "Business Mathematics and Statistics 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B5-LAB-20",
            "title": "Legal Aspects of Business",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C5-IMO-20",
            "title": "Introduction to MS Office",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D5-AWB-20",
            "title": "Academic Writing for Business",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 2",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A6-BEA-20",
            "title": "Business Ethics and Assurance",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "A6-CP1-20",
            "title": "Computerised Accounting 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "A6-IFA-25",
            "title": "Introduction to Financial Accounting",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B5-PMK-20",
            "title": "Principles of Marketing",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B6-BM2-20",
            "title": "Business Management 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B5-BM1-20",
            "corequisite": null
          },
          {
            "code": "B6-BS2-21",
            "title": "Business Mathematics and Statistics 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B5-BS1-17",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 3",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A6-CA1-20",
            "title": "Corporate Administration 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "A6-COA-20",
            "title": "Cost Accounting",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "A6-FA1-17",
            "title": "Financial Accounting 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "A6-IFA-25",
            "corequisite": null
          },
          {
            "code": "A6-TA1-20",
            "title": "Taxation 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "A7-CP2-25",
            "title": "Computerised Accounting 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "A6-CP1-20",
            "corequisite": null
          },
          {
            "code": "B6-MIE-17",
            "title": "Microeconomics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 4",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A6-ASS-20",
            "title": "Audit and Assurance",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "A6-BEA-20",
            "corequisite": null
          },
          {
            "code": "A6-CSC-20",
            "title": "Corporate Secretaryship",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "A6-FM1-20",
            "title": "Financial Management 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "A7-FA2-17",
            "title": "Financial Accounting 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "A6-FA1-17",
            "corequisite": null
          },
          {
            "code": "B6-MAE-17",
            "title": "Macroeconomics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B6-MIE-17",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 5",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A7-FIR-13",
            "title": "Financial Reporting",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "A7-FA2-17",
            "corequisite": null
          },
          {
            "code": "A7-MAC-17",
            "title": "Management Accounting",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "A6-COA-20",
            "corequisite": null
          },
          {
            "code": "A7-TA2-20",
            "title": "Taxation 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "A6-TA1-20",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 6",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "A7-BAV-20",
            "title": "Business Analysis and Valuation Using Financial Statements",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "A7-FA2-17",
            "corequisite": null
          },
          {
            "code": "A7-COL-20",
            "title": "Company Law",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "B5-LAB-20",
            "corequisite": null
          },
          {
            "code": "A7-FM2-20",
            "title": "Financial Management 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "A6-FM1-20",
            "corequisite": null
          },
          {
            "code": "B7-RMB-20",
            "title": "Research Methods in Business",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "A7-AS2-20",
            "title": "Audit and Assurance 2",
            "type": "Elective (Choose one)",
            "groupLabel": "Elective (Choose one)",
            "credits": 10,
            "prerequisite": "A6-ASS-20",
            "corequisite": null
          },
          {
            "code": "A7-RMI-20",
            "title": "Risk Management and Insurance",
            "type": "Elective (Choose one)",
            "groupLabel": "Elective (Choose one)",
            "credits": 10,
            "prerequisite": "B6-BS2-21",
            "corequisite": null
          },
          {
            "code": "A7-TA3-20",
            "title": "Taxation 3",
            "type": "Elective (Choose one)",
            "groupLabel": "Elective (Choose one)",
            "credits": 10,
            "prerequisite": "A7-TA2-20",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 7",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A7-CA2-20",
            "title": "Corporate Administration 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "A6-CA1-20",
            "corequisite": null
          },
          {
            "code": "A7-PSR-20",
            "title": "Public Sector Financial Reporting",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "A7-FA2-17",
            "corequisite": null
          },
          {
            "code": "A7-RP1-20",
            "title": "Research Project 1: Proposal Writing",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B7-RMB-20",
            "corequisite": null
          },
          {
            "code": "B7-CGV-20",
            "title": "Corporate Governance",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B8-ENI-20",
            "title": "Entrepreneurship and Innovation",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 8",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "A7-PRA-20",
            "title": "Professional Practice in Accounting",
            "type": "Core",
            "groupLabel": null,
            "credits": 40,
            "prerequisite": "240 Credits",
            "corequisite": null
          },
          {
            "code": "A7-RP2-20",
            "title": "Research Project 2: Dissertation",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "A7-RP1-20",
            "corequisite": null
          }
        ]
      }
    ]
  },
  {
    "id": "him-7bo-23",
    "institutionId": "botho-eswatini",
    "name": "Bachelor of Science in Health Information Management",
    "code": "HIM-7BO-23",
    "duration": "4 years",
    "totalCredits": 480,
    "totalRequiredModules": "35 (32 core + 3 elective)",
    "sourceUrl": "https://www.bothouniversity.com/course/eswatini/BachelorofScienceinHealthInformationManagement",
    "semesters": [
      {
        "label": "SEMESTER 1",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "B5-BM1-20",
            "title": "Business Management 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "C5-CE1-20",
            "title": "Computer and its Essentials 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D6-AWS-20",
            "title": "Academic Writing for STEM",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D6-IAP-21",
            "title": "Introduction to Anatomy and Physiology",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D6-LHP-23",
            "title": "Law and HIM Practice",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 2",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "B5-PMK-20",
            "title": "Principles of Marketing",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B6-BM2-20",
            "title": "Business Management 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "B5-BM1-20",
            "corequisite": null
          },
          {
            "code": "C6-CE2-20",
            "title": "Computer and its Essentials 2",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C5-CE1-20",
            "corequisite": null
          },
          {
            "code": "D6-HET-21",
            "title": "Health Ethics",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D6-IPP-21",
            "title": "Introduction to Pathology and Pharmacology",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "D6-IAP-21",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 3",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "B6-OPM-20",
            "title": "Operations Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D5-BLS-21",
            "title": "Basic Life Support and Emergency Care",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D5-IEH-21",
            "title": "Introduction to E-Health",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D5-MDB-21",
            "title": "Medical Databases 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "C6-CE2-20",
            "corequisite": null
          },
          {
            "code": "D6-IMT-21",
            "title": "Introduction to Medical Terminology",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "D6-IPP-21",
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 4",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "D5-CHA-21",
            "title": "Computing in Health Administration 1",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D5-IGH-23",
            "title": "Introduction to Global Health",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D6-EPI-13",
            "title": "Epidemiology",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D6-ITR-25",
            "title": "Medical Transcription",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "D6-IMT-21",
            "corequisite": null
          },
          {
            "code": "A5-IFA-20",
            "title": "Introduction to Financial Accounting",
            "type": "Elective (Choose One)",
            "groupLabel": "Elective (Choose One)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B5-FFM-25",
            "title": "Fundamentals of Financial Management",
            "type": "Elective (Choose one)",
            "groupLabel": "Elective (Choose one)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 5",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "B6-PTM-21",
            "title": "Procurement and Tender Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D6-PCM-23",
            "title": "Principles of Community Health",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D7-BIO-23",
            "title": "Biostatistics",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "D6-EPI-13",
            "corequisite": null
          },
          {
            "code": "D7-DMI-23",
            "title": "Data Management and Information Governance",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 6",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "D6-FHI-23",
            "title": "Fundamentals of Health Insurance",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D7-DCO-13",
            "title": "Disease Coding",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "D6-IMT-21",
            "corequisite": null
          },
          {
            "code": "D7-HIS-21",
            "title": "Health Information Systems",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "D7-DMI-23",
            "corequisite": null
          },
          {
            "code": "D7-RME-23",
            "title": "Research Methods",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 7",
        "officialModuleCredits": 60,
        "modules": [
          {
            "code": "B8-ENI-20",
            "title": "Entrepreneurship and Innovation",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D7-HIR-21",
            "title": "Health Information Risk Management",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D7-RPP-23",
            "title": "Research Project Proposal",
            "type": "Core",
            "groupLabel": null,
            "credits": 10,
            "prerequisite": "D7-RME-23",
            "corequisite": null
          },
          {
            "code": "B7-HRM-20",
            "title": "Human Resource Management",
            "type": "Elective (Choose two)",
            "groupLabel": "Elective (Choose two)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "B7-PRM-20",
            "title": "Project Management",
            "type": "Elective (Choose two)",
            "groupLabel": "Elective (Choose two)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          },
          {
            "code": "D7-HEC-23",
            "title": "Health Economics",
            "type": "Elective (Choose two)",
            "groupLabel": "Elective (Choose two)",
            "credits": 10,
            "prerequisite": null,
            "corequisite": null
          }
        ]
      },
      {
        "label": "SEMESTER 8",
        "officialModuleCredits": null,
        "modules": [
          {
            "code": "D7-PPR-21",
            "title": "Professional Practice in HIM",
            "type": "Core",
            "groupLabel": null,
            "credits": 40,
            "prerequisite": "240 credits",
            "corequisite": null
          },
          {
            "code": "D8-RPD-25",
            "title": "Research Project 2 (Dissertation)",
            "type": "Core",
            "groupLabel": null,
            "credits": 20,
            "prerequisite": "D7-BIO-23, D7-RPP-23",
            "corequisite": null
          }
        ]
      }
    ]
  }
];
