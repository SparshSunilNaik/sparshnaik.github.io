import type { Project, FocusArea, SkillGroup, Experience, Education, Achievement } from '../types'

// ============================================================
// PROJECTS — extracted from super resume
// ============================================================

export const projects: Project[] = [
  // ---- SYSTEMS, CLOUD, NETWORKING & ROBOTICS ----
  {
    id: 'vla-robotics',
    title: 'Vision-Language-Action System for Autonomous Robotics',
    summary:
      'Perception-to-action platform integrating real-time visual input, AI-assisted decision-making, ego-state tracking, and robotic actuation for autonomous navigation.',
    tags: ['Python', 'FastAPI', 'REST APIs', 'Computer Vision', 'Vision-Language Models', 'Embedded Systems'],
    problem:
      'Autonomous robots need a reliable pipeline from visual perception to physical action, with safety handling for dynamic environments.',
    approach:
      'Built REST APIs and asynchronous interfaces connecting perception, inference, navigation, and control modules across edge and host systems. Implemented stale-frame detection, command validation, and fault-handling mechanisms.',
    outcome:
      'Delivered modular control workflows covering perception, reasoning, action execution, and observation feedback with bounded recovery behaviour.',
    category: 'Autonomous Systems',
    featured: true,
    year: '2026',
  },
  {
    id: 'polaris',
    title: 'Polaris: RGB-Only Autonomous Drone Navigation',
    summary:
      'Autonomous drone navigation system for GPS-denied environments using only RGB vision — no dedicated depth sensors.',
    tags: ['Python', 'PX4', 'MAVSDK', 'Gazebo Harmonic', 'RGB Vision', 'Monocular Depth Estimation', 'Offboard Control'],
    problem:
      'Drone navigation in GPS-denied or visually challenging environments typically requires expensive depth sensors.',
    approach:
      'Integrated PX4 Software-in-the-Loop simulation with Gazebo and MAVSDK. Designed a local-goal navigation architecture combining desired-motion generation, reactive obstacle avoidance, safety supervision, and active-perception recovery.',
    outcome:
      'Validated autonomous arming, takeoff, telemetry collection, landing, and disarming workflows. Implemented confidence-aware flight control and deterministic yaw-scan recovery.',
    category: 'Autonomous Systems',
    featured: true,
    status: 'In Development',
    year: '2026',
  },
  {
    id: '5g-network-slicing',
    title: 'QoS-Aware 5G Network Slicing and Edge Orchestration Platform',
    summary:
      'QoS-aware 5G Standalone slicing platform supporting eMBB, URLLC, and mMTC traffic classes on a Kubernetes-based Multi-access Edge Computing infrastructure.',
    tags: ['Linux', 'Open5GS', 'UERANSIM', 'Kubernetes', 'Docker', 'Python', 'Prometheus'],
    problem:
      'Modern 5G deployments need adaptive, traffic-class-aware slicing with fault-tolerant scheduling and low tail latency.',
    approach:
      'Designed a Kubernetes-based multi-node MEC platform with containerised network functions, adaptive resource allocation, and fault-tolerant scheduling. Engineered predictive orchestration and monitoring workflows.',
    outcome:
      'Reduced tail latency by over 40% and packet-loss events by 70% through predictive orchestration.',
    category: 'Systems',
    featured: true,
    year: '2026',
  },
  {
    id: 'gpu-autoscaling',
    title: 'GPU Resource Scheduling and Autoscaling Platform',
    summary:
      'Kubernetes-based GPU scheduling platform for containerised machine learning training and inference workloads.',
    tags: ['Kubernetes', 'Docker', 'Linux', 'NVIDIA Container Runtime', 'Metrics-Based Autoscaling'],
    problem:
      'Running ML workloads on shared GPU clusters requires reliable resource management, scheduling, and autoscaling.',
    approach:
      'Configured Linux GPU worker nodes, Docker runtimes, GPU resource advertisement, monitoring services, and metrics-driven autoscaling. Validated GPU-enabled workloads inside Kubernetes.',
    outcome:
      'Delivered repeatable deployment and troubleshooting procedures for GPU containers, workload scheduling, and infrastructure monitoring.',
    category: 'Systems',
    year: '2026',
  },
  {
    id: 'sage',
    title: 'Sage: Local Coding Agent in C',
    summary:
      'Lightweight local coding agent written in C, targeting macOS with a portable architecture for later Windows compatibility.',
    tags: ['C', 'macOS', 'Systems Programming', 'CLI Design', 'Process Management', 'File Operations'],
    problem:
      'Existing coding agents depend on heavy runtimes; a C-native agent can run with minimal overhead on any POSIX system.',
    approach:
      'Planned a modular agent loop covering user instructions, context management, file inspection, command execution, tool invocation, model interaction, and structured response generation. Designed safety boundaries for shell execution and destructive actions.',
    outcome:
      'Created the project repository and architecture roadmap for incremental implementation of a terminal-based coding assistant.',
    category: 'Systems',
    status: 'In Development',
    year: '2026',
  },
  // ---- AI, MACHINE LEARNING & DATA ----
  {
    id: 'splitbrain-rag',
    title: 'SplitBrain-RAG: Cross-Device Retrieval-Augmented Generation',
    summary:
      'Cross-device RAG system with backend services on Windows and local language-model inference on a Mac using Ollama and Qwen.',
    tags: ['Python', 'FastAPI', 'Streamlit', 'Ollama', 'Qwen', 'REST APIs'],
    problem:
      'Running privacy-conscious RAG experimentation without depending entirely on hosted model APIs.',
    approach:
      'Developed FastAPI services and a Streamlit interface for document interaction, retrieval workflows, and prompt construction. Integrated local Ollama inference across independently managed application components on two operating systems.',
    outcome:
      'Delivered a working cross-device RAG pipeline supporting private, locally-run language model inference.',
    category: 'Machine Learning',
    featured: true,
    year: '2026',
  },
  {
    id: 'dynamic-pricing-rl',
    title: 'Dynamic Pricing using Reinforcement Learning',
    summary:
      'Reinforcement-learning approaches (PPO, SAC, DDPG, MASAC) for adaptive dynamic pricing under changing demand and market conditions.',
    tags: ['Python', 'Reinforcement Learning', 'PPO', 'SAC', 'DDPG', 'Multi-Agent Learning', 'Data Analysis'],
    problem:
      'Traditional rule-based pricing does not adapt to dynamic market conditions and demand fluctuations in real time.',
    approach:
      'Investigated single-agent and multi-agent formulations. Developed a MASAC-based multi-agent pricing system. Compared models using revenue, pricing stability, demand response, and convergence criteria.',
    outcome:
      'Research received the Best Paper Award at COMSIA 2026 and was accepted for publication.',
    category: 'Reinforcement Learning',
    featured: true,
    year: '2025–2026',
  },
  {
    id: 'domain-generalization',
    title: 'Domain Generalization Benchmarking with DomainBed',
    summary:
      'Benchmarking domain-generalization methods using the DomainBed framework to study model performance under distribution shift.',
    tags: ['Python', 'PyTorch', 'DomainBed', 'Deep Learning', 'Experiment Tracking', 'Model Evaluation'],
    problem:
      'Models often fail when deployed outside their training distribution; systematic benchmarking is needed to compare generalization strategies.',
    approach:
      'Configured baseline algorithms, datasets, training runs, and cross-domain evaluation workflows for reproducible comparison. Analysed generalization gaps across source and unseen target domains.',
    outcome:
      'Documented experimental findings on domain-generalization gaps in a structured technical report.',
    githubUrl: 'https://github.com/SparshSunilNaik/domain-bed.git',
    category: 'Deep Learning',
    year: '2025',
  },
  {
    id: 'model-compression',
    title: 'Deep Learning Model Compression Study',
    summary:
      'Comparative study of neural-network compression techniques — pruning, post-training quantization, quantization-aware training, and knowledge distillation — on SVHN.',
    tags: ['TensorFlow', 'Python', 'SVHN', 'Pruning', 'Post-Training Quantization', 'Knowledge Distillation'],
    problem:
      'Deploying deep learning models on resource-constrained hardware requires systematic evaluation of size and accuracy trade-offs.',
    approach:
      'Evaluated compressed models on SVHN using accuracy, model size, inference efficiency, and compression trade-offs. Built repeatable experimentation workflows.',
    outcome:
      'Delivered comparative analysis of how different compression strategies affect predictive performance and deployment cost.',
    category: 'Deep Learning',
    year: '2025',
  },
  {
    id: 'cifar100-cnn',
    title: 'Custom CNN Architecture for CIFAR-100 Classification',
    summary:
      'Custom convolutional neural network for CIFAR-100 using depthwise-separable residual blocks and Squeeze-and-Excitation attention.',
    tags: ['Python', 'TensorFlow', 'Deep Learning', 'CNNs', 'Depthwise-Separable Convolutions', 'Squeeze-and-Excitation'],
    problem:
      'Efficient fine-grained image classification across 100 categories requires a network that balances representation quality and computational cost.',
    approach:
      'Combined residual learning, channel-wise feature recalibration (SE attention), and efficient depthwise-separable convolutions. Performed architecture-level experimentation.',
    outcome:
      'Demonstrated effective classification with a computationally efficient architecture on the CIFAR-100 benchmark.',
    category: 'Computer Vision',
    year: '2025',
  },
  {
    id: 'smart-helmet',
    title: 'Smart Helmet with Embedded Activity Classification',
    summary:
      'IoT-based smart helmet prototype using an ESP32 and IMU sensor data for activity and motion-state classification via an on-device neural network.',
    tags: ['ESP32', 'IMU Sensors', 'Embedded Systems', 'Python', 'Neural Networks', 'IoT'],
    problem:
      'Activity monitoring in industrial or safety settings requires lightweight, embedded ML inference on low-power hardware.',
    approach:
      'Designed and trained a compact 16–8–4 multilayer perceptron for lightweight inference from sensor-derived features. Integrated sensing, preprocessing, classification, and device-level logic.',
    outcome:
      'Delivered an end-to-end embedded monitoring workflow from IMU sensor input to on-device activity classification.',
    category: 'IoT',
    year: '2024–2025',
  },
]

