import type {
  Project,
  ResearchItem,
  ExperienceItem,
  Education,
  SkillCategory,
  Achievement,
  QuickMetric,
  TimelineEntryRich,
} from '../types'

// ============================================================
// QUICK METRICS (Credibility Rail beneath Hero)
// ============================================================
export const quickMetrics: QuickMetric[] = [
  {
    value: '9.00 / 10',
    label: 'Academic Standing',
    sublabel: 'B.E. Computer Science (AI) at KLE Tech',
  },
  {
    value: 'Best Paper',
    label: 'COMSIA 2026 Winner',
    sublabel: 'Dynamic Pricing via Multi-Agent RL',
  },
  {
    value: 'Global Rank 17',
    label: 'International Datathon',
    sublabel: 'Women in Data Science (WiDS)',
  },
  {
    value: 'AI + Systems',
    label: 'Engineering Philosophy',
    sublabel: 'Deployable architectures over toy demos',
  },
]

// ============================================================
// ACHIEVEMENT TICKER / RAIL
// ============================================================
export const achievements: Achievement[] = [
  {
    title: 'Best Paper Award',
    detail: 'COMSIA 2026 — Dynamic Pricing using Reinforcement Learning',
    tag: 'Research',
  },
  {
    title: 'Global Rank 17',
    detail: 'International Women in Data Science (WiDS) Datathon',
    tag: 'Competitive AI',
  },
  {
    title: 'Software Engineering Intern',
    detail: 'Entropy Systems — AI, Computer Vision & Engineering Systems',
    tag: 'Industry',
  },
  {
    title: 'President, Data Science Club',
    detail: 'KLE Technological University — Leading workshops & peer engineering',
    tag: 'Leadership',
  },
  {
    title: '9.00 / 10 CGPA',
    detail: 'B.E. Computer Science and Engineering (Artificial Intelligence)',
    tag: 'Academics',
  },
]

