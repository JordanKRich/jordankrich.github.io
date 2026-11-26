import portraitImg from '../assets/jordan-richardson.jpg';
import figPhase10Isolation from '../assets/fig-phase10-isolation.png';
import figPhase10Systems from '../assets/fig-phase10-systems.png';
import figBridge7Continual from '../assets/fig-bridge7-continual.png';
import figPhase5Fp8 from '../assets/fig-phase5-fp8.png';

export const PROFILE = {
  name: 'Jordan Richardson',
  tagline: 'Software Engineer · Applied AI & ML Systems',
  headline:
    'Building practical AI systems, custom GPU tooling, and production software.',
  bio:
    'Software Engineer at Steel Technologies and independent ML builder running a dual RTX 5060 Ti local lab. My work spans pretraining optimization, continual learning, custom CUDA kernels, multimodal VLM fine-tuning, and shipping enterprise and consumer software.',
  location: 'Mount Washington, KY',
  email: 'jordanrichardson36@gmail.com',
  phone: '502-936-4548',
  githubReposUrl: 'https://github.com/JordanKRich?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/jordan-richardson-9630011b1',
  portrait: portraitImg,
};

export const WORK_AREAS = [
  {
    id: 'pretraining-continual-lab',
    tag: 'AI Research Lab',
    title: 'LLM Pretraining Efficiency & Continual Learning',
    summary:
      'Multi-phase local lab on Dual RTX 5060 Ti GPUs investigating faster optimizer/attention architectures and teaching models new facts permanently without catastrophic forgetting or the Reversal Curse.',
    keyTakeaway:
      'Combined distributed Muon, Blackwell FP8 + torch.compile, and bidirectional declarative training to speed up pretraining and boost closed-book factual recall while isolating what fails under strict multi-seed tests.',
    stack: ['PyTorch 2.11', 'Triton 3.6', 'torchao FP8', 'torch.compile', 'Sync-DP / FSDP / DiLoCo'],
    details: {
      overview:
        'Built an end-to-end experimental engine across 10 research phases over a 500M-token zero-wraparound FineWeb-Edu dataset and continual learning benchmarks (Natural Questions, TOFU, WikiText-2). Every change is gated on numerical parity and equal wall-clock time.',
      highlights: [
        'Distributed Sharded Muon: Sharded Newton-Schulz orthogonalization across 2 GPUs via dist.all_gather_into_tensor with 0.000e+00 10-step weight parity and +10.7%–15.8% throughput gains.',
        'Attention & Memory Isolation: Verified Child-Attn (Offset-V + cuDNN log Z + v0 residual) boosts 2,048-probe associative KV recall by 3.90×–4.77× in a controlled 120M-token 2×2 grid.',
        'Continual Consolidation (Bridge 7 & C3c): Bidirectional declarative rewriting (V2_reverse + V5_predicative, zero Q/A templates) lifted closed-book NQ accuracy +74.5% inside a 50/50 FineWeb-Edu stream; gentle elastic KL maintained 97.7%–100% forward and 100% reverse recall across 128 sequential facts.',
        'Scientific Falsification & Audits: Pre-registered 5-seed testing (Track 10D) rejected 12×2 depth looping for losing 5/5 KV seeds and costing 1.43× time; Track 10B tuned 1.03B ZeRO-2 FSDP (8.79k tok/s) to replace an unoptimized baseline.',
      ],
      figures: [
        {
          src: figPhase10Isolation,
          caption: 'Phase 10 5-seed looping rejection (10D), 2×2 architecture isolation (10E/10F), and 2,048-probe KV audit.',
        },
        {
          src: figPhase10Systems,
          caption: '2-GPU sharded Newton-Schulz speedup (10A), tuned 1.03B FSDP audit (10B), and symmetric LR sweep (10C).',
        },
        {
          src: figBridge7Continual,
          caption: 'Bridge 7 bidirectional declarative pretraining on Qwen2.5-1.5B Natural Questions across 3 seeds.',
        },
      ],
    },
  },
  {
    id: 'cuda-model-compression',
    tag: 'CUDA & Inference',
    title: 'Custom Blackwell CUDA Kernels & 12B–27B Compression',
    summary:
      'Native CUDA C++ microkernels, PTX tiled cross-entropy, and layer-wise SVD / byte-vocabulary compression engineered to train and run large models inside 16 GB consumer VRAM.',
    keyTakeaway:
      'Eliminated memory bottlenecks across training and inference—speeding up DeltaNet scans 72.88×, halving 125M training VRAM, and running compressed Gemma 4 12B & Qwen 3.8 27B locally.',
    stack: ['CUDA C++', 'PTX Assembly', 'nvcc (sm_120)', 'llama.cpp / GGUF', 'SVD & Haar Wavelets'],
    details: {
      overview:
        'Targeted DRAM roundtrips, static shared-memory caps, and large-vocabulary logit allocations across both PyTorch training loops and llama.cpp local GGUF inference.',
      highlights: [
        'Three Native CUDA Microkernels (ctypes dispatch): deltanet_warp_scan.cu (74.2 KB dynamic SMEM double-buffered scan, 72.88× speedup at 0.3333 ms, 0.99999994 cosine), cortical_block_gather.cu (3.99×, 128B coalesced sparse SwiGLU), and fused_layernorm_probe.cu (2.99×).',
        'Blackwell PTX-FP8 & Chunked Cross-Entropy: ChunkedLinearPTXCE avoids [N, V] logit/softmax materialization (0.000001 loss diff), cutting 125M B=16 VRAM from 17.3 → 8.7 GiB for 3.48× throughput.',
        'Gemma 4 12B Sensitivity Map & Alt-SVD: Mapped all 48 layers, identifying Layer 8 (thought-tag routing) and Layer 10 (turn boundary) as critical anchors; shipped Gemma4-12B-L4-6-alt-r512.gguf (7.28 GB) at 208–406 tok/s prompt eval and 41.4 tok/s decode with zero reasoning degradation.',
        'CBC Zero-Vocab & Qwen 3.8 27B: Replaced a 1.006B-param embedding table via byte-contextualization (1,920 MB → 2.62 MB, 99.86% cut) and designed Qwen 3.8 27B hybrid SSM-Attention compression (Wavelet Haar KV + speculative tree DAGs).',
      ],
      figures: [
        {
          src: figPhase5Fp8,
          caption: 'Blackwell FP8 + Triton 3.6 + torch.compile progression at 162M (8.97× FWE / 12.49× OOD vs Windows AdamW).',
        },
      ],
    },
  },
  {
    id: 'multimodal-local-ai',
    tag: 'Multimodal & Local AI',
    title: 'Typst VLM Fine-Tuning & Multi-GPU Local AI Workbench',
    summary:
      'Fine-tuning open-weights vision-language models (Qwen3-VL) to synthesize compilable Typst documents from images, plus a LAN-accessible multi-GPU voice, vision, and image workstation.',
    keyTakeaway:
      'Evaluated compiled VLM document outputs against ground-truth files on held-out sets while building practical local voice/vision assistants on home GPU hardware.',
    stack: ['Qwen3-VL (4B/8B)', 'Unsloth & QLoRA', 'Typst CLI', 'llama.cpp', 'Kokoro / Coqui XTTS'],
    details: {
      overview:
        'Combined structured multimodal fine-tuning and automated compiler-based grading with low-latency local inference tooling.',
      highlights: [
        'Typst Document Engine Evaluation: Fine-tuned Qwen3-VL-4B and 8B-Instruct with Unsloth + QLoRA across 1,000+ Typst source, PDF, and image sets (plus a 799-template validation suite with 0 compile failures), evaluating compiled outputs against originals on a 200-file held-out split.',
        'Phase A→B Knowledge Transfer Fix: Resolved an isolated adapter gap by mixing text-only Typst syntax samples directly into the vision fine-tuning mixture.',
        'Home AI Assistant & Local Workbench: Built a personal voice/vision assistant (Qwen3-VL-4B + Coqui XTTS, wake commands, custom excitement algorithm) and a Windows dual-GPU server routing llama.cpp chat, Diffusers pipelines, Kokoro v1.0 TTS, and ephemeral LAN mobile camera frames.',
      ],
      figures: [],
    },
  },
  {
    id: 'production-and-apps',
    tag: 'Production & Apps',
    title: 'Enterprise Systems, Cloud Expedition (iOS) & Full-Stack Apps',
    summary:
      'Production software engineering at Steel Technologies—containerization, XML document engines, ERP/MES middleware, and AI workflows—alongside shipped iOS game dev and TypeScript SaaS apps.',
    keyTakeaway:
      'Retired 12–15 servers via Docker migration, shipped an iOS 3D flight game to TestFlight with automated UI/physics audits, and built Next.js/PostgreSQL and Blender/Unreal pipelines.',
    stack: ['Python', 'SQL', 'Docker', 'ServiceNow', 'Unity / C# (iOS)', 'Next.js / TypeScript', 'Blender / UE 5.8'],
    details: {
      overview:
        'Day-to-day enterprise delivery paired with end-to-end independent software, game development, and 3D automation tooling.',
      highlights: [
        'Steel Technologies Production Systems: Developing a rule-driven XML document engine (SQL queries + analyst GUI), migrated ~10 apps to ~40 Docker containers (retiring 12–15 servers), built Kepware-to-ERP middleware for ML incentive tracking, led ServiceNow ESC API approvals, and built SERP API + AI lead scoring.',
        'Cloud Expedition (iOS TestFlight): 3D Unity flight exploration game featuring custom FlightSimulation.StepAssisted physics, seamless wrapping terrain, 405 baked collectibles, and automated CLI test suites validating 390-pt UI layouts and gameplay.',
        'AutoLead SaaS & 3D Tooling: Built a Next.js 16 + React 19 + Drizzle ORM + PostgreSQL + Better-Auth + Vercel AI SDK lead platform, plus an Unreal Engine 5.8 MetaHuman & Blender Python (bpy) procedural hair grooming pipeline.',
      ],
      figures: [],
    },
  },
];

