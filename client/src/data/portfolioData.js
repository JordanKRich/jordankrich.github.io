import portraitImg from '../assets/jordan-richardson.jpg';
import figPhase10Isolation from '../assets/fig-phase10-isolation.png';
import figPhase10Systems from '../assets/fig-phase10-systems.png';
import figBridge7Continual from '../assets/fig-bridge7-continual.png';

export const PROFILE = {
  name: 'Jordan Richardson',
  tagline: 'Software Engineer · Applied AI & ML Systems',
  headline:
    'Building practical AI systems, custom GPU tooling, and production software.',
  bio:
    'Software Engineer at Steel Technologies and independent AI builder. I am especially interested in faster model training, continual learning without forgetting, GPU performance tooling, multimodal evaluation, and shipping reliable end-to-end software.',
  location: 'Mount Washington, KY',
  email: 'jordanrichardson36@gmail.com',
  phone: '502-936-4548',
  githubReposUrl: 'https://github.com/JordanKRich?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/jordan-richardson-9630011b1',
  portrait: portraitImg,
};

export const PRINCIPLES = [
  {
    title: 'Matched Baselines & Parity First',
    detail:
      'Every kernel, distributed optimizer, and precision change is checked for numerical parity and benchmarked against same-hardware, same-precision baselines.',
  },
  {
    title: 'Pre-Registered Ablations',
    detail:
      'Multi-seed pass/fail criteria are locked before confirmation runs—ideas that lose on wall-clock time or held-out probes are dropped and documented.',
  },
  {
    title: 'End-to-End Execution',
    detail:
      'Bridging low-level ML experiments and automated evaluations to real software: production containers, desktop/mobile apps, and compiler-verified workflows.',
  },
];