// ============================================================
// FOCUS AREAS
// ============================================================

export const focusAreas: FocusArea[] = [
  {
    title: 'Autonomous Systems & Robotics',
    description: 'Building perception-to-action pipelines for drones and robots operating in real environments.',
  },
  {
    title: 'Vision-Language Models',
    description: 'Connecting language understanding with spatial reasoning and physical robot control.',
  },
  {
    title: 'Edge AI & Embedded ML',
    description: 'Deploying intelligent models on resource-constrained hardware and edge devices.',
  },
  {
    title: 'Cloud & 5G Infrastructure',
    description: 'Designing scalable, QoS-aware networking and compute platforms.',
  },
  {
    title: 'Reinforcement Learning',
    description: 'Applying RL to real-world decision problems — from pricing to autonomous navigation.',
  },
  {
    title: 'Research Engineering',
    description: 'Translating published research into reproducible, deployable systems.',
  },
]

// ============================================================
// SKILLS
// ============================================================

export const skillGroups: SkillGroup[] = [
  {
    label: 'Programming Languages',
    skills: ['Python', 'C++', 'C', 'Java', 'SQL'],
  },
  {
    label: 'Machine Learning & AI',
    skills: ['Deep Learning', 'Computer Vision', 'Reinforcement Learning', 'Vision-Language Models', 'Retrieval-Augmented Generation', 'Model Compression', 'Domain Generalization'],
  },
  {
    label: 'Frameworks & Libraries',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'FastAPI', 'Flask', 'Streamlit', 'OpenCV', 'NumPy', 'Pandas'],
  },
  {
    label: 'Systems & Infrastructure',
    skills: ['Linux', 'Docker', 'Kubernetes', 'Container Orchestration', 'GPU Workload Scheduling', 'Edge Computing', 'CI/CD', 'WSL2'],
  },
  {
    label: 'Networking & Robotics',
    skills: ['TCP/IP', 'Open5GS', 'UERANSIM', 'QoS Scheduling', 'MEC', 'PX4', 'MAVSDK', 'Gazebo'],
  },
  {
    label: 'Databases & Data Tools',
    skills: ['SQL', 'MongoDB', 'Data Modelling', 'Data Processing'],
  },
  {
    label: 'Software Engineering',
    skills: ['Data Structures & Algorithms', 'OOP', 'REST APIs', 'System Design', 'Async Programming', 'Test Automation', 'Log Analysis'],
  },
  {
    label: 'Developer Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Google Colab', 'Docker Desktop', 'CMake', 'Bash'],
  },
]

