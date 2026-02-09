# 💾 Disk Scheduling Simulator

A modern, interactive web application to visualize and analyze Disk Scheduling Algorithms. Built for the **CS432P Operating Systems** course.

![alt text](image-1.png)
![alt text](image-2.png)

## 🚀 Features

* **6 Core Algorithms:** Simulate FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK.
* **Interactive Visualization:** Real-time seek graphs powered by **Chart.js**.
* **Comparison Mode:** Run all algorithms simultaneously to find the most efficient one.
* **Educational Mode:**
    * **Theory Cards:** Explains definitions, pros/cons, and time complexity ($O(N)$).
    * **Step-by-Step Logs:** Shows the exact math for every head movement (e.g., `|53 - 98| = 45`).
* **Modern UI:** "macOS Pro" aesthetic with glassmorphism, dark mode, and smooth animations.

## 🛠️ Tech Stack

* **Framework:** React (Vite)
* **Styling:** Tailwind CSS
* **Charts:** Chart.js & React-Chartjs-2
* **Icons:** Lucide React

## 📦 Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/aadithya-vimal/Disk-Scheduling-Algorithm-Simulator](https://github.com/aadithya-vimal/Disk-Scheduling-Algorithm-Simulator)
    cd disk-scheduler
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Visit `http://localhost:5173` to view the app.

## 📚 Algorithms Implemented

| Algorithm | Description | Complexity |
| :--- | :--- | :--- |
| **FCFS** | First Come First Serve. Simple but inefficient. | $O(N)$ |
| **SSTF** | Shortest Seek Time First. Greedy approach, reduces seek time. | $O(N^2)$ |
| **SCAN** | Elevator Algorithm. Moves end-to-end servicing requests. | $O(N \log N)$ |
| **C-SCAN** | Circular SCAN. Jumps to the start after reaching the end. | $O(N \log N)$ |
| **LOOK** | SCAN without hitting the absolute disk edges (0/199). | $O(N \log N)$ |
| **C-LOOK** | C-SCAN without hitting the absolute disk edges. | $O(N \log N)$ |

## 👨‍💻 Contributors

* **Aadithya Vimal** - (Lead Developer & UI Design)
* **Gudisa Hasya Reddy** - (Algorithm Logic, Documentation, Testing)

---
*Submitted for **Course CS432P: Operating Systems** (2025-26)*