export const WORK_AREAS = [
  {
    id: 'pretraining-continual-learning',
    tag: 'ML Systems & Research',
    title: 'LLM Pretraining Efficiency & Continual Learning',
    summary:
      'Multi-seed pretraining and continual-learning experiments exploring how optimizer choice, attention structure, and data rewriting affect wall-clock convergence, associative recall, and factual retention.',
    keyTakeaway:
      'Matched-precision 2-GPU benchmarks yielded 1.5×–2.0× faster FineWeb-Edu convergence (162M–360M), 3.9×–4.8× higher associative KV recall, and +74.5% relative closed-book NQ recall from bidirectional declarative rewriting—while rejecting looped depth after 5-seed evaluation.',
    stack: ['PyTorch 2.11', 'Triton', 'torchao FP8', 'torch.compile', 'Sync-DP / FSDP / DiLoCo'],
    details: {
      overview:
        'Built a reproducible PyTorch training and evaluation harness over a 500M-token zero-wraparound FineWeb-Edu dataset and continual-learning benchmarks (Natural Questions, TOFU, WikiText-2). All experiments enforce strict autoregressive causality, zero multi-rank drift, and clean BF16 master-weight evaluation.',
      highlights: [
        'Distributed Sharded Muon: Sharded Newton-Schulz orthogonalization across 2 GPUs via all-gather, achieving 0.000e+00 10-step isolated weight parity and +10.7%–15.8% end-to-end throughput gains while beating AdamW by -0.122 FineWeb-Edu CE at 360M scale.',
        '2×2 Architecture Isolation (120M Tokens): Separated optimizer, embedding-rank, and attention effects cleanly—confirming offset-key + value-residual + cuDNN log-Z attention boosts 2,048-probe associative KV recall 3.90× (12L) to 4.77× (24L), while attributing a +0.052–0.057 CE tradeoff to rank-256 bottleneck embeddings.',
        'Continual Learning & Reversal-Curse Mitigation: Bidirectional declarative rewriting (zero Q/A templates) inside a 50/50 FineWeb-Edu continual-pretraining mix on Qwen2.5-1.5B raised closed-book Natural Questions recall from 15.0% to 26.2% (+74.5% relative, 3/3 seeds). On controlled 128-fact waves, elastic KL anchoring held 98%–100% forward/reverse recall within <= +0.03 perplexity drift.',
        'Documented Negative Findings & Baseline Audits: A pre-registered 5-seed paired study rejected 12×2 weight-tied depth looping (0/5 seeds won on 2,048-probe KV recall; 1.43× wall-clock cost). Tuning gradient-accumulation no_sync() and ZeRO-2 FP8 FSDP at 1.03B lifted dense FSDP from 2.99k to 8.79k tok/s, narrowing looped throughput advantage to 1.13× while retaining -6.25 GiB VRAM headroom.',
      ],
      figures: [
        {
          src: figPhase10Isolation,
          caption: '5-seed paired looping rejection (top), 2×2 architecture isolation at 120M tokens (bottom-left), and 2,048-probe KV confidence intervals (bottom-right).',
        },
        {
          src: figPhase10Systems,
          caption: '2-GPU sharded Newton-Schulz speedup (top), tuned 1.03B ZeRO-2 FSDP comparison (bottom-left), and symmetric Muon LR sweep (bottom-right).',
        },
        {
          src: figBridge7Continual,
          caption: 'Bidirectional declarative rewriting vs. raw continual pretraining on Qwen2.5-1.5B Natural Questions across 3 confirmation seeds.',
        },
      ],
    },
  },
  {
    id: 'gpu-kernels-compression',
    tag: 'GPU Tooling & Inference',
    title: 'Custom CUDA/PTX Kernels & Model Compression Studies',
    summary:
      'Low-level memory optimization for training and local inference—from tiled PTX cross-entropy and standalone CUDA C++ kernels to layer-sensitivity profiling of 12B-parameter models.',
    keyTakeaway:
      'Cut 125M training VRAM in half via tiled PTX cross-entropy (preventing host-RAM thrash for 3.48× throughput), built parity-verified CUDA C++ microkernels, and mapped compressible vs. anchor layers across Gemma 4 12B.',
    stack: ['CUDA C++', 'PTX', 'nvcc', 'PyTorch Autograd', 'llama.cpp / GGUF', 'SVD'],
    details: {
      overview:
        'Focused on eliminating intermediate memory allocations during training and understanding where low-rank factorization succeeds or fails on real pretrained weights.',
      highlights: [
        'Tiled PTX Cross-Entropy (ChunkedLinearPTXCE): Eliminated full [N, V] logit and softmax tensor materialization with exact gradient parity (1e-6 loss diff vs F.cross_entropy), cutting 125M (B=16) VRAM from 17.3 to 8.7 GiB (3.48× faster by preventing VRAM spillover) and 355M checkpointed VRAM from 12.9 to 4.6 GiB.',
        'FP8 GEMM Crossover & Training Stack: Built fused PTX FP8 dual-amax transpose kernels and measured the exact width crossover—narrow W=384 layers ran slower than BF16 (0.92×), flipping to +15%–21% real throughput gains at W >= 768 (125M–355M), combining with graphed Muon and progressive depth for 2.05× faster wall-clock convergence on 125M-arch confirmation seeds.',
        'Standalone CUDA C++ Microkernels: Compiled pure-CUDA shared libraries via nvcc + ctypes data_ptr() dispatch (avoiding Windows PyTorch C++ template compiler crashes), including a 74.2 KB dynamic-SMEM double-buffered DeltaNet scan, a register-fused LayerNorm+projection kernel (2.99× vs eager PyTorch), and a coalesced block-sparse SwiGLU gather kernel (3.99×), all verified to >= 0.9999999 cosine parity.',
        'Gemma 4 12B Layer Sensitivity & SVD Probes: Mapped singular spectra across all 48 layers—finding that static sparse residuals (W = L + S) collapsed hidden-state cosine (0.96 → 0.68) and that routing layers (L8/L10) broke when factorized zero-shot, while alternating Rank-512 SVD on early layers (L4/L6 GGUF) preserved basic prompt sanity checks and improved prompt throughput alongside single-layer GPU calibration (92 steps/s).',
      ],
      figures: [],
    },
  },
  {
    id: 'multimodal-local-ai',
    tag: 'Multimodal & Local AI',
    title: 'Typst VLM Fine-Tuning & Local Multimodal Tooling',
    summary:
      'Fine-tuning open-weights vision-language models (Qwen3-VL) to generate compilable Typst markup from document images, paired with compiler-grounded evaluation and self-hosted voice/vision assistants.',
    keyTakeaway:
      'Trained Qwen3-VL with Unsloth and QLoRA across 1,000+ Typst/PDF/image pairs, fixed text-to-vision adapter transfer, and evaluated compiled outputs against ground truth on a 200-file held-out set.',
    stack: ['Qwen3-VL (4B/8B)', 'Unsloth & QLoRA', 'Typst CLI', 'llama.cpp', 'Kokoro / Coqui XTTS'],
    details: {
      overview:
        'Applied multimodal fine-tuning directly toward automated document-engine layout generation alongside practical local inference utilities.',
      highlights: [
        'Compiler-Grounded Document Evaluation: Fine-tuned Qwen3-VL (4B and 8B-Instruct) with 4-bit QLoRA across 1,000+ paired Typst source, PDF, and rendered image sets (plus a 799-template pipeline validated at 0 compile failures with Typst CLI v0.14.2), comparing compiled outputs against original files across a separate 200-file test set.',
        'Joint Vision + Text Data Mixing: Audited an earlier two-stage training setup where text-only LoRA weights never transferred into the VL adapter, replacing it with mixed text-syntax and vision training.',
        'Home AI Assistant & Local Workbench: Built a personal voice/vision agent (Qwen3-VL-4B + Coqui XTTS, wake commands, custom excitement algorithm) and a multi-GPU local workspace serving llama.cpp chat, Diffusers image pipelines, Kokoro v1.0 TTS, and ephemeral LAN mobile camera input.',
      ],
      figures: [],
    },
  },
  {
    id: 'production-and-apps',
    tag: 'Production & Shipped Software',
    title: 'Enterprise Engineering, Cloud Expedition (iOS) & Full-Stack Apps',
    summary:
      'Full-time software engineering across enterprise automation, containerization, and industrial middleware, alongside an iOS 3D flight game in TestFlight and full-stack TypeScript apps.',
    keyTakeaway:
      'Migrated ~10 production apps into ~40 Docker containers (retiring 12–15 servers), shipped Cloud Expedition to iOS TestFlight with automated UI/physics audits, and built Next.js/PostgreSQL web tooling.',
    stack: ['Python', 'SQL', 'Docker', 'ServiceNow', 'Unity / C# (iOS)', 'Next.js / TypeScript'],
    details: {
      overview:
        'Production engineering at Steel Technologies paired with end-to-end independent software and game development.',
      highlights: [
        'Enterprise Systems (Steel Technologies): Developing a rule-driven XML document engine with predefined SQL queries and an analyst layout GUI; migrated ~10 apps to ~40 Docker containers retiring 12–15 servers; built Kepware-to-ERP middleware for ML equipment runtime tracking; led ServiceNow ESC workflow & API approvals; shipped SERP API + AI prospect scoring.',
        'Cloud Expedition (iOS TestFlight): Independent 3D Unity flight game featuring custom assisted-flight kinematics, seamless wrapping world terrain, 405 baked collectibles, quests/races/ghosts, and automated Unity CLI test suites auditing 390-pt mobile UI bounds and flight physics.',
        'AutoLead Full-Stack App: Built a Next.js 16 + React 19 + Drizzle ORM + PostgreSQL + Better-Auth + Vercel AI SDK lead discovery and scoring platform with Vitest and Recharts.',
      ],
      figures: [],
    },
  },
];