// ============================================================
// FLAGSHIP PROJECTS (Detailed Architecture & Product Launches)
// ============================================================
export const flagshipProjects: Project[] = [
  {
    id: 'cobot',
    title: 'Cobot',
    subtitle: 'AI-Assisted Software Assessment Platform',
    headline: 'Deterministic repository intelligence, syllabus mapping, and supervised viva assessment.',
    summary:
      'Full-stack AI assessment platform with Next.js and FastAPI that ingests student repositories, conducts static code analysis, and orchestrates adaptive viva evaluations grounded in code evidence.',
    tags: ['Python', 'FastAPI', 'Next.js', 'SQLAlchemy', 'LLM APIs', 'JWT / RBAC', 'Test Automation'],
    category: 'AI Systems',
    featured: true,
    year: '2026',
    deepDive: {
      problemStatement:
        'Evaluating student software engineering projects at scale suffers from subjectivity, inconsistent depth, and superficial inspections. Standard LLM evaluations hallucinate code capabilities and lack grounding in actual repository commits and AST structure.',
      architectureOverview:
        'A decoupled architecture featuring an authenticated Next.js frontend, a high-throughput FastAPI backend, static code analysis pipelines, and deterministic verification wrappers around LLM generation to produce immutable assessment snapshots.',
      architectureNodes: [
        { id: 'repo-in', label: 'Repository Ingestion', sublabel: 'Git / ZIP + Metadata', layer: 'Ingestion' },
        { id: 'ast-engine', label: 'Static Analysis & AST', sublabel: 'Claim-to-Code Mapping', layer: 'Analysis' },
        { id: 'eval-core', label: 'Evaluation Orchestrator', sublabel: 'Syllabus & Rubric Alignment', layer: 'Core Backend' },
        { id: 'viva-tts', label: 'Adaptive Viva Engine', sublabel: 'Speech-to-Text & Realtime Q&A', layer: 'Interaction' },
        { id: 'audit-db', label: 'Immutable Audit Log', sublabel: 'SQLAlchemy + Reports', layer: 'Persistence' },
      ],
      architectureFlows: [
        { from: 'repo-in', to: 'ast-engine', label: 'Extracted AST' },
        { from: 'ast-engine', to: 'eval-core', label: 'Verified Capabilities' },
        { from: 'eval-core', to: 'viva-tts', label: 'Targeted Questions' },
        { from: 'viva-tts', to: 'audit-db', label: 'Signed Assessment' },
      ],
      subsystems: [
        {
          title: 'Repository Intelligence & AST Analysis',
          description:
            'Extracts syntax trees, dependency graphs, and code claims to compare declared project features against actual structural implementations.',
          details: [
            'Static inspection to verify imported modules and API routes',
            'Claim-to-code mapping that checks README claims against function symbols',
            'Generates immutable code snapshots before initiating assessments',
          ],
        },
        {
          title: 'Deterministic LLM Verification Pipeline',
          description:
            'Constrains model outputs with strict JSON schemas and verifies every generated question against grounded code snippets.',
          details: [
            'Rejects hallucinated references not present in the ingested codebase',
            'Aligns assessment criteria strictly to configured university syllabus rubrics',
          ],
        },
        {
          title: 'Multimodal Voice Viva Workflow',
          description:
            'Facilitates live technical vivas with local transcription, browser text-to-speech, and adaptive follow-up questions.',
          details: [
            'Real-time student transcript review and audio playback validation',
            'Allows faculty overrides, score adjustments, and printable PDF audit sheets',
          ],
        },
        {
          title: 'Enterprise RBAC & Persistence',
          description:
            'Secures student and faculty workflows with JWT tokens, granular role permissions, and persistent SQLite/SQLAlchemy schemas.',
          details: [
            'Backed by 70+ automated backend test suites',
            'Full end-to-end authenticated test flows for ingestion and evaluation',
          ],
        },
      ],
      engineeringDecisions: [
        {
          title: 'Deterministic Code Evidence over Raw Prompts',
          rationale:
            'Direct LLM grading creates inconsistent marks. By feeding exact AST evidence and syllabus constraints into structured JSON schemas, evaluation variance was virtually eliminated.',
          alternative: 'Zero-shot prompt evaluation of raw repository text',
        },
        {
          title: 'Immutable Assessment Snapshots',
          rationale:
            'Once an assessment begins, code snapshots and question records are frozen to ensure reproducibility and faculty audit integrity.',
          alternative: 'Live mutable database updates during evaluation',
        },
      ],
      challenges: [
        'Handling diverse student project layouts and non-standard repository structures robustly.',
        'Eliminating latency bottlenecks during real-time speech transcription and dynamic question generation.',
        'Enforcing tight security boundaries around student uploads and static file inspection.',
      ],
      verifiedOutcomes: [
        'Implemented 70+ automated backend tests covering auth, evaluation, ingestion, and DB integrity.',
        'Validated end-to-end faculty workflows from ingestion to printable signed report generation.',
        'Delivered deterministic rubric alignment with zero hallucinated code references.',
      ],
      stackDetails: [
        { category: 'Backend', items: ['Python', 'FastAPI', 'SQLAlchemy', 'Pydantic', 'Pytest'] },
        { category: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'TailwindCSS'] },
        { category: 'AI / Speech', items: ['LLM APIs', 'Local Transcription', 'Browser Speech Synthesis'] },
        { category: 'Security', items: ['JWT Auth', 'RBAC', 'Bcrypt Hashing', 'Audit Logs'] },
      ],
    },
  },
  {
    id: 'vla-robotics',
    title: 'EgoNav (VLA Robotics)',
    subtitle: 'Lightweight Vision-Language-Action System for Autonomous Navigation',
    headline: 'Real-time perception, spatial ego-context tracking, and deterministic robot control.',
    summary:
      'Perception-to-action platform integrating monocular visual input, vision-language-action reasoning, ego-state tracking, and robotic actuation with safety boundaries on consumer hardware.',
    tags: ['Python', 'FastAPI', 'Computer Vision', 'Vision-Language Models', 'Embedded Systems', 'Robotics'],
    category: 'Autonomous Systems',
    featured: true,
    year: '2026',
    deepDive: {
      problemStatement:
        'High-end autonomous navigation typically relies on heavy compute clusters and LiDAR setups. Deploying real-time Vision-Language-Action (VLA) navigation on low-power consumer mobile robots requires asynchronous perception and deterministic safety boundaries.',
      architectureOverview:
        'A layered perception-to-action loop separating high-level semantic reasoning from low-level real-time motion actuation via stateful ego-context memory and bounded recovery routines.',
      architectureNodes: [
        { id: 'rgb-stream', label: 'RGB Camera Input', sublabel: 'Monocular Video Feed', layer: 'Perception' },
        { id: 'ego-mem', label: 'Stateful Ego-Context', sublabel: 'Spatial History & Trajectory', layer: 'Memory' },
        { id: 'vla-core', label: 'VLA Reasoning Node', sublabel: 'Target Reasoning & Subgoals', layer: 'Intelligence' },
        { id: 'safety-gate', label: 'Safety Supervisor', sublabel: 'Stale-Frame & Collision Filter', layer: 'Safety Layer' },
        { id: 'actuator', label: 'Motor Actuation', sublabel: 'Velocity & Differential Drive', layer: 'Actuation' },
      ],
      architectureFlows: [
        { from: 'rgb-stream', to: 'ego-mem', label: 'Keyframes' },
        { from: 'ego-mem', to: 'vla-core', label: 'Context Buffer' },
        { from: 'vla-core', to: 'safety-gate', label: 'Proposed Action' },
        { from: 'safety-gate', to: 'actuator', label: 'Validated Command' },
      ],
      subsystems: [
        {
          title: 'Monocular RGB Perception & Ego-Context Buffer',
          description:
            'Captures real-time camera frames, detects object anchors, and tracks spatial movement history without dedicated depth sensors.',
          details: [
            'Maintains rolling temporal context of past actions and camera observations',
            'Tracks relative displacement and orientation updates to prevent cyclic loops',
          ],
        },
        {
          title: 'Asynchronous VLA Reasoning',
          description:
            'Executes language-conditioned target finding and high-level path planning asynchronously from the motor loop.',
          details: [
            'Decouples reasoning latency from low-level safety tick rates',
            'Generates waypoint proposals based on natural language instructions',
          ],
        },
        {
          title: 'Safety Supervisor & Fault-Bounded Recovery',
          description:
            'Intercepts commands before physical execution, validating latency bounds, proximity risks, and stale frames.',
          details: [
            'Triggers deterministic yaw-scan recovery when confidence falls below safety thresholds',
            'Guarantees immediate halt on dropped network frames or missing sensor heartbeats',
          ],
        },
      ],
      engineeringDecisions: [
        {
          title: 'Asynchronous Reasoning / Synchronous Control Decoupling',
          rationale:
            'Language and vision models exhibit variable inference latencies. Isolating the motor control loop ensures the robot never drives blind while awaiting high-level decisions.',
          alternative: 'Synchronous blocking model inference inside the motor loop',
        },
        {
          title: 'Deterministic State Machine for Recovery',
          rationale:
            'When perception confidence degrades, deterministic yaw scanning recovers environmental landmarks faster and more reliably than generative model retries.',
          alternative: 'Allowing the LLM/VLM to self-correct during collision warnings',
        },
      ],
      challenges: [
        'Mitigating motion blur during rapid rotational turns with monocular cameras.',
        'Synchronizing asynchronous inference results with fast-moving robot telemetry.',
        'Operating within strict thermal and memory budgets on embedded host machines.',
      ],
      verifiedOutcomes: [
        'Delivered complete perception-to-action workflow with continuous obstacle avoidance.',
        'Validated bounded recovery behaviour and stale-frame auto-abort mechanisms.',
        'Formulated research manuscript on lightweight hybrid VLA architectures.',
      ],
      stackDetails: [
        { category: 'AI & Vision', items: ['Vision-Language Models', 'OpenCV', 'PyTorch', 'Object Detection'] },
        { category: 'Systems & Control', items: ['FastAPI', 'Asynchronous I/O', 'REST APIs', 'Embedded Linux'] },
        { category: 'Hardware / Sim', items: ['Differential Drive Robot', 'RGB Monocular Camera', 'IMU Telemetry'] },
      ],
    },
  },
  {
    id: 'gpu-autoscaling',
    title: 'GPU Workload Scheduling & Autoscaling Platform',
    subtitle: 'Kubernetes-Based ML Training & Inference Infrastructure',
    headline: 'High-efficiency GPU resource management, metrics-driven autoscaling, and container orchestration.',
    summary:
      'Kubernetes-based scheduling platform for containerized machine learning training and inference workloads, leveraging NVIDIA Container Runtime, custom resource allocation, and metrics-driven scaling.',
    tags: ['Kubernetes', 'Docker', 'Linux', 'NVIDIA Container Runtime', 'Metrics-Based Autoscaling', 'ML Infrastructure'],
    category: 'Systems',
    featured: true,
    year: '2026',
    deepDive: {
      problemStatement:
        'Machine learning workloads require high-cost GPU resources. Without intelligent scheduling and metrics-driven elasticity, clusters suffer from idle allocation waste during low traffic and severe queuing latency during bursts.',
      architectureOverview:
        'A multi-node Kubernetes cluster configured with NVIDIA container runtime, dynamic GPU resource advertisement, Prometheus metrics collection, and horizontal pod autoscalers reacting to inference queue depth and GPU memory pressure.',
      architectureNodes: [
        { id: 'k8s-master', label: 'K8s Control Plane', sublabel: 'Custom Scheduler Rules', layer: 'Orchestration' },
        { id: 'prom-agent', label: 'Telemetry Daemon', sublabel: 'DCGM & Prometheus Exporter', layer: 'Monitoring' },
        { id: 'gpu-node', label: 'NVIDIA GPU Worker', sublabel: 'CUDA Runtimes & Drivers', layer: 'Compute Nodes' },
        { id: 'hpa-controller', label: 'Autoscale Controller', sublabel: 'Queue-Depth & VRAM Rules', layer: 'Scaling Engine' },
        { id: 'inference-pod', label: 'ML Inference Pods', sublabel: 'FastAPI / PyTorch Replicas', layer: 'Workloads' },
      ],
      architectureFlows: [
        { from: 'prom-agent', to: 'hpa-controller', label: 'Real-time Metrics' },
        { from: 'hpa-controller', to: 'k8s-master', label: 'Scale Up / Down Trigger' },
        { from: 'k8s-master', to: 'gpu-node', label: 'Schedule Pods' },
        { from: 'gpu-node', to: 'inference-pod', label: 'Allocate VRAM & Cores' },
      ],
      subsystems: [
        {
          title: 'NVIDIA Runtime Integration & GPU Advertisement',
          description:
            'Configured Linux worker nodes with NVIDIA driver toolkits and container runtime to expose GPU slices directly to Kubernetes scheduler.',
          details: [
            'Configured device plugins for accurate GPU resource quotas and passthrough',
            'Implemented workload isolation to prevent memory over-subscription faults',
          ],
        },
        {
          title: 'Metrics-Driven Dynamic Autoscaling',
          description:
            'Integrated Prometheus and DCGM exporters to drive autoscaling decisions based on actual GPU compute utilization and API request concurrency.',
          details: [
            'Scaled pod replicas up during peak inference bursts and down to baseline during quiet hours',
            'Configured graceful pod termination to complete in-flight batches without dropping responses',
          ],
        },
        {
          title: 'Infrastructure Health & Diagnostic Workflows',
          description:
            'Built repeatable automation scripts and runbooks for provisioning worker nodes, validating driver compatibility, and troubleshooting CUDA errors.',
          details: [
            'Automated node health checks and driver verification procedures',
            'Implemented unified logging for GPU errors and scheduler decisions',
          ],
        },
      ],
      engineeringDecisions: [
        {
          title: 'Custom Metric Scaling over CPU/Memory Thresholds',
          rationale:
            'Standard CPU-based autoscaling fails for GPU workloads because GPUs can be 100% saturated while host CPU usage remains low. Scaling on GPU engine activity and request backlog provided immediate responsiveness.',
          alternative: 'Default Kubernetes Horizontal Pod Autoscaler based on CPU usage',
        },
      ],
      challenges: [
        'Handling slow cold-start times of large deep learning container images during scale-up events.',
        'Maintaining stable NVIDIA kernel driver compatibility across Linux node updates.',
      ],
      verifiedOutcomes: [
        'Established automated cluster provisioning and GPU container scheduling workflows.',
        'Validated repeatable deployment and troubleshooting procedures for multi-tenant ML workloads.',
        'Eliminated manual intervention for scaling inference services under variable loads.',
      ],
      stackDetails: [
        { category: 'Orchestration', items: ['Kubernetes', 'Docker', 'K8s Device Plugins', 'HPA'] },
        { category: 'Hardware & Compute', items: ['NVIDIA CUDA', 'NVIDIA Container Toolkit', 'Linux (Ubuntu/RHEL)'] },
        { category: 'Observability', items: ['Prometheus', 'NVIDIA DCGM', 'Grafana', 'cAdvisor'] },
      ],
    },
  },
  {
    id: '5g-network-slicing',
    title: '5G Standalone Slicing & Edge Orchestration Platform',
    subtitle: 'QoS-Aware Multi-Access Edge Computing (MEC) Infrastructure',
    headline: 'Adaptive 5G network slicing for eMBB, URLLC, and mMTC traffic classes on Kubernetes.',
    summary:
      'QoS-aware 5G Standalone slicing platform using Open5GS, UERANSIM, and Kubernetes-based MEC infrastructure, delivering predictive orchestration that reduced tail latency by over 40% and packet loss by 70%.',
    tags: ['Linux', 'Open5GS', 'UERANSIM', 'Kubernetes', 'Docker', 'Python', 'Prometheus'],
    category: 'Systems',
    featured: true,
    year: '2026',
    deepDive: {
      problemStatement:
        'Next-generation 5G networks must simultaneously support ultra-reliable low-latency (URLLC), extreme bandwidth (eMBB), and massive IoT (mMTC) traffic on shared physical infrastructure without cross-service quality degradation.',
      architectureOverview:
        'A Kubernetes-based multi-node MEC environment hosting containerized 5G Core network functions, simulated RAN/UE traffic generators, and an adaptive traffic-class scheduler enforcing strict QoS guarantees.',
      architectureNodes: [
        { id: 'ueransim', label: 'UERANSIM Traffic Generator', sublabel: 'Simulated eMBB / URLLC / mMTC', layer: 'Radio Simulation' },
        { id: 'open5gs-core', label: 'Open5GS 5G Core', sublabel: 'AMF, SMF, UPF Network Slices', layer: 'Core Network' },
        { id: 'qos-scheduler', label: 'Predictive QoS Controller', sublabel: 'Dynamic Bandwidth & Priority', layer: 'Orchestration' },
        { id: 'mec-edge', label: 'Multi-Node MEC Platform', sublabel: 'Edge Compute & Low-Latency Apps', layer: 'Edge Infrastructure' },
        { id: 'prom-telemetry', label: 'Network Telemetry', sublabel: 'Latency & Packet-Loss Monitoring', layer: 'Observability' },
      ],
      architectureFlows: [
        { from: 'ueransim', to: 'open5gs-core', label: 'GTP-U / N2/N3 Tunnels' },
        { from: 'open5gs-core', to: 'qos-scheduler', label: 'Session State & QoS Flow' },
        { from: 'qos-scheduler', to: 'mec-edge', label: 'Dynamic Slicing Allocation' },
        { from: 'mec-edge', to: 'prom-telemetry', label: 'Per-Slice Metrics' },
      ],
      subsystems: [
        {
          title: 'Containerized 5G Core (Open5GS) & Slicing Architecture',
          description:
            'Deployed modular Open5GS network functions (AMF, SMF, UPF, NRF, UDR) in dedicated Kubernetes pods configured with isolated virtual interfaces.',
          details: [
            'Configured dedicated UPF instances for distinct SST/SD network slice identifiers',
            'Implemented custom routing rules to direct critical traffic to edge compute nodes',
          ],
        },
        {
          title: 'Predictive Edge Orchestration & QoS Control',
          description:
            'Monitored traffic class demands and dynamically adjusted queue priorities and container bandwidth allocations.',
          details: [
            'Prioritized URLLC control frames to protect mission-critical latency guarantees',
            'Reduced tail latency by >40% and packet loss by 70% under congestion conditions',
          ],
        },
      ],
      engineeringDecisions: [
        {
          title: 'Dedicated UPFs per Slice over Monolithic Routing',
          rationale:
            'Isolating the User Plane Function (UPF) per slice prevented heavy eMBB video traffic from introducing jitter or queue delay into time-sensitive URLLC telemetry.',
          alternative: 'Single shared UPF with software priority queues',
        },
      ],
      challenges: [
        'Configuring Linux kernel networking and TUN interfaces across container namespaces without throughput bottlenecks.',
        'Accurately modeling bursty multi-device traffic in simulated testbeds.',
      ],
      verifiedOutcomes: [
        'Demonstrated >40% reduction in tail latency under high cross-traffic loads.',
        'Reduced packet-loss events by 70% using predictive edge orchestration.',
        'Established automated multi-node testbed setup scripts for repeatable research validation.',
      ],
      stackDetails: [
        { category: 'Telecom & Core', items: ['Open5GS', 'UERANSIM', '5G SA Architecture', 'GTP-U Protocol'] },
        { category: 'Infrastructure', items: ['Kubernetes', 'Docker', 'Linux Kernel Networking', 'IP Tables'] },
        { category: 'Monitoring', items: ['Prometheus', 'Wireshark', 'Python Scripting', 'Grafana'] },
      ],
    },
  },
]

