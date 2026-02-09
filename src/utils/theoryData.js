export const algorithmInfo = {
  FCFS: {
    title: "First Come First Serve (FCFS)",
    description: "The simplest disk scheduling algorithm. Requests are addressed in the exact order they arrive in the disk queue.",
    pros: ["Simple to implement.", "No starvation (every request eventually gets served).", "Fair to all processes."],
    cons: ["Does not optimize seek time.", "Can result in 'wild' head swings (e.g., 0 to 199 to 10).", "Generally poor performance."],
    complexity: "O(N)",
    examTip: "Use this as a baseline. If other algorithms don't beat FCFS, they are performing poorly."
  },
  SSTF: {
    title: "Shortest Seek Time First (SSTF)",
    description: "Selects the request with the minimum seek time from the current head position. It's essentially a 'Greedy' algorithm.",
    pros: ["Significantly reduces total seek time compared to FCFS.", "Increases throughput."],
    cons: ["Can cause Starvation (requests far from the head may never be served).", "High variance in response time.", "Overhead in calculating distances."],
    complexity: "O(N^2) or O(N log N) depending on implementation",
    examTip: "Always check for 'Starvation' when analyzing SSTF. If new requests keep arriving near the head, far-away requests wait forever."
  },
  SCAN: {
    title: "SCAN (Elevator Algorithm)",
    description: "The disk arm moves in one direction (e.g., towards higher values), servicing requests until it hits the edge of the disk (0 or 199), then reverses.",
    pros: ["No starvation.", "Good variance/response time.", "Solves the fairness issue of SSTF."],
    cons: ["Long wait times for requests at the 'other end' of the disk.", "Unnecessary travel to the disk edge even if no requests are there (solved by LOOK)."],
    complexity: "O(N log N)",
    examTip: "Remember: SCAN touches the 'end' (0 or 199), even if the last request is at 190."
  },
  CSCAN: {
    title: "C-SCAN (Circular SCAN)",
    description: "Like SCAN, but treats the disk as circular. When it reaches the end, it jumps back to the beginning without servicing requests on the return trip.",
    pros: ["Provides more uniform wait times compared to SCAN.", "Treats the cylinder list as a circular list."],
    cons: ["More seek movements than SCAN (due to the long jump).", "The jump adds a small delay."],
    complexity: "O(N log N)",
    examTip: "Great for video streaming or high-throughput systems where uniform response time is key."
  },
  LOOK: {
    title: "LOOK",
    description: "Similar to SCAN, but the arm only goes as far as the last request in each direction, then reverses immediately without hitting the disk edge.",
    pros: ["Saves time by not traveling to the absolute end (0 or 199) unnecessarily.", "Better performance than SCAN."],
    cons: ["Complex to implement (needs to know 'max' request)."],
    complexity: "O(N log N)",
    examTip: "This is usually the 'Real World' preferred algorithm over SCAN."
  },
  CLOOK: {
    title: "C-LOOK",
    description: "The circular version of LOOK. It scans in one direction to the last request, then jumps to the first request in that direction.",
    pros: ["More efficient than C-SCAN (skips empty edge space).", "Low variance."],
    cons: ["Slightly more overhead to find min/max requests."],
    complexity: "O(N log N)",
    examTip: "Often the most efficient general-purpose algorithm."
  }
};