// ============================================================
// EDUCATION
// ============================================================

export const education: Education[] = [
  {
    institution: 'KLE Technological University',
    degree: 'B.E. Computer Science and Engineering (Artificial Intelligence)',
    dates: '2023 – Present',
    grade: 'CGPA: 9.00 / 10',
  },
  {
    institution: 'Arjuna Science PU College, Dharwad',
    degree: 'Pre-University Education, Science Stream',
    dates: '2021 – 2023',
    grade: 'PCM: 92%',
  },
]

// ============================================================
// EXPERIENCE / LEADERSHIP
// ============================================================

export const experience: Experience[] = [
  {
    role: 'President',
    organization: 'Data Science Club',
    dates: '2025 – Present',
    type: 'leadership',
    responsibilities: [
      'Led technical workshops, datathons, and peer-learning sessions in programming, data science, machine learning, and applied AI.',
      'Coordinated student-led technical activities, event planning, knowledge-sharing initiatives, and collaboration among club members.',
    ],
  },
  {
    role: 'Core Team Member',
    organization: 'AWS Student Builder Club',
    dates: '2025 – Present',
    type: 'activity',
    responsibilities: [
      'Contributed to technical sessions on Linux, cloud infrastructure, containers, deployment workflows, and AI engineering.',
      'Supported community activities focused on practical cloud learning, technical demonstrations, and peer engagement.',
    ],
  },
]

