# Exam Prep Mastery

This is the smartest move you have made. Moving from a single HTML file to a proper Full-Stack Engineering prompt is how you get a robust, bug-free application that actually scales.

Below is the Master Specification Document. You can copy this entire block and give it to a Full Stack Engineer (or an AI like GPT-4o/Claude 3.5) to build the app properly using Next.js.

This document is under 50,000 characters and contains everything: The Logic, The Database Schema, The UI System, and the Content.

🚀 PROJECT SPECIFICATION: LCU Prep (Exam Preparation Platform)
Role: Senior Full-Stack Engineer & Product Designer.
Goal: Build a production-ready, mobile-first web application called LCU Prep.
Core Value Proposition: "4 out of 15 Tutorial Questions will appear in the exam. We provide verified answers to all 15."

1. TECHNICAL STACK (Strict Requirements)
Framework: Next.js 14+ (App Router).
Styling: Tailwind CSS.
Backend/Database: Supabase (PostgreSQL + Auth).
Payments: Paystack (via react-paystack).
Icons: Lucide React.
Deployment: Vercel.
2. THE DESIGN SYSTEM (UI/UX)
Vibe: Professional, Academic, Expensive, Clean. (Inspiration: Linear, Notion, Stripe).

A. Color Palette (Tailwind Config)
Primary (Action): Royal Blue bg-blue-600 (#2563EB) -> Used for "Get Started", "Unlock".
Secondary (Brand): Deep Navy bg-slate-900 (#0F172A) -> Used for Headings, Wallet Cards.
Background: Off-White bg-slate-50 (#F8FAFC).
Surface: Pure White bg-white (#FFFFFF).
Success: Emerald text-emerald-600 -> Used for "Solved" badges.
B. Typography
Headings/UI: Plus Jakarta Sans (Geometric, modern, trustworthy).
Reading Content: Merriweather (Serif, high readability, academic feel).
C. UI Component Patterns
Cards: Pure white, rounded-2xl, Border slate-100, Shadow: shadow-[0_8px_30px_rgb(0,0,0,0.04)].
Buttons: rounded-xl, font-bold, py-3.
Inputs: bg-slate-50, border-slate-200, Focus ring blue-100.
Loader: A global loading spinner must block interaction during Auth/Payment states.
3. DATABASE SCHEMA (Supabase SQL)
Please implement the following Row Level Security (RLS) enabled tables:

code
SQL

download

content_copy

expand_less
-- 1. PROFILES (Extends Auth)
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  faculty text, -- e.g., "IRM", "Engineering"
  level text,   -- e.g., "100L"
  created_at timestamptz default now()
);

-- 2. PURCHASES (Tracks Unlocks)
create table public.purchases (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  course_id text not null, -- e.g., "irm102"
  amount numeric,
  reference text, -- Paystack Ref
  created_at timestamptz default now()
);

-- 3. COURSES (Content)
-- Note: You can seed this via JSON, but structure should be:
-- id (text), code (text), title (text), faculty (text), level (text), price (int), questions (jsonb)
4. PAGE-BY-PAGE SPECIFICATION

Page 1: Landing Page (/)
Hero: Headline "4 out of 15 Tutorial Questions will appear in your exam."
Subhead: "We provide First Class level solutions to all 15 tutorial questions."
Action: Two buttons. "Find My Course" (Goes to Signup) and "I have an account" (Goes to Login).
Social Proof: "Value Cards" showing: "All 15 Solved", "100% Coverage", "First Class Answers".
Page 2: Auth (/login & /signup)
Logic: Use Supabase Auth.
Signup Fields: Full Name, Email, Password, Faculty (Dropdown), Level (Dropdown).
Critical: On successful signup, immediately create a row in public.profiles with the user's Name, Faculty, and Level. Do not redirect until this data is saved.
Page 3: Student Dashboard (/dashboard)
Header: "Hi, [Student Name]".
Filter Logic: Automatically filter the course list to match the student's Faculty and Level (from their Profile).
Course Card: Shows Course Code (e.g., IRM 102), Title, and Status.
Status Logic: Check public.purchases. If course_id exists for this user -> Show "Owned" (Green). Else -> Show "Locked" (Grey).
Page 4: Course Detail (/course/[id])
Header: Course Title & Code.
The List: Display all 15 questions in a vertical list.
Access Logic:
Question 1: Always Unlocked (Free Preview). Click to open Answer View.
Questions 2-15:
If User has NOT paid: Show "Locked" icon. Clicking triggers Payment Modal.
If User HAS paid: Show "View Answer" arrow. Clicking opens Answer View.
Sticky Footer (Mobile): If not paid, show "Unlock Full Access • ₦1,000".
Page 5: Answer View (/course/[id]/[questionId])
Layout: Distraction-free reading mode.
Typography: Use Merriweather for the content.
Watermark: Overlay the User's Name and Email (rotated 45deg, opacity 0.05) across the screen to prevent sharing.
Navigation: "Next Question" and "Previous Question" buttons.
Page 6: Profile (/profile)
Wallet Card: Deep Navy background. Shows "Referral Earnings: ₦0".
Actions: "Withdraw" (Alert: Coming Soon), "Invite Friend" (Copies link).
Library: Link to "My Purchases".
5. PAYMENT LOGIC (Paystack)
User clicks "Unlock" on Course Page.
App checks if User is logged in.
Initialize Paystack Popup (react-paystack) with:
email: User's email.
amount: 100000 (1000 Naira in Kobo).
key: pk_live_2320cc6bb508955bd07391f75a4c73d757a0d6f6.
On Success:
Insert row into public.purchases via Supabase client.
Show "Success Toast".
Refresh Page Data (Unlock the content immediately).
6. CONTENT SEED DATA (JSON)
Use this JSON data to populate the app's content.

code
JSON

[
  {
    "id": "irm102",
    "code": "IRM 102",
    "title": "Library Routines",
    "faculty": "IRM",
    "level": "100L",
    "price": 1000,
    "questions": [
      { "q": "How do the routines of academic, public, and special libraries differ?", "a": "### Academic Libraries\nRoutines focus on supporting curriculum and research. Acquisitions are driven by faculty. Circulation allows long-term borrowing.\n\n### Public Libraries\nRoutines are geared towards community needs and recreation. Collection is broader (fiction, local interest). Circulation is high-volume with shorter loans.\n\n### Special Libraries\nRoutines are highly specialized. Acquisitions are on-demand. Dissemination is proactive to specific staff." },
      { "q": "Why are standard operating procedures (SOPs) essential?", "a": "### Consistency\nEnsures every user receives the same level of service.\n\n### Training\nServes as a tool for new staff.\n\n### Crisis Management\nProvides reference for complex situations." },
      { "q": "Explain the library acquisition process.", "a": "### 1. Needs Assessment\nAnalyzing user requests.\n### 2. Selection\nChoosing materials based on policy.\n### 3. Ordering\nPlacing orders with vendors.\n### 4. Receiving\nVerifying arrival.\n### 5. Processing\nStamping ownership." },
      { "q": "Key factors in collection development policy?", "a": "1. User Needs (Demographics)\n2. Budgetary Constraints\n3. Institutional Mission\n4. Format Selection\n5. Weeding Criteria" },
      { "q": "Compare DDC and LCC systems.", "a": "### DDC (Dewey)\nUsed in public libraries. Numerical (000-999). Hierarchical.\n\n### LCC (Library of Congress)\nUsed in academic libraries. Alphanumeric (A-Z). Enumerative. Better for large collections." },
      { "q": "Fundamental elements of circulation policy?", "a": "1. Patron Eligibility\n2. Loan Periods\n3. Renewal Limits\n4. Fines and Fees" },
      { "q": "Advantages of Interlibrary Loan (ILL).", "a": "Creates a 'library without walls'. Cost-effective. Fosters resource sharing." },
      { "q": "Best practices for reference interview.", "a": "Approachability, Open-ended questions, Active listening, Neutral questioning, Closure." },
      { "q": "How libraries promote information literacy.", "a": "Workshops, One-on-one instruction, LibGuides, Critical thinking advocacy." },
      { "q": "Strategies for diverse community engagement.", "a": "Needs assessment, Partnerships, Inclusive programming, Multilingual materials." },
      { "q": "Library marketing strategies.", "a": "Segmentation, Branding, Digital presence, Outreach events." },
      { "q": "Preservation vs Conservation.", "a": "Preservation: Proactive (Climate control).\nConservation: Reactive (Repairing torn pages)." },
      { "q": "Best practices for digitization.", "a": "High-res standards (TIFF), Copyright clearance, Robust metadata." },
      { "q": "Challenges in digital preservation.", "a": "Tech obsolescence, High cost, Link rot, DRM restrictions." },
      { "q": "Considerations for library space design.", "a": "Accessibility, Zoning (Quiet vs Loud), Flexibility, Power/WiFi access." }
    ]
  },
  {
    "id": "irm103",
    "code": "IRM 103",
    "title": "Libraries and Societies",
    "faculty": "IRM",
    "level": "100L",
    "price": 1000,
    "questions": [
      { "q": "Define a library and its primary functions.", "a": "### Definition\nA social institution that collects, preserves, and disseminates information.\n\n### Functions\n1. Gateway to Information.\n2. Education Support.\n3. Cultural Preservation.\n4. Social Hub." },
      { "q": "Historical development of libraries.", "a": "### Ancient\nMesopotamia (Clay), Egypt (Papyrus).\n### Medieval\nMonasteries.\n### Renaissance\nPrinting press.\n### Modern\nPublic tax-supported libraries." },
      { "q": "Relationship between libraries and education.", "a": "Support formal education (exams), fight illiteracy, enable independent lifelong learning." },
      { "q": "Public libraries and social inclusion.", "a": "Provide free services to marginalized groups. Bridge the digital divide. Host community events." },
      { "q": "Five major types of libraries.", "a": "1. Public\n2. Academic\n3. School\n4. Special\n5. National" },
      { "q": "Libraries and lifelong learning.", "a": "Early literacy (Storytime), Adult education, Self-directed skill acquisition." },
      { "q": "Impact of ICT on libraries.", "a": "OPACs, Remote access (e-books), Virtual reference, Digitization, RFID automation." },
      { "q": "Challenges of libraries in Nigeria.", "a": "Funding, Infrastructure (Power), Staffing, Illiteracy, Maintenance." },
      { "q": "Role of school libraries.", "a": "Supplement textbooks, Teach research skills, Foster reading culture." },
      { "q": "Libraries and democracy.", "a": "Intellectual freedom, Fighting censorship, Privacy protection, Freedom of information." },
      { "q": "Library as a social institution.", "a": "Established by society to serve society. Preserves collective memory. Evolves with social needs." },
      { "q": "Supporting persons with disabilities.", "a": "Assistive tech (Screen readers), Braille books, Physical ramps, Outreach." },
      { "q": "Ethical responsibilities.", "a": "Confidentiality, Equitable access, Intellectual freedom, Professionalism." },
      { "q": "Relevance of traditional libraries.", "a": "Physical space for study, Digital divide bridge, Human guidance, Community hub." },
      { "q": "Strategies for library awareness.", "a": "Social media, School partnerships, Pop-up libraries, User advocacy groups." }
    ]
  },
  {
    "id": "irm104",
    "code": "IRM 104",
    "title": "Introduction to Computer",
    "faculty": "IRM",
    "level": "100L",
    "price": 1000,
    "questions": [
      { "q": "What is a computer? Discuss booting.", "a": "### Computer\nElectronic device that accepts data, processes it, and produces output.\n### Booting\nLoading OS to RAM.\n### Restarting\nClearing RAM.\n### Shutdown\nCutting power safely." },
      { "q": "Differentiate 3rd and 4th Gen computers.", "a": "### 3rd Gen (1964-71)\nIntegrated Circuits (ICs). Keyboards.\n### 4th Gen (1971-Present)\nMicroprocessors (VLSI). CPU on one chip." },
      { "q": "Drawbacks of 1st Gen computers.", "a": "Massive size, Immense heat, Unreliable (Vacuum tubes), High power consumption, Machine language only." },
      { "q": "Classifying computers.", "a": "1. By Type (Analog, Digital, Hybrid)\n2. By Size (Super, Mainframe, Micro)\n3. By Purpose (General, Special)" },
      { "q": "Categories of micro computers.", "a": "Desktop, Laptop, Tablet, Smartphone." },
      { "q": "Supercomputers vs Mainframes.", "a": "Super: Calculation speed (Weather).\nMainframe: Bulk data processing (Banks)." },
      { "q": "System Software vs Utility.", "a": "OS (Windows) controls hardware. Utility (Antivirus) maintains system." },
      { "q": "Functions of System Software.", "a": "Process management, Memory management, File management, Security." },
      { "q": "Hardware components.", "a": "Input (Mouse), Output (Monitor), System Unit (CPU), Storage (HDD)." },
      { "q": "Firmware vs Cache.", "a": "Firmware: Low-level control (BIOS).\nCache: High-speed CPU memory." },
      { "q": "Auxiliary Storage examples.", "a": "HDD (Magnetic), SSD (Flash), Optical (CD/DVD)." },
      { "q": "Computer Network factors.", "a": "Resource sharing, Communication, Cost reduction, Data backup." },
      { "q": "ROM vs RAM.", "a": "RAM: Volatile, Read/Write.\nROM: Non-volatile, Read-only (BIOS)." },
      { "q": "LAN vs WAN.", "a": "LAN: Local area (Building).\nWAN: Wide area (Internet)." },
      { "q": "Impact of computers in office.", "a": "Speed, Efficiency, Reduced filing, Global communication, Better decisions." }
    ]
  },
  {
    "id": "irm105",
    "code": "IRM 105",
    "title": "Data Modelling and Storage",
    "faculty": "IRM",
    "level": "100L",
    "price": 1000,
    "questions": [
      { "q": "What is a data model? Criteria for storage?", "a": "### Data Model\nConceptual representation of data structures (Entities, Attributes).\n### Criteria\nSpeed, Capacity, Security, Cost." },
      { "q": "Explain Entity, Attribute, Primary Key.", "a": "Entity: Object (Student).\nAttribute: Characteristic (Name).\nPrimary Key: Unique ID." },
      { "q": "ERD vs Data Dictionary.", "a": "ERD: Visual diagram.\nData Dictionary: Text-based schema description." },
      { "q": "Master vs Transaction files.", "a": "Master: Permanent records.\nTransaction: Temporary daily events." },
      { "q": "Reasons for data modeling.", "a": "Blueprint for coding, Communication, Consistency." },
      { "q": "Hierarchical vs Network DB.", "a": "Hierarchical: Tree (1 parent).\nNetwork: Flexible (Multiple parents)." },
      { "q": "Evaluating data models.", "a": "Simplicity, Expressiveness, Integrity, Shareability." },
      { "q": "Database vs File.", "a": "File: Flat, redundant.\nDatabase: Organized, secure, relational." },
      { "q": "Multidimensional DB vs Object DB.", "a": "Multidimensional: Data cubes (OLAP).\nObject: Stores data + methods." },
      { "q": "Optimizing storage vs speed.", "a": "Normalization saves space. Indexing speeds up access." },
      { "q": "Strengths of Relational DB.", "a": "Standard SQL, Flexible, Data integrity. Weakness: Slower with massive unstructured data." },
      { "q": "Data Warehouse.", "a": "Central repository for analysis (BI)." },
      { "q": "Steps in building data model.", "a": "Identify Entities -> Attributes -> Relationships -> Keys -> Normalize." },
      { "q": "Example of Entity/Attribute.", "a": "Entity: Car.\nAttribute: Color, Model, Plate Number." }
    ]
  },
  {
    "id": "lis104",
    "code": "LIS 104",
    "title": "Information Architecture",
    "faculty": "IRM",
    "level": "100L",
    "price": 1000,
    "questions": [
      { "q": "What is IA? Importance?", "a": "Structural design of information environments. Organizing websites for usability. Prevents info overload." },
      { "q": "IA vs UX vs IxD.", "a": "UX: Emotional experience.\nIxD: Button behavior.\nIA: Structure/Map." },
      { "q": "IA improves findability.", "a": "Logical grouping + Clear labeling + Navigation = Reduced cognitive load." },
      { "q": "Multidisciplinary nature of IA.", "a": "Library Science (Cataloging), Psychology (Mental models), Architecture, CS." },
      { "q": "Taxonomy vs Ontology.", "a": "Taxonomy: Hierarchy (Parent/Child).\nOntology: Complex relationships." },
      { "q": "Skills for IA.", "a": "User research, Content audit, Wireframing, Analytical thinking." },
      { "q": "Dan Brown's Principles.", "a": "Object, Choice, Disclosure, Exemplar, Front Door." },
      { "q": "IA Tools.", "a": "OptimalSort (Card sorting), Figma (Wireframe), Google Analytics." },
      { "q": "Content Strategy phases.", "a": "Planning -> Creation -> Maintenance -> Governance." },
      { "q": "Card Sorting.", "a": "User research method to group topics logically." },
      { "q": "Three Pillars of IA.", "a": "Content, Users, Context." },
      { "q": "Mobile IA challenges.", "a": "Screen space, Touch targets. Solution: Prioritization, Hamburger menus." },
      { "q": "Ethical considerations.", "a": "Accessibility, Dark patterns, Bias, Privacy." },
      { "q": "IA vs Content Strategy.", "a": "IA = Structure (Skeleton). CS = Substance (Furniture)." },
      { "q": "Steps to create IA.", "a": "Research -> Audit -> Strategy -> Design -> Test." }
    ]
  }
]

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://lcuprep.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a5df7370-91cf-4c38-a058-57c2ce139842).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
