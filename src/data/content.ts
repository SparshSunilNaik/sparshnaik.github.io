// All site copy lives here. Edit this file to update the portfolio.

export type FlowNode = { label: string; note: string }

export type Flagship = {
  id: string
  title: string
  kind: string
  short: string
  year: string
  line: string
  metric: { value: string; label: string }
  problem: string
  flow: FlowNode[]
  parts: { title: string; body: string }[]
  decisions: { chose: string; over: string; why: string }[]
  outcomes: string[]
  stack: string[]
  link?: { label: string; href: string }
}

export type SideProject = {
  title: string
  line: string
  area: string
  year: string
  stack: string[]
  status?: string
  href?: string
}

const gh = (repo: string) => `https://github.com/SparshSunilNaik/${repo}`

export const profile = {
  name: 'Sparsh Naik',
  role: 'AI & systems engineer',
  greeting: 'Hi, I’m Sparsh.',
  now: 'Interning at Elma Labs',
  statement:
    'AI and systems engineer. I build software that has to work outside the notebook: robots and drones that steer themselves, firmware for smart glasses, and the agents and infrastructure behind them.',
  school: 'B.E. Computer Science (AI), KLE Technological University',
}

export const facts = [
  { strong: 'Best paper', rest: 'COMSIA 2026' },
  { strong: '9.00', rest: 'CGPA at KLE Tech' },
  { strong: 'Rank 17', rest: 'WiDS Datathon, global' },
]

export const links = {
  email: 'ssn7406n@gmail.com',
  github: 'https://github.com/SparshSunilNaik',
  linkedin: 'https://www.linkedin.com/in/sparsh-naik-032362267/',
  resume: 'https://drive.google.com/file/d/15UN1z4oPUHHgRHgBR304ekByyrhwGFF0/view?usp=sharing',
}