export const ADDITIONAL_PROJECTS = [
  {
    title: 'UE5 MetaHuman & Blender Grooming',
    detail: 'Procedural Blender Python (bpy) strand pipeline eliminating hairline artifacts for Unreal Engine 5.8.',
  },
  {
    title: 'TSP Solver (GA + Wisdom of Crowds)',
    detail: 'Genetic algorithm combinatorial optimizer with crowd consensus and interactive GUI.',
  },
  {
    title: 'Real-Time Stock Display',
    detail: 'Live equity visualization built on the Alpaca streaming market data API.',
  },
  {
    title: 'Smart Dice (IoT) & UofL ID App',
    detail: 'Hardware sensor integration streaming dice rolls to Discord; university student ID utility.',
  },
];

export const EXPERIENCE = [
  {
    role: 'Software Engineer',
    company: 'Steel Technologies',
    period: 'Nov 2024 – Present',
    bullets: [
      'Developing a rule-driven XML document engine with predefined SQL queries and an analyst GUI layout configurator.',
      'Managed and automated GL, AR, AP, inventory, and customer data conversions; migrated ~10 apps into ~40 Docker containers, retiring ~12–15 servers.',
      'Lead ServiceNow development (custom ESC workflow & API approvals), built Kepware-to-ERP middleware for ML equipment analytics, and shipped a SERP API + AI prospect scoring app.',
    ],
  },
  {
    role: 'Helpdesk Intern',
    company: 'Steel Technologies',
    period: 'Apr 2024 – Nov 2024',
    bullets: [
      'Completed a machine-learning project using manufacturing machine telemetry to estimate feature importance and generate predictions alongside user/device support.',
    ],
  },
  {
    role: 'Data Science Intern',
    company: 'Openbrand',
    period: 'May 2023 – Aug 2023',
    bullets: [
      'Recreated a SAS production process in Python and SQL with verified parity, eliminating days of manual Excel work.',
    ],
  },
];