// ============================================================
// ADDITIONAL PROJECTS
// ============================================================
export const additionalProjects: Project[] = [
  {
    id: 'polaris',
    title: 'Polaris: RGB-Only Autonomous Drone Navigation',
    subtitle: 'GPS-Denied UAV Flight via Monocular Perception',
    summary:
      'Autonomous drone navigation system for GPS-denied environments using RGB vision, PX4 SITL, Gazebo Harmonic, MAVSDK, and deterministic yaw-scan recovery.',
    tags: ['Python', 'PX4', 'MAVSDK', 'Gazebo Harmonic', 'RGB Vision', 'Monocular Depth'],
    category: 'Autonomous Systems',
    status: 'In Development',
    year: '2026',
  },
  {
    id: 'sentinel',
    title: 'Sentinel: Governance Control Plane for AI Agents',
    subtitle: 'Financial AI Policy Enforcement & Audit Platform',
    summary:
      'Governance control plane intercepting autonomous financial AI agent actions before execution, evaluating permissions, dynamic budgets, multi-factor risk scores, and kill switches.',
    tags: ['FastAPI', 'Next.js', 'React', 'TypeScript', 'SQLAlchemy', 'JWT / RBAC', 'Pydantic'],
    category: 'AI Systems',
    year: '2026',
  },
  {
    id: 'sage',
    title: 'Sage: Local Coding Agent in C',
    subtitle: 'Lightweight POSIX-Native Terminal Coding Assistant',
    summary:
      'Designing a lightweight local coding assistant written in C with POSIX process management, context tracking, tool invocation, and safe execution boundaries.',
    tags: ['C', 'Systems Programming', 'POSIX', 'Process Management', 'CLI Architecture'],
    category: 'Systems',
    status: 'In Development',
    year: '2026',
  },
  {
    id: 'splitbrain-rag',
    title: 'SplitBrain-RAG: Cross-Device Retrieval System',
    subtitle: 'Distributed Local Inference Pipeline',
    summary:
      'Cross-device RAG system hosting backend document services on Windows and private local language-model inference on a Mac using Ollama and Qwen.',
    tags: ['Python', 'FastAPI', 'Streamlit', 'Ollama', 'Qwen', 'REST APIs'],
    category: 'Machine Learning',
    year: '2026',
  },
  {
    id: 'dynamic-pricing-rl',
    title: 'Dynamic Pricing using Reinforcement Learning',
    subtitle: 'Multi-Agent Market Coordination with MASAC',
    summary:
      'Reinforcement learning study comparing PPO, SAC, DDPG, and multi-agent MASAC formulations for adaptive revenue optimization under market volatility. Won Best Paper Award at COMSIA 2026.',
    tags: ['Python', 'Reinforcement Learning', 'PPO', 'SAC', 'Multi-Agent Learning', 'Data Analysis'],
    category: 'Reinforcement Learning',
    year: '2025–2026',
  },
  {
    id: 'domain-generalization',
    title: 'Domain Generalization Benchmarking with DomainBed',
    subtitle: 'Distribution Shift & Cross-Domain Robustness',
    summary:
      'Systematic benchmarking of domain generalization algorithms under covariate shift using DomainBed, evaluating generalization gaps across unseen visual domains.',
    tags: ['Python', 'PyTorch', 'DomainBed', 'Deep Learning', 'Experiment Tracking'],
    githubUrl: 'https://github.com/SparshSunilNaik/domain-bed.git',
    category: 'Deep Learning',
    year: '2025',
  },
  {
    id: 'model-compression',
    title: 'Deep Learning Model Compression Study',
    subtitle: 'Pruning, Quantization, and Knowledge Distillation',
    summary:
      'Comparative study evaluating pruning, post-training quantization (PTQ), quantization-aware training (QAT), and knowledge distillation on the SVHN benchmark.',
    tags: ['TensorFlow', 'Python', 'SVHN', 'Pruning', 'Quantization', 'Knowledge Distillation'],
    category: 'Deep Learning',
    year: '2025',
  },
  {
    id: 'cifar100-cnn',
    title: 'Custom CNN with Squeeze-and-Excitation Attention',
    subtitle: 'Depthwise-Separable Residual Image Classification',
    summary:
      'Custom convolutional network for CIFAR-100 combining depthwise-separable residual blocks and channel-wise feature recalibration for parameter efficiency.',
    tags: ['Python', 'TensorFlow', 'CNNs', 'Attention Mechanisms', 'Computer Vision'],
    category: 'Computer Vision',
    year: '2025',
  },
  {
    id: 'smart-helmet',
    title: 'Smart Helmet with Embedded Activity Classification',
    subtitle: 'Edge ML on Low-Power Microcontroller',
    summary:
      'IoT smart helmet prototype using ESP32 and IMU motion telemetry, executing an on-device 16-8-4 neural network for real-time motion and state classification.',
    tags: ['ESP32', 'IMU Sensors', 'Embedded Systems', 'Neural Networks', 'IoT'],
    category: 'IoT',
    year: '2024–2025',
  },
]

