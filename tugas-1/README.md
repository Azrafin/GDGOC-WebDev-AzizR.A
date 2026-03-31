# 🚀 Kodemic Event Registration Mini Site
> **Elevating Digital Talents through Immersive Tech Bootcamps.**

Kodemic is a high-conversion landing page and registration platform built for the next generation of developers and AI engineers. Designed with a focus on modern UX/UI principles, this project provides a seamless bridge between discovering a curriculum and securing a spot in the program.

---

## 📖 Overview
This project was developed as part of the **GDGOC ITS Web Development** program. It serves as a modern, high-performance landing page for "Kodemic 2026", featuring a clean aesthetic, responsive design, and a unique client-side data persistence system.

The primary goal is to provide a frictionless user journey: from a compelling Hero section, through detailed program exploration, to a final intuitive registration form.

## ✨ Key Features
* **Modern Hero Section:** High-impact visuals with a clear Call-to-Action (CTA) to drive conversions.
* **Curated Program Display:** Structured grid showcasing three core paths: *Web Development, AI / Machine Learning,* and *Programming Fundamentals.*
* **Intuitive Registration Flow:** A clean, validated form designed with "Glassmorphism" aesthetics for a premium tech feel.
* **Native CSV Persistence:** Leverages the modern **File System Access API** to save registrant data directly to a local `.csv` file without needing a backend.
* **Smooth UX Enhancements:** Includes "Scroll-Reveal" animations and toast notifications for real-time user feedback.
* **Responsive Design:** Fully optimized for mobile, tablet, and desktop viewing.

## 🛠️ Tech Stack
- **Frontend:** HTML5 (Semantic), CSS3 (Custom Variables & Flexbox/Grid).
- **Interactions:** Vanilla JavaScript (ES6+).
- **Icons:** [Phosphor Icons](https://phosphoricons.com/).
- **Typography:** Inter (via Google Fonts).
- **API:** Web File System Access API (Local Data Storage).

## ⚙️ How It Works
### Registration Logic
1.  **User Input:** The user fills out the registration form with their details and program preference.
2.  **File System Handshake:** Upon the first submission, the browser prompts the user to create or select a `.csv` file on their local machine.
3.  **Silent Append:** Subsequent registrations are automatically appended to the same file using a "Seek-and-Write" logic, ensuring data integrity without overwriting previous entries.
4.  **Feedback:** The system provides instant feedback via animated toast notifications for successful saves or errors.

## 🚀 Installation & Usage
Since this is a client-side project, no complex installation is required.

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/username/kodemic-mini-site.git](https://github.com/username/kodemic-mini-site.git)
    ```
2.  **Navigate to Directory:**
    ```bash
    cd kodemic-mini-site
    ```
3.  **Run the Project:**
    - Simply open `index.html` in a modern web browser (Chrome or Edge recommended for File System API support).
    - *Optional:* Use the "Live Server" extension in VS Code for the best experience.

## 📂 Project Structure
```text
├── index.html   # Core structure with semantic HTML5
├── style.css    # Modern UI styling with CSS Variables
├── script.js     # Modular JS logic (Scroll reveal, Form handling, CSV API)
└── README.md    # Documentation