export const ADDITIONAL_PROJECTS = [
  {
    title: 'AI Lab Efficiency Registry',
    detail: 'Structured catalog of 3,000+ math-backed VRAM, latency, and continual-learning hypotheses.',
  },
  {
    title: 'TSP Solver (GA + Wisdom of Crowds)',
    detail: 'Genetic algorithm combinatorial optimizer with crowd consensus and interactive GUI.',
  },
  {
    title: 'Real-Time Stock Ticker',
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
    'Software & Applied AI Engineer spanning frontier ML systems (custom Blackwell CUDA/PTX kernels, distributed pretraining, continual learning, VLM fine-tuning/evaluation) and production enterprise infrastructure (~40 Docker containers, XML document engines, industrial middleware).',
  researchHighlights: [
    {
      title: 'Local ML & Pretraining Lab (Dual RTX 5060 Ti, PyTorch 2.11, Triton 3.6, FP8)',
      bullets: [
        'Implemented 2-GPU Sharded Newton-Schulz Muon (0.000e+00 10-step diff, +10.7%–15.8% speedup) and isolated Child-Attn architectures boosting 2,048-probe associative KV recall 3.90×–4.77×.',
        'Validated continual weight consolidation (Bridge 7 +74.5% closed-book NQ recall; C3c 97.7%–100% recall across 128 facts) and pre-registered 5-seed ablation verdicts.',
      ],
    },
    {
      title: 'Custom CUDA Kernels, Model Compression & Multimodal Evaluation',
      bullets: [
        'Authored native CUDA C++ microkernels (deltanet_warp_scan.cu 72.88× at 0.333 ms, fused_layernorm_probe.cu 2.99×, cortical_block_gather.cu 3.99×) and ChunkedLinearPTXCE (3.48× at 125M B=16).',
        'Mapped 48-layer singular spectra of Gemma 4 12B (alternating Rank-512 SVD GGUF at 208–406 tok/s prompt eval) and CBC byte-vocab compression (1,920 → 2.62 MB); fine-tuned Qwen3-VL (4B/8B) with Unsloth & QLoRA across 1,000+ Typst/PDF sets evaluated on a 200-file held-out split.',
      ],
    },
  ],
};