// ============================================================
// ACHIEVEMENTS
// ============================================================

export const achievements: Achievement[] = [
  {
    text: 'Best Paper Award at COMSIA 2026 for research on Dynamic Pricing using Reinforcement Learning — accepted for publication.',
  },
  {
    text: 'Global Rank 17 in the international Women in Data Science (WiDS) Datathon.',
  },
  {
    text: 'CGPA of 9.00 / 10 in B.E. Computer Science and Engineering (Artificial Intelligence).',
  },
]

// ============================================================
// TIMELINE
// ============================================================

export interface TimelineEntryRich {
  year: string
  milestone: string
  details: string[]
}

export const timeline: TimelineEntryRich[] = [
  {
    year: '2023',
    milestone: 'Began B.E. in Computer Science (AI) at KLE Technological University.',
    details: [
      'Explored foundational ML, deep learning architectures, and Python tooling.',
      'Built early projects around data pipelines and model experimentation.',
    ],
  },
  {
    year: '2024',
    milestone: 'First embedded ML project — Smart Helmet with activity classification on ESP32.',
    details: [
      'Deployed a compact MLP on an embedded microcontroller for real-time IMU-based activity recognition.',
      'Developed foundational skills in sensors, embedded systems, and edge inference.',
    ],
  },
  {
    year: '2025',
    milestone: 'Domain generalization research, model compression, and CIFAR-100 CNN.',
    details: [
      'Benchmarked domain-generalization methods with DomainBed framework.',
      'Studied neural network compression: pruning, quantization, and knowledge distillation.',
      'Became President of the Data Science Club; joined AWS Student Builder Club core team.',
      'Achieved Global Rank 17 in the WiDS Datathon.',
    ],
  },
  {
    year: '2026',
    milestone: 'Best Paper at COMSIA 2026, autonomous robotics, 5G infrastructure, and RAG systems.',
    details: [
      'Dynamic Pricing RL research received Best Paper Award at COMSIA 2026.',
      'Built the VLA robotics platform and began Polaris drone navigation project.',
      'Designed QoS-aware 5G slicing platform with Kubernetes and Open5GS.',
      'Built SplitBrain-RAG cross-device retrieval-augmented generation system.',
    ],
  },
]

// ============================================================
// LINKS
// ============================================================

export const links = {
  email: 'mailto:ssn7406n@gmail.com',
  github: 'https://github.com/SparshSunilNaik',
  linkedin: 'https://www.linkedin.com/in/sparsh-naik-032362267/',
  resume: 'https://drive.google.com/file/d/1dQ53elmsHMWTLve4BrA4KNFZOZWW7K4l/view?usp=drive_link',
}

// ============================================================
// INTERESTS (hero strip)
// ============================================================

export const interests = [
  'AI Systems',
  'Autonomous Robotics',
  'Edge Computing',
  'Cloud & 5G Infrastructure',
  'Research Engineering',
]

// ============================================================
// TECH STRIP
// ============================================================

export const technologies = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'Docker',
  'Kubernetes',
  'Open5GS',
  'PX4',
  'MAVSDK',
  'FastAPI',
  'Ollama',
  'Linux',
  'C',
]

// ============================================================
// CURRENTLY BUILDING (hero status)
// ============================================================

export const currentlyBuilding = [
  { label: 'Polaris (Drone Nav)', targetId: 'polaris' },
  { label: 'Sage (Coding Agent)', targetId: 'sage' },
]
