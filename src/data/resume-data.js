export const personal = {
  name: "Madhu Bashini S",
  location: "Chennai, India",
  email: "madhubashini353@gmail.com",
  phone: "+91 7358115463",
  github: "https://github.com/MadhuBashini107",
  linkedin: "https://linkedin.com/in/madhubashini",
  huggingface: "https://huggingface.co/madhuuuu10",
};

export const objective = "I'm a third-year ECE student at Saveetha Engineering College, Chennai. I work at the intersection of hardware and intelligence — from RTL design in Verilog to training RL agents with GRPO on Qwen2.5. I shipped two reinforcement learning environments for the Meta PyTorch OpenEnv Hackathon. I believe the best engineers speak both silicon and Python.";

export const education = {
  degree: "B.E. Electronics and Communication Engineering",
  institution: "Saveetha Engineering College",
  location: "Thandalam, Chennai",
  period: "Sept 2023 — May 2027",
  cgpa: "8.28 (till 5th Sem)",
};

export const skills = [
  {
    category: "ML / AI",
    items: ["Python", "PyTorch", "RL (GRPO)", "LoRA", "NLP", "Qwen2.5", "GPT-4o", "Prompt Engineering"],
    accent: "yellow",
  },
  {
    category: "MLOps",
    items: ["Docker", "FastAPI", "HuggingFace", "REST APIs", "Pytest"],
    accent: "blue",
  },
  {
    category: "Hardware / VLSI",
    items: ["Verilog HDL", "RTL/FSM Design", "ModelSim", "Vivado", "Cadence (90nm)"],
    accent: "red",
  },
  {
    category: "Embedded",
    items: ["Arduino", "ESP32", "Embedded C", "Sensor Interfacing"],
    accent: "violet",
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "NumPy", "Linux", "SQL"],
    accent: "white",
  },
];

export const projects = [
  {
    title: "CollapseNet v3",
    subtitle: "Fleet AI Oversight",
    date: "Apr 2026",
    context: "Meta PyTorch OpenEnv Hackathon",
    stack: ["Python", "GRPO", "LoRA", "Qwen2.5-1.5B", "TRL", "Unsloth", "FastAPI", "Docker", "HuggingFace"],
    highlights: [
      "Multi-agent RL environment simulating AI model collapse across Science, Medicine, and Legal agents; trained Fleet AI Watchdog using GRPO on Qwen2.5-1.5B with LoRA — reward improved from 0.90 to 0.989 over 17 steps.",
      "Six-dimensional reward function (hallucination detection 30%, severity 20%, trend 15%, retraining F1 20%, explanation 15%); cross-agent contamination matrix.",
      "Real-time dashboard (Chart.js) with collapse indicators, contamination logs, and reward curves; deployed on HuggingFace Spaces via Docker with full OpenEnv REST API.",
    ],
    size: "large",
  },
  {
    title: "Customer Support Triage",
    subtitle: "OpenEnv RL Environment",
    date: "Apr 2026",
    context: "Meta PyTorch OpenEnv Hackathon",
    stack: ["Python", "FastAPI", "Docker", "OpenAI API", "Pytest", "HuggingFace"],
    highlights: [
      "RL environment where agents triage support tickets across category, priority, escalation, and response; 9 hand-crafted scenarios across 3 difficulty tiers.",
      "Reward function with partial credit; achieved ~0.82/~0.68/~0.55 across Easy/Medium/Hard with gpt-4o-mini; deployed on HuggingFace Spaces.",
    ],
    size: "small",
  },
  {
    title: "Mini SoC Design",
    subtitle: "Verilog HDL",
    date: null,
    context: null,
    stack: ["Verilog HDL", "RTL Design", "FSM", "Testbench", "ModelSim", "Vivado"],
    highlights: [
      "Designed modular SoC integrating ALU, 8-register file, FSM-based control unit, and memory interface with address decoding.",
      "Verified through directed and random RTL testbenches; validated timing constraints and signal integrity.",
    ],
    size: "small",
  },
  {
    title: "Parking Management System",
    subtitle: "Verilog HDL",
    date: null,
    context: null,
    stack: ["Verilog HDL", "FSM", "Counters", "Registers", "Simulation"],
    highlights: [
      "FSM-based parking system (IDLE, ENTRY_CHECK, ENTRY_GRANT, EXIT_GRANT, FULL) with up/down counters for slot tracking.",
      "Validated all state transitions and edge cases through simulation testbenches.",
    ],
    size: "large",
  },
  {
    title: "Laser Tripwire Security",
    subtitle: "ESP32 Embedded Systems",
    date: null,
    context: null,
    stack: ["ESP32", "Laser Module", "LDR", "Buzzer", "LED", "Embedded C"],
    highlights: [
      "Built intrusion detection using ESP32 where LDR monitors laser beam intensity; triggers buzzer and LED alert on beam break.",
      "Threshold-based detection with ADC; calibrated sensitivity through resistor tuning for false-alarm-free triggering.",
    ],
    size: "medium",
  },
  {
    title: "Home Automation System",
    subtitle: "Arduino IoT",
    date: null,
    context: null,
    stack: ["Arduino Uno", "DHT11", "PIR Sensor", "Relay Module", "Embedded C"],
    highlights: [
      "Automated fan and lighting control using DHT11 (temp/humidity) and PIR sensor via relay modules; fan triggers above 30°C, lights on motion, serial override.",
    ],
    size: "medium",
  },
];

export const experience = [
  {
    role: "Inplant Training",
    company: "Retech Solutions",
    location: "Chennai",
    period: "Dec 2025 — Jan 2026",
    highlights: [
      "Acquired knowledge in embedded systems, microcontroller programming, and Arduino-based sensor interfacing.",
      "Performed debugging via serial communication tools and developed real-time data monitoring applications.",
    ],
  },
  {
    role: "Internship",
    company: "Innov Edge Technology",
    location: "Chennai",
    period: "Jan 2025 — Feb 2025",
    highlights: [
      "Developed microcontroller-based systems with external peripheral interfacing and embedded C programming.",
      "Performed hardware debugging, serial validation, and documented results in industry-style reports.",
    ],
  },
];
