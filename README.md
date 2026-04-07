# Procurement Academy

<p align="center">
  <img src="./image.png" alt="Procurement Academy Screenshot" width="800">
</p>

<p align="center">
  An interactive, comprehensive web application designed to teach procurement from scratch. Perfect for beginners who have never encountered procurement concepts before.
</p>

## 🎯 Overview

**Procurement Academy** is a browser-based learning platform that covers the entire procurement lifecycle through interactive modules, simulations, and quizzes. No prior knowledge required—just open the app and start learning.

## ✨ Features

### 📚 9 Interactive Learning Modules

1. **What is Procurement?** - Understanding the fundamentals
2. **Procurement Lifecycle** - Visual walkthrough of all 8 stages
3. **Key Documents** - PR, PO, RFQ, Receipt, Invoice, and Contract explained with examples
4. **Roles & Responsibilities** - Who does what in procurement
5. **Interactive Simulation** - Step-by-step procurement scenario with decision-making
6. **Three-Way Matching** - Learn to verify purchases before payment
7. **Approval Workflows** - Understand approval thresholds and escalation
8. **Vendor Management** - Supplier selection, evaluation, and relationship management
9. **Final Quiz** - Test your knowledge with 15 questions across 3 difficulty levels

### 🎨 Design Highlights

- **Editorial Design** - Clean, magazine-style aesthetic with Playfair Display and Source Sans 3 typography
- **Dark Navy + Amber Theme** - Professional color palette that's easy on the eyes
- **Responsive Layout** - Works on desktop, tablet, and mobile devices
- **Progress Tracking** - Visual progress bar shows completion across all modules
- **Interactive Elements** - Click through steps, flip cards, and make choices in simulations

## 🚀 Try It Now

### ✅ Live Demo (No Installation Required)

**🌐 https://arufian.github.io/procurement-academy/**

Just click the link and start learning! No signup, no download, no installation. Your progress is automatically saved in your browser.

---

### 💻 Run Locally (For Developers)

Want to run it on your own machine? Since the app uses React with JSX, you'll need a simple HTTP server:

#### Option 1: Python

```bash
cd procurement-academy
python3 -m http.server 8080
```

Then open: http://localhost:8080

#### Option 2: Node.js

```bash
cd procurement-academy
npx serve
```

#### Option 3: VS Code Live Server

Install the "Live Server" extension in VS Code, right-click on `index.html`, and select "Open with Live Server"

## 📖 What You'll Learn

By the end of this course, you will understand:

- **Core Concepts**
  - The difference between procurement and purchasing
  - Direct vs. indirect procurement
  - Three-way matching and why it matters
  - Segregation of duties

- **Process Flow**
  - How a purchase requisition becomes a purchase order
  - The full procurement lifecycle (8 stages)
  - Document flow from PR → RFQ → PO → Receipt → Invoice → Payment

- **Practical Skills**
  - How to evaluate suppliers
  - Reading and creating procurement documents
  - Understanding approval thresholds
  - Identifying and preventing procurement fraud

- **Key Documents**
  - Purchase Requisition (PR)
  - Request for Quotation (RFQ)
  - Purchase Order (PO)
  - Goods Receipt
  - Invoice
  - Contract

## 🎓 Target Audience

- **Complete Beginners** - Never heard of procurement? Start here!
- **Students** - Business, supply chain, or operations students
- **Career Changers** - Switching to procurement or supply chain roles
- **Small Business Owners** - Learning to set up proper purchasing processes
- **Anyone** - Who wants to understand how organizations buy things

## 📁 Project Structure

```
procurement-academy/
├── index.html          # Main entry point
├── css/
│   └── styles.css      # All styling (editorial design system)
├── js/
│   ├── app.js          # App shell, navigation, routing
│   ├── context.js      # State management & progress tracking
│   └── modules/
│       ├── overview.js     # What is Procurement?
│       ├── lifecycle.js    # Procurement Lifecycle
│       ├── documents.js    # Key Documents
│       ├── roles.js        # Roles & Responsibilities
│       ├── simulation.js   # Interactive Simulation
│       ├── matching.js     # Three-Way Matching
│       ├── approvals.js    # Approval Workflows
│       ├── vendors.js      # Vendor Management
│       └── quiz.js         # Final Quiz
└── README.md           # This file
```

## 🛠️ Tech Stack

- **React 18** - UI framework (via CDN, no build step required)
- **Babel Standalone** - JSX transformation in browser
- **Vanilla CSS** - Custom design system (no frameworks)
- **LocalStorage** - Progress persistence across sessions

## 🎮 Interactive Features

- **Procurement Simulation** - Walk through a real scenario making choices at each step
- **Three-Way Matching Exercise** - Click to match fields across PO, Receipt, and Invoice
- **Approval Flow Visualizer** - See how approval chains change based on purchase amount
- **Vendor Scorecards** - Interactive vendor evaluation tables
- **Knowledge Quizzes** - 15 questions with explanations for each answer

## 📸 Screenshots

### Welcome Screen

The app starts with an overview of what procurement is and why it matters.

### Procurement Lifecycle

Click through each of the 8 stages to understand the full process.

### Document Examples

See real examples of PR, PO, RFQ, Receipt, Invoice, and Contract documents.

### Interactive Simulation

Make decisions in a realistic procurement scenario and get feedback.

## 🔒 Privacy

All progress is stored locally in your browser using LocalStorage. No data is sent to any server. Your learning is completely private.

## 📜 License

MIT License - Feel free to use, modify, and distribute as needed.

## 🙏 Credits

Created with love for anyone who wants to learn procurement. No prior experience required.

## 🤝 Contributing

Found a bug or have a suggestion? Feel free to open an issue or submit a pull request.

---

**Happy Learning!** 🎓