// ============================================================
// RESEARCH & PUBLICATIONS
// ============================================================
export const researchItems: ResearchItem[] = [
  {
    id: 'dynamic-pricing-paper',
    title: 'Dynamic Pricing using Reinforcement Learning',
    subtitle: 'Single-Agent and Multi-Agent Approaches under Market Volatility',
    area: 'Reinforcement Learning & Algorithmic Game Theory',
    year: '2026',
    status: 'Award Winner',
    award: 'Best Paper Award — COMSIA 2026',
    venue: 'International Conference on Computing, Communication and Signal Processing (COMSIA 2026)',
    abstract:
      'Investigated reinforcement learning algorithms (PPO, SAC, DDPG, and MASAC) for adaptive dynamic pricing in competitive market environments. Formulated single-agent and multi-agent coordination frameworks to balance revenue maximization, price volatility, and demand elasticity.',
    methodology: [
      'Engineered realistic multi-agent simulated market environments with fluctuating supply-demand curves',
      'Implemented Multi-Agent Soft Actor-Critic (MASAC) to coordinate pricing policies across decentralized competitive agents',
      'Evaluated convergence stability, pricing variance, and revenue response against baseline heuristic pricing algorithms',
    ],
    keyContributions: [
      'Demonstrated superior convergence and revenue stability using continuous-action actor-critic architectures',
      'Received the Best Paper Award at COMSIA 2026 with formal conference proceedings publication',
    ],
  },
  {
    id: 'egonav-manuscript',
    title: 'A Lightweight Hybrid Vision-Language-Action System for Real-Time Indoor Robot Navigation with Stateful Ego-Context',
    subtitle: 'Monocular RGB Navigation with Asynchronous Spatial Reasoning',
    area: 'Autonomous Robotics & Vision-Language Models',
    year: '2026',
    status: 'Manuscript in Preparation',
    abstract:
      'Presents a lightweight vision-language-action navigation architecture tailored for resource-constrained robotic platforms. Combines monocular RGB perception, rolling ego-context trajectory memory, and asynchronous VLM inference with a deterministic safety and yaw-scan recovery layer.',
    methodology: [
      'Decoupled high-level semantic subgoal generation from high-frequency deterministic motor control loops',
      'Formulated a stateful temporal context buffer tracking visual anchors and recent action displacements',
      'Engineered deterministic safety bounds with stale-frame detection and active-perception yaw recovery',
    ],
    keyContributions: [
      'Enables goal-directed indoor navigation without requiring expensive active depth sensors or heavy GPU clusters',
      'Maintains navigation safety and recovery integrity under dynamic perception degradation',
    ],
  },
]