export const flagships: Flagship[] = [
  {
    id: 'cobot',
    title: 'Cobot',
    kind: 'AI assessment platform',
    short: 'Grades code, then runs the viva',
    year: '2026',
    line: 'Grades student software by reading the code itself, then runs a spoken viva grounded in what it found.',
    metric: { value: '70+', label: 'automated backend tests' },
    problem:
      'Marking student projects at scale is subjective, and asking an LLM to grade a repository gets you confident answers about code that does not exist.',
    flow: [
      { label: 'Ingest', note: 'Git or ZIP plus metadata' },
      { label: 'Analyse', note: 'Syntax trees, claim-to-code map' },
      { label: 'Evaluate', note: 'Syllabus and rubric alignment' },
      { label: 'Viva', note: 'Speech in, adaptive questions out' },
      { label: 'Record', note: 'Signed, immutable report' },
    ],
    parts: [
      {
        title: 'Repository intelligence',
        body: 'Parses syntax trees and dependency graphs, then checks every claim in the README against real functions and routes.',
      },
      {
        title: 'Grounded LLM pipeline',
        body: 'Model output is held to strict JSON schemas, and any question that cites code not in the snapshot is thrown out.',
      },
      {
        title: 'Voice viva',
        body: 'Local transcription, browser speech and follow-up questions, with faculty overrides and printable PDF audit sheets.',
      },
      {
        title: 'Access and audit',
        body: 'JWT auth, role-based permissions and SQLAlchemy persistence; snapshots freeze once an assessment starts.',
      },
    ],
    decisions: [
      {
        chose: 'Code evidence fed into structured schemas',
        over: 'Zero-shot grading of raw repository text',
        why: 'Raw prompting gave different marks for the same repo. Grounding every question in AST evidence made results repeatable.',
      },
      {
        chose: 'Frozen assessment snapshots',
        over: 'Live, mutable records during evaluation',
        why: 'Faculty need to audit exactly what the student was asked, against exactly the code that existed at the time.',
      },
    ],
    outcomes: [
      '70+ automated backend tests across auth, ingestion, evaluation and data integrity',
      'End-to-end faculty flow from upload to a signed, printable report',
      'No hallucinated code references in rubric-aligned questions',
    ],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Pydantic', 'Next.js', 'TypeScript', 'LLM APIs', 'JWT / RBAC'],
  },
  {
    id: 'egonav',
    title: 'EgoNav',
    kind: 'Vision-language-action robot',
    short: 'Navigates from a single camera',
    year: '2026',
    line: 'Indoor robot navigation from one RGB camera on consumer hardware, with a safety layer that never lets it drive blind.',
    metric: { value: '1', label: 'RGB camera. No LiDAR, no depth sensor' },
    problem:
      'Autonomous navigation usually leans on LiDAR and heavy compute. Running language-guided navigation on a cheap robot means reasoning slowly while still steering safely in real time.',
    flow: [
      { label: 'See', note: 'Monocular RGB stream' },
      { label: 'Remember', note: 'Ego-context trajectory buffer' },
      { label: 'Reason', note: 'VLA subgoals, run async' },
      { label: 'Check', note: 'Stale-frame and collision gate' },
      { label: 'Drive', note: 'Differential-drive velocity' },
    ],
    parts: [
      {
        title: 'Ego-context memory',
        body: 'A rolling buffer of recent frames, anchors and displacements stands in for a depth sensor and stops the robot circling.',
      },
      {
        title: 'Asynchronous reasoning',
        body: 'Language-conditioned target finding runs apart from the motor loop, so model latency never stalls control.',
      },
      {
        title: 'Safety supervisor',
        body: 'Every command is checked for latency, proximity and frame age; low confidence triggers a deterministic yaw-scan recovery.',
      },
    ],
    decisions: [
      {
        chose: 'Async reasoning, synchronous control',
        over: 'Blocking model inference inside the motor loop',
        why: 'Vision-language models have unpredictable latency. Splitting the loops keeps the robot responsive while it thinks.',
      },
      {
        chose: 'A state machine for recovery',
        over: 'Letting the model self-correct near obstacles',
        why: 'A fixed yaw scan finds landmarks again faster and more reliably than generative retries.',
      },
    ],
    outcomes: [
      'Full perception-to-action loop with continuous obstacle avoidance',
      'Verified bounded recovery and automatic halt on stale frames',
      'Manuscript in preparation on lightweight hybrid VLA navigation',
    ],
    stack: ['Python', 'PyTorch', 'OpenCV', 'Vision-language models', 'FastAPI', 'Embedded Linux'],
    link: { label: 'EgoNav on GitHub', href: gh('EgoNav') },
  },
  {
    id: 'gpu',
    title: 'GPU autoscaler',
    kind: 'Kubernetes ML infrastructure',
    short: 'Scales on what the GPUs are doing',
    year: '2026',
    line: 'Schedules training and inference on shared GPUs and scales on what the GPUs are doing, not the CPU.',
    metric: { value: '0', label: 'manual steps to scale under load' },
    problem:
      'GPUs are expensive. Without scheduling that understands them, clusters sit idle at night and queue up during bursts.',
    flow: [
      { label: 'Measure', note: 'DCGM and Prometheus' },
      { label: 'Decide', note: 'Queue depth and VRAM rules' },
      { label: 'Schedule', note: 'Kubernetes control plane' },
      { label: 'Allocate', note: 'NVIDIA runtime on workers' },
      { label: 'Serve', note: 'FastAPI and PyTorch pods' },
    ],
    parts: [
      {
        title: 'GPU-aware nodes',
        body: 'NVIDIA drivers, container toolkit and device plugins expose GPUs to the scheduler with quotas and isolation.',
      },
      {
        title: 'Metric-driven scaling',
        body: 'Replicas scale on GPU activity and request backlog, and drain in-flight batches before shutting down.',
      },
      {
        title: 'Runbooks and health checks',
        body: 'Scripts provision workers, verify driver compatibility and log CUDA faults alongside scheduler decisions.',
      },
    ],
    decisions: [
      {
        chose: 'Scaling on GPU metrics',
        over: 'The default CPU-based autoscaler',
        why: 'A GPU can be fully saturated while the host CPU idles, so CPU thresholds never fire when they should.',
      },
    ],
    outcomes: [
      'Automated cluster provisioning and GPU container scheduling',
      'Repeatable deploy and troubleshooting procedures for shared ML workloads',
      'Inference services scale under variable load with no manual intervention',
    ],
    stack: ['Kubernetes', 'Docker', 'NVIDIA CUDA', 'Container Toolkit', 'Prometheus', 'DCGM', 'Grafana'],
    link: { label: 'Documentation on GitHub', href: gh('GPU-Slicing-Platform-Documentation') },
  },
  {
    id: '5g',
    title: '5G network slicing',
    kind: 'Edge orchestration',
    short: 'Keeps network slices out of each other’s way',
    year: '2026',
    line: 'One physical network carrying video, critical control and IoT traffic without them hurting each other.',
    metric: { value: '−40%', label: 'tail latency under heavy cross-traffic' },
    problem:
      '5G has to serve low-latency control, high-bandwidth video and masses of IoT devices on the same hardware, without one class degrading the others.',
    flow: [
      { label: 'Generate', note: 'UERANSIM eMBB, URLLC, mMTC' },
      { label: 'Core', note: 'Open5GS AMF, SMF, UPF' },
      { label: 'Prioritise', note: 'Predictive QoS controller' },
      { label: 'Edge', note: 'Multi-node MEC on Kubernetes' },
      { label: 'Observe', note: 'Per-slice latency and loss' },
    ],
    parts: [
      {
        title: 'Containerised 5G core',
        body: 'Open5GS functions run in their own pods, with a dedicated user-plane function per slice and routes to edge nodes.',
      },
      {
        title: 'Predictive QoS',
        body: 'Watches demand per traffic class and shifts queue priority and bandwidth so critical control frames always get through.',
      },
    ],
    decisions: [
      {
        chose: 'A dedicated UPF per slice',
        over: 'One shared UPF with priority queues',
        why: 'Isolating the user plane stopped heavy video traffic adding jitter to time-sensitive control traffic.',
      },
    ],
    outcomes: [
      'Tail latency down by more than 40% under heavy cross-traffic',
      'Packet loss down by 70% with predictive orchestration',
      'Scripted multi-node testbed for repeatable experiments',
    ],
    stack: ['Open5GS', 'UERANSIM', 'Kubernetes', 'Docker', 'Linux networking', 'Python', 'Prometheus'],
  },
]