export const EDUCATION = [
  {
    school: 'University of Louisville',
    degree: 'B.A. in Computer Science',
    year: '2024',
  },
  {
    school: 'Jefferson Community & Technical College',
    degree: 'Associate of Science',
    year: '2022',
  },
];

export const SKILL_GROUPS = [
  {
    group: 'AI, ML & GPU Systems',
    items: [
      'PyTorch',
      'CUDA C++ / PTX',
      'Triton',
      'torch.compile',
      'torchao FP8',
      'Unsloth / QLoRA',
      'FSDP / Sync-DP / DiLoCo',
      'llama.cpp / GGUF',
    ],
  },
  {
    group: 'Languages & Full-Stack',
    items: [
      'Python',
      'SQL (PostgreSQL)',
      'TypeScript / JavaScript',
      'React / Next.js',
      'Node.js',
      'C# / C++',
      'PowerShell',
      'Drizzle ORM',
    ],
  },
  {
    group: 'Platforms & Tools',
    items: [
      'Docker',
      'WSL2 / Linux',
      'GitHub Actions',
      'ServiceNow',
      'ERP / MES / Kepware',
      'Unity & iOS TestFlight',
      'Power BI',
      'Typst',
    ],
  },
];

export const UPDATED_RESUME = {
  header: {
    name: 'JORDAN RICHARDSON',
    title: 'SOFTWARE ENGINEER | APPLIED AI & ML SYSTEMS',
    meta: 'Mount Washington, KY  •  502-936-4548  •  jordanrichardson36@gmail.com  •  jordankrich.github.io  •  github.com/JordanKRich',
  },
  summary:
    'Software & Applied AI Engineer spanning ML systems (distributed PyTorch pretraining, tiled PTX/CUDA kernels, continual learning, VLM fine-tuning/evaluation) and production enterprise infrastructure (~40 Docker containers, XML document engines, industrial middleware).',
  researchHighlights: [
    {
      title: 'ML Pretraining & Continual Learning Systems (PyTorch 2.11, Triton, FP8, Multi-GPU)',
      bullets: [
        'Built 2-GPU Sharded Newton-Schulz Muon (0.000e+00 10-step parity, +10.7%–15.8% throughput) and isolated attention/embedding ablations achieving 3.90×–4.77× associative KV recall across 2,048 probes while rejecting looped depth via pre-registered 5-seed testing.',
        'Improved closed-book Natural Questions recall +74.5% relative (15.0% → 26.2%, 3/3 seeds) on Qwen2.5-1.5B inside a 50/50 FineWeb-Edu continual-pretraining mix using bidirectional declarative rewriting without Q/A templates.',
      ],
    },
    {
      title: 'GPU Tooling & Multimodal VLM Evaluation',
      bullets: [
        'Authored tiled PTX cross-entropy (ChunkedLinearPTXCE, 1e-6 loss diff) halving 125M B=16 training VRAM (17.3 → 8.7 GiB, 3.48× throughput) alongside parity-verified CUDA C++ microkernels compiled via nvcc + ctypes.',
        'Fine-tuned Qwen3-VL (4B/8B) with Unsloth & QLoRA across 1,000+ Typst/PDF/image sets with joint text-vision mixing, evaluating compiled outputs against originals on a held-out 200-file split.',
      ],
    },
  ],
};