// ============================================================
// EXPERIENCE & LEADERSHIP
// ============================================================
export const experiences: ExperienceItem[] = [
  {
    role: 'Software Engineering Intern',
    organization: 'Entropy Systems',
    dates: '2025',
    type: 'industry',
    summary:
      'Engineered computer vision pipelines, software infrastructure, and applied AI systems within an active engineering environment.',
    responsibilities: [
      'Built and evaluated computer vision modules and software services for AI-driven pipelines.',
      'Participated in system integration, automated test validation, and technical documentation.',
      'Collaborated on engineering implementations bridging algorithms and production software.',
    ],
    technologies: ['Computer Vision', 'Python', 'AI Systems', 'Software Engineering', 'Test Automation'],
  },
  {
    role: 'President',
    organization: 'Data Science Club — KLE Technological University',
    dates: '2025 – Present',
    type: 'leadership',
    summary:
      'Elected to lead student technical initiatives, organize campus datathons, and direct hands-on peer engineering programs.',
    responsibilities: [
      'Directed technical workshops, datathons, and peer-learning bootcamps in AI, ML, Python, and system design.',
      'Coordinated technical curriculum, speaker sessions, and project mentorship for junior engineering cohorts.',
      'Fostered collaborative engineering teams participating in national and global technical competitions.',
    ],
    technologies: ['Leadership', 'Applied AI', 'Technical Workshops', 'Peer Mentorship'],
  },
  {
    role: 'Core Team Member',
    organization: 'AWS Student Builder Club — KLE Technological University',
    dates: '2025 – Present',
    type: 'activity',
    summary:
      'Contributed to cloud infrastructure workshops, containerization bootcamps, and developer community building.',
    responsibilities: [
      'Delivered hands-on technical sessions covering Linux fundamentals, Docker containerization, and cloud deployment.',
      'Assisted students with cloud architectures, infrastructure configuration, and developer tooling.',
    ],
    technologies: ['Cloud Computing', 'Docker', 'Linux', 'Developer Workflows'],
  },
]