export const sideProjects: SideProject[] = [
  {
    title: 'Polaris',
    line: 'Drone navigation without GPS, from RGB vision alone, in PX4 SITL and Gazebo Harmonic.',
    area: 'Robotics',
    year: '2026',
    stack: ['PX4', 'MAVSDK', 'Gazebo', 'Python'],
    status: 'In progress',
    href: gh('Polaris'),
  },
  {
    title: 'Polaris Ground',
    line: 'A desktop ground control station that shows vehicle health, mission progress and safety state in plain operator language.',
    area: 'Robotics',
    year: '2026',
    stack: ['Tauri', 'Rust', 'React', 'TypeScript'],
    href: gh('Polaris-ground'),
  },
  {
    title: 'LedgerCore',
    line: 'Loan servicing on an immutable double-entry ledger. 5,000 replayed repayments, zero unbalanced journals.',
    area: 'Systems',
    year: '2026',
    stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Next.js'],
    href: gh('loan-account-and-ledger-service'),
  },
  {
    title: 'Code Atlas',
    line: 'Paste a GitHub URL, get a map of files, symbols and call flows, and an assistant that cites exact lines and refuses to guess.',
    area: 'AI products',
    year: '2026',
    stack: ['Python', 'Tree-sitter', 'FastAPI', 'Next.js'],
    href: gh('Ingestion-Pipeline'),
  },
  {
    title: 'Local Interviewer',
    line: 'A voice mock interviewer that runs entirely on local models, so your résumé and answers never leave the machine.',
    area: 'AI products',
    year: '2026',
    stack: ['FastAPI', 'Ollama', 'Whisper', 'React'],
    href: gh('Local-Interviewer'),
  },
  {
    title: 'Web VLA agent',
    line: 'Turns plain-English instructions into grounded, verified browser actions across several self-hosted web apps.',
    area: 'AI products',
    year: '2026',
    stack: ['Python', 'Playwright', 'Ollama', 'Qwen3'],
    href: gh('Multi-Domain-Vision-Language-Action-Agent-Framework'),
  },
  {
    title: 'Vaani',
    line: 'Fill complicated Indian forms by talking in Kannada, Hindi or English — mixed language welcome.',
    area: 'AI products',
    year: '2026',
    stack: ['TypeScript', 'Speech AI', 'Cloudflare'],
    href: 'https://vaani-2gz.pages.dev/',
  },
  {
    title: 'Sentinel',
    line: 'A control plane that checks a financial AI agent’s permissions, budget and risk before it is allowed to act.',
    area: 'AI products',
    year: '2026',
    stack: ['FastAPI', 'Next.js', 'SQLAlchemy'],
    href: gh('Sentinel'),
  },
  {
    title: 'Pulseboard support agents',
    line: 'A LangGraph network of support agents that runs entirely on local Hugging Face models.',
    area: 'AI products',
    year: '2026',
    stack: ['LangGraph', 'Transformers', 'Python'],
    href: gh('Pulseboard-Support-Agent-Network'),
  },
  {
    title: 'Prashnopatra',
    line: 'Drafts exam papers from a question bank, checks Bloom’s taxonomy, and waits for faculty sign-off.',
    area: 'AI products',
    year: '2026',
    stack: ['Next.js', 'Python', 'LLM agents'],
    href: gh('Prashnopatra'),
  },
  {
    title: 'SAGE',
    line: 'A control plane for autonomous coding agents: crash-safe journal, policy on every tool call, verification before merge.',
    area: 'Systems',
    year: '2026',
    stack: ['TypeScript', 'Bun', 'SQLite'],
    status: 'In progress',
    href: gh('sage'),
  },
  {
    title: 'SplitBrain RAG',
    line: 'Documents served from Windows, private model inference on a Mac — retrieval split across two machines.',
    area: 'Machine learning',
    year: '2026',
    stack: ['FastAPI', 'Ollama', 'Qwen'],
    href: gh('SplitBrain-RAG'),
  },
  {
    title: 'Dynamic pricing with RL',
    line: 'PPO, SAC, DDPG and multi-agent SAC compared for pricing in volatile markets. Best paper, COMSIA 2026.',
    area: 'Machine learning',
    year: '2025',
    stack: ['Python', 'Reinforcement learning'],
  },
  {
    title: 'DomainBed benchmarks',
    line: 'How well domain-generalisation algorithms hold up on visual domains they have never seen.',
    area: 'Machine learning',
    year: '2025',
    stack: ['PyTorch', 'DomainBed'],
    href: gh('domain-bed'),
  },
  {
    title: 'Model compression study',
    line: 'Pruning, PTQ, quantisation-aware training and distillation, compared on SVHN.',
    area: 'Machine learning',
    year: '2025',
    stack: ['TensorFlow'],
  },
  {
    title: 'SE-attention CNN',
    line: 'Depthwise-separable residual blocks with squeeze-and-excitation for parameter-efficient CIFAR-100.',
    area: 'Machine learning',
    year: '2025',
    stack: ['TensorFlow', 'CNNs'],
  },
  {
    title: 'RepVault',
    line: 'An offline-first Android workout tracker with history heatmaps and per-exercise progress charts.',
    area: 'Apps',
    year: '2026',
    stack: ['Kotlin', 'Jetpack Compose', 'Room'],
    href: gh('RepVault'),
  },
  {
    title: 'Smart helmet',
    line: 'An ESP32 helmet that classifies the wearer’s motion on-device with a tiny 16-8-4 neural net.',
    area: 'Systems',
    year: '2024',
    stack: ['ESP32', 'IMU', 'Embedded ML'],
  },
]