// ============================================================
// TECHNICAL STACK (Structured Categories)
// ============================================================
export const techStackCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    headline: 'Core systems, scripting & typed development',
    skills: ['Python', 'C++', 'C', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'Bash'],
  },
  {
    category: 'AI & Machine Learning',
    headline: 'Perception, agentic reasoning & deep learning',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Vision-Language Models',
      'Computer Vision (OpenCV)',
      'Reinforcement Learning (PPO / SAC)',
      'Retrieval-Augmented Generation (RAG)',
      'Model Compression (Pruning / Quantization)',
      'DomainBed Generalization',
    ],
  },
  {
    category: 'Systems & Infrastructure',
    headline: 'Container orchestration, Linux & GPU compute',
    skills: [
      'Linux (Ubuntu / WSL2)',
      'Kubernetes (K8s)',
      'Docker',
      'NVIDIA Container Runtime / CUDA',
      'Prometheus & DCGM',
      'Edge Computing (MEC)',
      'CI/CD & GitHub Actions',
      'CMake',
    ],
  },
  {
    category: 'Backend & Networking',
    headline: 'High-throughput APIs & telecommunications',
    skills: [
      'FastAPI',
      'Next.js / React',
      'REST APIs',
      'SQLAlchemy / Pydantic',
      'SQLite / PostgreSQL',
      'JWT Authentication & RBAC',
      'Open5GS / UERANSIM (5G SA)',
      'PX4 SITL & MAVSDK Robotics',
    ],
  },
  {
    category: 'Engineering Methodologies',
    headline: 'Software reliability & verification',
    skills: [
      'Data Structures & Algorithms',
      'System Architecture & Design',
      'Test Automation & Pytest',
      'Root Cause & Log Analysis',
      'Git / GitHub Workflows',
    ],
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
    degree: 'Pre-University Education (Science Stream)',
    dates: '2021 – 2023',
    grade: 'PCM: 92%',
  },
]

// ============================================================
// TIMELINE
// ============================================================
export const timeline: TimelineEntryRich[] = [
  {
    year: '2023',
    milestone: 'Enrolled in B.E. Computer Science (AI) at KLE Technological University',
    details: [
      'Established core foundation in algorithms, systems programming, and machine learning.',
      'Explored deep learning architectures and data-driven pipelines.',
    ],
  },
  {
    year: '2024',
    milestone: 'First Embedded ML Prototype — Smart Helmet with ESP32',
    details: [
      'Trained and deployed a compact neural network on an ESP32 microcontroller for IMU-based motion classification.',
      'Gained deep appreciation for edge hardware constraints, memory footprints, and sensor telemetry.',
    ],
  },
  {
    year: '2025',
    milestone: 'Domain Generalization, Model Compression, Internship, and Leadership',
    details: [
      'Conducted comparative studies in neural network compression (pruning, quantization) and domain generalization benchmarking with DomainBed.',
      'Completed Software Engineering Internship at Entropy Systems working on computer vision and AI systems.',
      'Elected President of the Data Science Club; joined AWS Student Builder Club core team.',
      'Achieved Global Rank 17 in the international WiDS Datathon.',
    ],
  },
  {
    year: '2026',
    milestone: 'Best Paper Award, Autonomous Robotics, 5G Slicing, and Cobot Platform',
    details: [
      'Dynamic Pricing Reinforcement Learning paper received the Best Paper Award at COMSIA 2026.',
      'Architected Cobot — a full-stack AI-assisted software assessment platform with 70+ backend tests.',
      'Engineered EgoNav Vision-Language-Action robotics navigation pipeline with stateful ego-context.',
      'Designed QoS-aware 5G Standalone network slicing platform on Kubernetes MEC, reducing tail latency by over 40%.',
    ],
  },
]

// ============================================================
// SOCIAL LINKS & CONTACT
// ============================================================
export const links = {
  email: 'mailto:ssn7406n@gmail.com',
  github: 'https://github.com/SparshSunilNaik',
  linkedin: 'https://www.linkedin.com/in/sparsh-naik-032362267/',
  resume: 'https://drive.google.com/file/d/15UN1z4oPUHHgRHgBR304ekByyrhwGFF0/view?usp=sharing',
}