export const papers = [
  {
    title: 'Dynamic pricing using reinforcement learning: single-agent and multi-agent approaches under market volatility',
    venue: 'COMSIA 2026',
    status: 'Best paper award',
    summary:
      'Built simulated competitive markets and compared PPO, SAC, DDPG and multi-agent SAC on revenue, price stability and response to shifting demand. Continuous-action actor-critic methods converged more stably and held revenue better than heuristic baselines.',
  },
  {
    title: 'A lightweight hybrid vision-language-action system for real-time indoor robot navigation with stateful ego-context',
    venue: 'Manuscript',
    status: 'In preparation',
    summary:
      'Goal-directed indoor navigation without depth sensors or GPU clusters: monocular perception, a temporal ego-context buffer, asynchronous VLM reasoning and a deterministic safety and recovery layer.',
  },
]

export type JourneyEntry = { when: string; what: string; where: string; detail?: string; current?: boolean }

export const journey: JourneyEntry[] = [
  {
    when: 'Now',
    what: 'Embedded Systems and Platform Software Engineering Intern',
    where: 'Elma Labs',
    current: true,
  },
  {
    when: 'Jul – Nov 2026',
    what: 'Software engineering intern',
    where: 'Entropy Systems',
    detail: 'Built and evaluated computer vision modules and services, and worked on integration, test automation and documentation.',
  },
  {
    when: '2025 – 2026',
    what: 'President',
    where: 'Data Science Club, KLE Tech',
    detail: 'Ran workshops, datathons and mentoring in ML, Python and system design for younger students, then passed the baton.',
  },
  {
    when: '2025',
    what: 'Global rank 17',
    where: 'WiDS Datathon',
    detail: 'International Women in Data Science datathon.',
  },
  {
    when: '2023 – now',
    what: 'B.E. Computer Science (AI)',
    where: 'KLE Technological University',
    detail: 'CGPA 9.00 / 10.',
  },
  {
    when: '2021 – 2023',
    what: 'Pre-university, science',
    where: 'Arjuna Science PU College, Dharwad',
    detail: 'PCM 92%.',
  },
]

export const stack = [
  { group: 'Languages', items: ['Python', 'C++', 'C', 'TypeScript', 'JavaScript', 'Java', 'Kotlin', 'SQL', 'Bash'] },
  {
    group: 'AI and ML',
    items: ['PyTorch', 'TensorFlow', 'Vision-language models', 'OpenCV', 'Reinforcement learning', 'RAG', 'LangGraph', 'Model compression'],
  },
  {
    group: 'Infrastructure',
    items: ['Linux', 'Kubernetes', 'Docker', 'CUDA', 'Prometheus', 'Grafana', 'GitHub Actions', 'CMake'],
  },
  {
    group: 'Backend and networks',
    items: ['FastAPI', 'Next.js', 'React', 'SQLAlchemy', 'PostgreSQL', 'JWT / RBAC', 'Open5GS', 'PX4 / MAVSDK'],
  },
]
