import portraitImg from '../assets/jordan-richardson.jpg';
import figPhase10Isolation from '../assets/fig-phase10-isolation.png';
import figPhase10Systems from '../assets/fig-phase10-systems.png';
import figBridge7Continual from '../assets/fig-bridge7-continual.png';
import figPhase5Fp8 from '../assets/fig-phase5-fp8.png';

export const PROFILE = {
  name: 'Jordan Richardson',
  tagline: 'AI Research Engineer · ML Systems · Software Engineering',
  headline:
    'Designing faster pretraining architectures, custom Blackwell CUDA/PTX kernels, continual learning systems, and production software.',
  bio:
    'Software Engineer at Steel Technologies and independent ML Researcher operating a dual RTX 5060 Ti (32 GB Blackwell) local lab. Across 10 systematic pretraining phases, custom CUDA C++ microkernels, multimodal VLM fine-tuning, and production enterprise systems, my work pairs hypothesis-driven experimentation and strict numerical parity checks with shipping real software.',
  location: 'Mount Washington, KY (Louisville Metro)',
  email: 'jordanrichardson36@gmail.com',
  phone: '502-936-4548',
  githubUrl: 'https://github.com/JordanKRich',
  githubReposUrl: 'https://github.com/JordanKRich?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/jordan-richardson-9630011b1',
  portrait: portraitImg,
};

export const HERO_METRICS = [
  {
    value: '10 Phases',
    label: 'Frontier ML Lab',
    detail: '2 × RTX 5060 Ti · PyTorch 2.11 + Triton 3.6 + FP8',
    accent: 'cyan',
  },
  {
    value: '72.88×',
    label: 'CUDA Warp-Scan Kernel',
    detail: '0.333 ms vs 24.29 ms PyTorch · 0.99999994 cosine',
    accent: 'emerald',
  },
  {
    value: '4.77×',
    label: 'Associative KV Recall',
    detail: 'Child-Attn isolated 2×2 benchmark (2,048 probes, 24L)',
    accent: 'amber',
  },
  {
    value: '~40 Containers',
    label: 'Production Systems',
    detail: 'Retired 12–15 servers · XML engine · ERP middleware',
    accent: 'violet',
  },
];

export const PHASE10_ISOLATION_DATA = [
  {
    arm: '24L AdamW',
    short: '24L AdamW',
    fweCe: 3.825,
    kvRecall: 4.3,
    tokPerSec: 28.57,
    vramGiB: 11.17,
    family: 'Baseline',
  },
  {
    arm: '12L Plain Muon',
    short: '12L Dense',
    fweCe: 3.758,
    kvRecall: 6.88,
    tokPerSec: 38.39,
    vramGiB: 8.92,
    family: 'Dense Muon',
  },
  {
    arm: '12L + Child-Attn',
    short: '12L Child',
    fweCe: 3.81,
    kvRecall: 26.86,
    tokPerSec: 43.97,
    vramGiB: 7.31,
    family: 'Child-Attn',
  },
  {
    arm: '24L Plain Muon',
    short: '24L Dense',
    fweCe: 3.703,
    kvRecall: 8.01,
    tokPerSec: 19.12,
    vramGiB: 10.99,
    family: 'Dense Muon',
  },
  {
    arm: '24L + Child-Attn',
    short: '24L Child',
    fweCe: 3.761,
    kvRecall: 38.23,
    tokPerSec: 24.89,
    vramGiB: 10.05,
    family: 'Child-Attn',
  },
  {
    arm: '12×2 Looped Child',
    short: '12×2 Loop',
    fweCe: 3.778,
    kvRecall: 40.19,
    tokPerSec: 30.63,
    vramGiB: 8.94,
    family: 'Looped',
  },
];

export const CUDA_KERNEL_BENCHMARKS = [
  {
    kernel: 'deltanet_warp_scan.cu',
    target: '48 DeltaNet SSM Layers (74.2 KB dyn SMEM)',
    baselineMs: 24.2908,
    kernelMs: 0.3333,
    speedup: '72.88×',
    cosine: '0.99999994',
  },
  {
    kernel: 'cortical_block_gather.cu',
    target: 'Sparse SwiGLU (32/272 cols, 128B coalesced)',
    baselineMs: 0.226,
    kernelMs: 0.0567,
    speedup: '3.99×',
    cosine: '0.99999994',
  },
  {
    kernel: 'fused_layernorm_probe.cu',
    target: 'LayerNorm + In-Register Latent Truth Probe',
    baselineMs: 0.1056,
    kernelMs: 0.0353,
    speedup: '2.99×',
    cosine: '1.00000000',
  },
];

export const RESEARCH_TRACKS = [
  {
    id: 'frontier-lab',
    badge: 'Phases 1–10 · Dual RTX 5060 Ti',
    title: 'Frontier Pretraining Lab: Architecture Isolation, Sharded Muon & 1.03B Audit',
    subtitle:
      'Systematic multi-seed experimentation on PyTorch 2.11+cu130, Triton 3.6, torchao FP8, and torch.compile over a 500M-token zero-wraparound FineWeb-Edu shard.',
    chartType: 'isolation',
    summaryMetrics: [
      { label: 'Optimizer Gain (24L Muon vs AdamW)', value: '-0.1216 FWE / -0.1868 OOD' },
      { label: 'Sharded NS Math Parity (10-Step)', value: '0.000e+00 diff (+10.7–15.8% tok/s)' },
      { label: 'Child-Attn Associative Recall', value: '3.90× (12L) to 4.77× (24L)' },
      { label: '1.03B S_M5 VRAM vs Tuned FSDP', value: '8.84 vs 15.09 GiB (-6.25 GiB)' },
    ],
    highlights: [
      'Engineered 2-GPU Sharded Newton-Schulz orthogonalization inside FrontierMuonOptimizer via dist.all_gather_into_tensor, cutting optimizer compute ~41–42% with 0.000e+00 parameter diff across 162.04M weights.',
      'Executed a 2×2 causal isolation grid at 120M tokens (12L & 24L): proved Child-Attn (Offset-V + cuDNN log Z evidence + v0 residual) boosts 2,048-probe associative KV recall 3.90×–4.77× while cleanly attributing a +0.052–0.057 CE cost to the emb_rank=256 bottleneck.',
      'Ran 162M-class live 2-GPU Sync-DP (68.4k tok/s, 4.1% comm overhead, 7.74× FWE speedup vs compiled Linux AdamW) and Rank-0-master Round-Aligned DiLoCo K=4 (168.7k tok/s sim, 0.0 rank drift, 41.02% KV recall).',
    ],
    falsifications: [
      {
        title: 'Track 10D Pre-Registered 5-Seed Verdict: REJECT_LOOPING_FAVOR_UNLOOPED_12L',
        detail:
          'At 60M tokens across 5 paired seeds, 12×2 depth looping improved per-token FWE CE (-0.03112, t=-17.36) yet lost to Unlooped 12L on 2,048-probe KV recall on 5/5 seeds (32.34% vs 40.90%, t=-4.48) while costing +43% wall-clock time.',
      },
      {
        title: 'Track 10B Tuned 1.03B FSDP Audit: Corrected 3.15× Claim Down to 1.13×',
        detail:
          'Adding fsdp_model.no_sync(), switching to SHARD_GRAD_OP (ZeRO-2) without activation checkpointing, and enabling tensorwise FP8 + per-block compile lifted 1.03B FSDP from 2.99k to 8.79k tok/s — narrowing S_M5’s edge to 1.13× throughput while preserving its -6.25 GiB VRAM win.',
      },
      {
        title: 'Outer-Muon Invalidation in DiLoCo',
        detail:
          'Double-orthogonalizing inner-Muon deltas amplified noise singular modes (CE degraded vs Outer-Nesterov + WSD momentum taper). Stripped and replaced cleanly.',
      },
    ],
    figures: [
      {
        src: figPhase10Isolation,
        caption: 'Phase 10 Track 10D (5-seed looping rejection), Track 10E/10F 2×2 isolation, and 2,048-probe KV audit.',
      },
      {
        src: figPhase10Systems,
        caption: 'Phase 10 Track 10A 2-GPU sharded Newton-Schulz, Track 10B 1.03B tuned FSDP, and Track 10C LR sweep.',
      },
      {
        src: figPhase5Fp8,
        caption: 'Phase 5 E2E Blackwell FP8 + Triton 3.6 + torch.compile progression at 162M (8.97× FWE / 12.49× OOD).',
      },
    ],
  },
  {
    id: 'cuda-compression',
    badge: 'CUDA C++ · PTX · Gemma 4 12B · Qwen 3.8 27B',
    title: 'Blackwell CUDA/PTX Microkernels & 12B–27B Inference Compression',
    subtitle:
      'Pure CUDA C++ .dll microkernels, fused PTX FP8 cross-entropy, 48-layer SVD sensitivity mapping, and zero-vocab byte contextualization on consumer RTX 5060 Ti hardware.',
    chartType: 'cuda',
    summaryMetrics: [
      { label: 'DeltaNet Warp-Scan Kernel', value: '72.88× (0.333 ms)' },
      { label: 'ChunkedLinearPTXCE (125M B=16)', value: '3.48× speed · 17.3 → 8.7 GiB' },
      { label: 'Gemma 4 12B Alt-SVD (7.28 GB)', value: '208–406 tok/s prompt · 41.4 tok/s gen' },
      { label: 'CBC Zero-Vocab Compression', value: '1,920 MB → 2.62 MB (99.86% cut)' },
    ],
    highlights: [
      'Authored 3 pure-CUDA C++ microkernels (deltanet_warp_scan.cu, fused_layernorm_probe.cu, cortical_block_gather.cu) compiled via nvcc + ctypes data_ptr() dispatch, bypassing Windows CUDA 13.0 cudafe++ template crashes and 48 KB static SMEM limits via 74.2 KB dynamic SMEM double-buffering.',
      'Engineered Blackwell PTX FP8 dual-amax transpose kernels and ChunkedLinearPTXCE (loss_diff = 0.000001 vs F.cross_entropy), eliminating [N, V] logit/softmax VRAM spikes and driving 2.05× faster wall-clock time-to-loss across pre-registered 125M-arch confirmation seeds.',
      'Mapped all 48 layers of Gemma 4 12B, discovering Layer 8 (thought-tag routing gate, 49.63% top-1 variance) and Layer 10 (turn-state boundary gate); deployed alternating Rank-512 SVD (Gemma4-12B-L4-6-alt-r512.gguf) with dense restoration layers plus closed-loop GPU micro-distillation (92.0 steps/s).',
      'Designed Qwen 3.8 27B hybrid DeltaNet-Attention inference (12.48 GB Monarch-Haar weights, Wavelet Haar 4× KV compression to 2.0 GB at 128k context, and speculative tree DAG verification).',
    ],
    falsifications: [
      {
        title: 'Static W = L + S Residual Collapse on Live SwiGLU Weights',
        detail:
          'Adding top-5% unstructured sparse residuals directly to Rank-512 SVD dropped real hidden-state cosine similarity from 0.9632 down to 0.6841 due to RMSNorm skew and SwiGLU interference — proving joint gradient distillation is mandatory.',
      },
      {
        title: 'GEMM Width Crossover Law for PTX-FP8',
        detail:
          'Measured exact forward+backward crossover: narrow W=384 layers ran at 0.92× (slower than BF16), flipping to 1.45×–1.55× speedups at W >= 768 (125M–355M scale).',
      },
    ],
    figures: [
      {
        src: figPhase5Fp8,
        caption: 'Blackwell FP8 + Triton + compile throughput and wall-clock convergence curves.',
      },
    ],
  },
  {
    id: 'continual-learning',
    badge: 'Bridge 7 · Round 14b · C3c · Woodbury Null-Space',
    title: 'Continual Weight Consolidation & Solving the Reversal Curse',
    subtitle:
      'Writing unseen declarative facts permanently into weights with bidirectional recall under strict zero-forgetting perplexity gates — no context prompts at test time.',
    chartType: 'continual',
    summaryMetrics: [
      { label: 'Bridge 7 NQ (50/50 FineWeb-Edu)', value: '+74.5% rel Acc · +41.2% F1' },
      { label: '128-Fact Sequential Recall (C3b/C3c)', value: '97.7%–100% Fwd / 100% Rev' },
      { label: 'Perplexity Drift Gate (128 Facts)', value: '+0.0196 ΔWT_Test (≤ +0.050)' },
      { label: 'Single-Burst Null-Space (16 Facts)', value: '141.5 ms (8.8 ms/fact, 100%)' },
    ],
    highlights: [
      'Bridge 7 (Qwen2.5-1.5B, Natural Questions, 3 seeds): Combined bidirectional declarative rewriting (V2_reverse + V5_predicative, zero Q/A templates) inside a 50/50 FineWeb-Edu continual-pretraining mix, raising closed-book containment from 0.1500 to 0.2617 (+0.1117, 3/3 seeds PASS).',
      'Goal 2 Multi-Wave Consolidation: Combined Muon + context distillation + Bridge-7 bidirectional text + 32-seq KL anchoring + elastic L2 (C3c_elastic_l2_anc4) to hold 97.7% Fwd / 100% Rev recall across 4 sequential 32-fact waves with ΔWT_Test = +0.0196.',
      'Built NLL novelty gating (AUROC 0.949–0.972, skipping 53.1%–54.7% familiar stream items) and Round 14b answer-only reference KL + WikiText-2 salient-token KL continual learning (passing 3/3 pre-registered confirmation seeds).',
    ],
    falsifications: [
      {
        title: 'Multi-Wave Sequential Null-Space Deflation (C5b / C5c)',
        detail:
          'Even with exact FP64 Woodbury deflation (keeping Wave-1 leak at 4.8e-7), iteratively shrinking the null space forced larger ||ΔW||_F projections onto general language subspaces, causing ΔWT_Test drift (+0.070 to +0.399, STABLE=NO). Scoped null-space updates strictly to single short bursts (W7_ml4).',
      },
      {
        title: 'Cross-Length -log Z Novelty Gate at 162M',
        detail:
          'Raw -log Z inverted on mixed-length prompts (AUROC 0.3193); replaced with target-token NLL gating (0.949–0.972 AUROC).',
      },
    ],
    figures: [
      {
        src: figBridge7Continual,
        caption: 'Bridge 7 bidirectional target-final pretraining results on Qwen2.5-1.5B Natural Questions across 3 seeds.',
      },
    ],
  },
  {
    id: 'typst-vlm',
    badge: 'Qwen3-VL · Unsloth · QLoRA · Typst Compiler',
    title: 'Multimodal VLM Fine-Tuning & Compiler-Grounded Document Evaluation',
    subtitle:
      'Training vision-language models to synthesize compilable Typst markup directly from rendered document images, verified end-to-end against ground-truth compilations.',
    chartType: 'typst',
    summaryMetrics: [
      { label: 'Models Fine-Tuned', value: 'Qwen3-VL (4B & 8B) + QLoRA' },
      { label: 'Training Dataset Scale', value: '1,000+ Source / PDF / Image Sets' },
      { label: 'Validation Pipeline Audit', value: '799 Templates · 0 Compile Fails' },
      { label: 'Held-Out Eval Set', value: '200 Files Compiled vs Originals' },
    ],
    highlights: [
      'Fine-tuned Qwen3-VL-4B and Qwen3-VL-8B-Instruct using Unsloth and 4-bit QLoRA across 1,000+ paired Typst (.typ), compiled PDF, and PNG image sets to evaluate Typst as an AI-driven layout engine.',
      'Identified and resolved a Phase A → Phase B knowledge isolation gap by mixing text-only Typst syntax data directly into the vision fine-tuning mixture so syntax mastery transfers cleanly to image-to-code generation.',
      'Built automated preprocessing & compiler verification utilities (check_compile_failures.py, fix_fonts_and_blanks.py, inference.py with optional Typst CLI v0.14.2 auto-compile) and evaluated compiled outputs against ground-truth originals across a 200-file held-out split.',
    ],
    falsifications: [
      {
        title: 'Disconnected Text Pre-Adapter Pitfall',
        detail:
          'Audited the original two-phase pipeline and caught that training a text-only LoRA on Qwen2.5-7B never transferred weights into the separate VL adapter — replacing it with joint vision+text data mixing.',
      },
    ],
    figures: [],
  },
];

export const BRIDGE7_CHART_DATA = [
  { name: 'E=4 Raw', acc: 17.2, f1: 8.6 },
  { name: 'E=4 V2 Only', acc: 24.7, f1: 10.4 },
  { name: 'E=4 V2+V5', acc: 25.7, f1: 13.2 },
  { name: '50/50 FWE Raw', acc: 15.0, f1: 8.8 },
  { name: '50/50 FWE V2', acc: 20.8, f1: 10.6 },
  { name: '50/50 FWE V2+V5', acc: 26.2, f1: 12.5 },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI & ML Research',
  'CUDA & Inference',
  'Apps & Systems',
  'Games & 3D',
];

export const PROJECTS = [
  {
    id: 'frontier-lab',
    category: 'AI & ML Research',
    featured: true,
    title: 'Frontier Lab (Phases 1–10) & Child-Lab',
    period: '2026',
    stack: ['PyTorch 2.11+cu130', 'Triton 3.6', 'torchao FP8', 'torch.compile', 'NCCL / FSDP / DiLoCo'],
    metric: '4.77× KV Recall · 7.74× FWE Speedup · 10 Phases',
    summary:
      'Dual RTX 5060 Ti pretraining research harness spanning 500M zero-wraparound FineWeb-Edu tokens, 2-GPU Sharded Newton-Schulz Muon, 2×2 architecture isolation, and pre-registered multi-seed falsification.',
    details: [
      'Verified 0.000e+00 10-step optimizer parity for distributed sharded Newton-Schulz Muon (+10.7% to +15.8% speedup).',
      'Isolated Child-Attn (Offset-V + cuDNN log Z + v0 residual) delivering 3.90×–4.77× associative recall on 2,048 probes.',
      'Pre-registered 5-seed confirmation (Track 10D) rejected 12×2 depth looping in favor of unlooped 12L on wall-clock & KV metrics.',
      'Audited tuned 1.03B ZeRO-2 FSDP (8.79k tok/s), documenting S_M5’s -6.25 GiB VRAM win.',
    ],
  },
  {
    id: 'cuda-ptx-kernels',
    category: 'CUDA & Inference',
    featured: true,
    title: 'Blackwell CUDA Microkernels & PTX-FP8 Cross-Entropy',
    period: '2026',
    stack: ['CUDA C++', 'PTX Assembly', 'nvcc (sm_120)', 'ctypes', 'PyTorch Autograd'],
    metric: '72.88× Warp-Scan · 3.48× 125M VRAM Relief',
    summary:
      'Native Windows CUDA microkernels and PTX tiled cross-entropy eliminating DRAM roundtrips, static SMEM limits, and [N, V] logit materialization bottlenecks.',
    details: [
      'deltanet_warp_scan.cu: 74.2 KB dynamic SMEM double-buffered scan achieving 0.3333 ms (72.88× vs PyTorch loop, 0.99999994 cosine).',
      'fused_layernorm_probe.cu (2.99×) & cortical_block_gather.cu (3.99×, 128B coalesced sparse SwiGLU).',
      'ChunkedLinearPTXCE cuts 125M B=16 VRAM from 17.3 → 8.7 GiB (3.48× throughput) with 0.000001 loss diff.',
    ],
  },
  {
    id: 'gemma-qwen-compression',
    category: 'CUDA & Inference',
    featured: true,
    title: 'Gemma 4 12B Alt-SVD, Zero-Vocab CBC & Qwen 3.8 27B Inference',
    period: '2026',
    stack: ['llama.cpp', 'GGUF', 'SVD / Haar Wavelets', 'Speculative DAGs', 'PyTorch'],
    metric: '208–406 tok/s Prompt · 99.86% Vocab Cut',
    summary:
      'Layer sensitivity mapping, alternating low-rank factorization, and hybrid SSM-Attention compression running 12B–27B frontier models inside 16 GB consumer VRAM.',
    details: [
      'Discovered Layer 8 thought-tag routing gate and Layer 10 turn-state boundary across Gemma 4 12B’s 48 layers.',
      'Compiled Gemma4-12B-L4-6-alt-r512.gguf (7.28 GB): +76%–244% prompt eval & 41.4 tok/s decode with zero logic/math loss.',
      'CBC Byte-Contextualization cut embedding VRAM from 1,920 MB to 2.62 MB (731.4×), paired with Wavelet Haar KV compression.',
    ],
  },
  {
    id: 'continual-bridge7',
    category: 'AI & ML Research',
    featured: true,
    title: 'Continual Knowledge Consolidation & Bridge 7',
    period: '2026',
    stack: ['Qwen2.5-1.5B', 'Muon', 'FP64 Woodbury', 'NLL Gating', 'TOFU / NQ / WikiText'],
    metric: '+74.5% NQ Acc · 98–100% 4-Wave Recall',
    summary:
      'Solving the Reversal Curse and catastrophic forgetting via bidirectional declarative rewriting, gentle elastic KL anchoring, and NLL novelty triggers.',
    details: [
      'Bridge 7 (V2_reverse + V5_predicative) lifted closed-book NQ recall +74.5% inside a 50/50 FineWeb-Edu pretraining stream.',
      'C3b/C3c held 97.7%–100% forward and 100% reverse recall across 128 facts under ΔWT_Test <= +0.035 gates.',
      'Audited and ruled out multi-wave sequential null-space deflation via exact FP64 Woodbury tests (4.8e-7 leak yet subspace inflation).',
    ],
  },
  {
    id: 'typst-vlm',
    category: 'AI & ML Research',
    featured: true,
    title: 'Typst VLM Fine-Tuning & Compiler Evaluation',
    period: '2026',
    stack: ['Qwen3-VL-4B/8B', 'Unsloth', 'QLoRA', 'Typst CLI v0.14.2', 'Python'],
    metric: '1,000+ Datasets · 200-File Ground-Truth Eval',
    summary:
      'End-to-end multimodal pipeline training VLMs to convert rendered document images into compilable Typst source code, audited against compiled ground truth.',
    details: [
      'Trained Qwen3-VL models with Unsloth + QLoRA on 1,000+ Typst source, PDF, and PNG image sets.',
      'Added Phase A→B text-to-vision data mixing and automated Typst compilation checks across 799 clean templates.',
      'Built inference & evaluation pipeline comparing compiled outputs against original documents on a 200-file held-out test set.',
    ],
  },
  {
    id: 'local-multimodal-workspace',
    category: 'Apps & Systems',
    title: 'Multi-GPU Local AI Workbench & Home AI Agent',
    period: '2025 – 2026',
    stack: ['Python', 'llama.cpp', 'Diffusers (BF16)', 'Kokoro / Coqui XTTS', 'Qwen3-VL-4B'],
    metric: 'Dual-GPU Orchestration · LAN Mobile Streaming',
    summary:
      'Self-hosted multi-GPU inference server coordinating vision-language chat, image diffusion, real-time speech synthesis, wake commands, and LAN mobile camera streaming.',
    details: [
      'Routes LLM/VLM chat (GPU 0) in parallel with image generation pipelines (GPU 1) while enforcing strict single-job VRAM guards.',
      'Integrates Kokoro v1.0 / Coqui XTTS speech synthesis, wake-command detection, and a custom excitement algorithm.',
      'Streams EXIF-stripped in-memory camera frames from mobile Safari over trusted LAN with zero disk persistence.',
    ],
  },
  {
    id: 'steel-enterprise-systems',
    category: 'Apps & Systems',
    title: 'Enterprise Document Engine, Docker Migration & Kepware Middleware',
    period: 'Nov 2024 – Present',
    stack: ['Python', 'SQL', 'Docker', 'ServiceNow', 'Node.js', 'SERP API', 'Power BI'],
    metric: '~40 Containers · 12–15 Servers Retired',
    summary:
      'Production software engineering at Steel Technologies across rule-driven XML document generation, container infrastructure, industrial telemetry middleware, and AI lead scoring.',
    details: [
      'Built an XML document engine matching customer, location, and part rules via predefined SQL queries with a GUI layout editor.',
      'Migrated ~10 legacy applications to ~40 Docker containers, retiring 12–15 physical/virtual servers.',
      'Developed Kepware-to-ERP middleware enabling ML analysis of equipment run times without advanced licensing costs.',
      'Led ServiceNow ESC workflow & API-driven approvals; built SERP API + AI prospective customer scoring tool.',
    ],
  },
  {
    id: 'cloud-expedition',
    category: 'Games & 3D',
    featured: true,
    title: 'Cloud Expedition (iOS Game — TestFlight)',
    period: '2025 – 2026',
    stack: ['Unity', 'C#', 'UI Toolkit (USS)', 'iOS TestFlight', 'Unity Build Automation'],
    metric: '405 Collectibles · Automated Physics & UI Audits',
    summary:
      'Full 3D exploratory flight game shipped to iOS TestFlight featuring custom assisted-flight kinematics, procedural seamless wrap-around terrain, races, ghosts, and automated audit suites.',
    details: [
      'Implemented FlightSimulation.StepAssisted path-angle control law, aim-and-throw launch mechanics, and fleet progression economy.',
      'Built seamless east-west forest & north-south ocean world wrapping with 405 baked collectible spots, quests, and ghost replays.',
      'Authored automated Unity CLI test suites auditing 390-pt mobile UI bounds (>=44 pt tap targets), race completion, and physics invariants.',
    ],
  },
  {
    id: 'autolead-saas',
    category: 'Apps & Systems',
    title: 'AutoLead — Full-Stack AI Lead Discovery Platform',
    period: '2025 – 2026',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Drizzle ORM', 'PostgreSQL', 'Better-Auth', 'Vercel AI SDK'],
    metric: 'Full-Stack TS · Drizzle Migrations · Vitest',
    summary:
      'Production-structured TypeScript SaaS application combining SerpAPI search discovery, AI scoring/enrichment via Vercel AI SDK, PostgreSQL persistence, and Recharts analytics.',
    details: [
      'Architected type-safe Drizzle ORM PostgreSQL schema and migrations with Better-Auth authentication flows.',
      'Integrated SerpAPI enrichment, AI SDK workflows, Radix/shadcn UI primitives, and Recharts dashboards.',
    ],
  },
  {
    id: 'ai-lab-atlas',
    category: 'AI & ML Research',
    title: 'AI Lab Methodology & Efficiency Registry (3,000+ Ideas)',
    period: '2026',
    stack: ['Python', 'PyTorch', 'Mathematical Proofs', 'TOFU / WikiText-2', 'Order Analysis'],
    metric: '3,000+ Ranked Hypotheses · Strict Proof Gates',
    summary:
      'Structured mathematical research atlas cataloging 3,000+ optimization and continual-learning hypotheses across VRAM, latency, and order-of-magnitude bounds with pre-registered bridge tests.',
    details: [
      'Separated mathematical proof marks from empirical test labels so ideas are never evaluated post-hoc without pre-registered criteria.',
      'Cataloged 1,468 efficiency/VRAM mechanisms ranked by reference target settings and bridged toy discoveries onto real Qwen2.5-0.5B TOFU tests.',
    ],
  },
  {
    id: 'metahuman-groom-pipeline',
    category: 'Games & 3D',
    title: 'Unreal Engine 5.8 MetaHuman & Blender Procedural Hair Pipeline',
    period: '2026',
    stack: ['Unreal Engine 5.8', 'Blender Python (bpy)', 'NumPy', 'MCP Automation'],
    metric: 'C¹ Smooth Strand Geometry · Automated Builds',
    summary:
      'Automated Blender-to-Unreal procedural hair grooming pipeline (make_hair.py) replacing geometric artifacts with C¹-continuous diagonal curtain curves and verified visual regression crops.',
    details: [
      'Diagnosed and eliminated 90-degree hairline discontinuities and floating neck strands using parametric curtain profiles and Laplacian smoothing.',
      'Automated multi-angle Blender & MetaHuman Character Editor captures for visual before/after verification.',
    ],
  },
  {
    id: 'foundations-projects',
    category: 'Apps & Systems',
    title: 'Classic Systems, Optimization & Hardware Utilities',
    period: '2022 – 2024',
    stack: ['Python', 'C++', 'C#', 'Unity', 'Alpaca API', 'Genetic Algorithms'],
    metric: 'TSP GA Solver · IoT Dice · Real-Time Stocks',
    summary:
      'Foundational computer science projects spanning combinatorial optimization, financial streaming, IoT hardware, and Unity game prototypes.',
    details: [
      'TSP Solver using Genetic Algorithms combined with Wisdom of Crowds aggregation and an interactive GUI.',
      'Real-time equity ticker display powered by the Alpaca streaming API; UofL student ID swiping utility; Smart Dice IoT reader.',
    ],
  },
];

export const METHODOLOGY_PILLARS = [
  {
    code: '01',
    title: 'Bitwise & Numerical Parity First',
    description:
      'Every custom CUDA/PTX kernel, sharded optimizer, or quantized evaluation path must pass isolated reference parity gates (e.g., 0.000e+00 10-step sharded Muon diff; 0.99999994 cosine on Warp Scan) before any benchmark is trusted.',
  },
  {
    code: '02',
    title: 'Pre-Registered Falsification',
    description:
      'Multi-seed decision rules are locked before running confirmation seeds — and negative verdicts (like Track 10D rejecting depth looping or Track 10B correcting an untuned FSDP baseline) are preserved transparently.',
  },
  {
    code: '03',
    title: 'Zero-Wraparound Data & Causal Hygiene',
    description:
      'Strict 0.0M token wraparound verification, document-level OOD/test isolation, and unquantized BF16 causal master-weight evaluation ensure gains are genuine rather than measurement artifacts.',
  },
  {
    code: '04',
    title: 'Agentic Engineering Fluency',
    description:
      'Daily workflow orchestrating multi-agent coding, verification harnesses, and automated UI/benchmark sweeps across Claude Code, Codex, and Gemini CLI with strict guardrails.',
  },
];

export const EXPERIENCE = [
  {
    role: 'Software Engineer',
    company: 'Steel Technologies',
    period: 'November 2024 – Present',
    bullets: [
      'Developing a rule-driven XML document engine matching customer, location, and part logic to populate and print tags via predefined SQL queries with an analyst GUI layout configurator.',
      'Managed GL, AR, AP, inventory, and customer data conversions including inventory loads; fully automated GL, AR, and AP conversion workflows.',
      'Migrated ~10 applications and integrations to Docker containers, retiring an estimated 12–15 servers and scaling infrastructure to ~40 containers.',
      'Lead ServiceNow development; engineered a custom ESC workflow, approval interface, and API-driven approvals across UI components, business rules, and ACLs.',
      'Built an AI-enabled prospect intelligence application combining SERP API and LLM scoring; built Kepware-to-ERP middleware enabling ML analysis of equipment run times without advanced licensing costs.',
    ],
  },
  {
    role: 'Helpdesk Intern',
    company: 'Steel Technologies',
    period: 'April 2024 – November 2024',
    bullets: [
      'Completed a machine-learning project using manufacturing machine telemetry to estimate feature importance and generate predictive insights alongside user and device support.',
    ],
  },
  {
    role: 'Data Science Intern',
    company: 'Openbrand',
    period: 'May 2023 – August 2023',
    bullets: [
      'Recreated a legacy SAS production workflow in Python and SQL with exact data verification parity, eliminating days of manual Excel processing.',
    ],
  },
];

export const EDUCATION = [
  {
    school: 'University of Louisville',
    degree: 'Bachelor of Arts in Computer Science',
    year: '2024',
  },
  {
    school: 'Jefferson Community and Technical College',
    degree: 'Associate of Science',
    year: '2022',
  },
];

export const SKILL_GROUPS = [
  {
    group: 'ML Research & Kernels',
    items: [
      'PyTorch',
      'CUDA C++ / PTX',
      'Triton',
      'torch.compile',
      'torchao FP8',
      'FSDP / Sync-DP / DiLoCo',
      'Unsloth & QLoRA',
      'Muon / Newton-Schulz',
    ],
  },
  {
    group: 'Evaluation & Inference',
    items: [
      'llama.cpp / GGUF',
      'SVD & KV Compression',
      'Speculative Tree Decoding',
      'Multimodal VLMs (Qwen-VL)',
      'Typst Compiler Eval',
      'Continual Learning / KL Anchors',
      'RAG & NLL Gating',
      'Pre-Registered Multi-Seed Evals',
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
      'Drizzle ORM & Tailwind CSS',
    ],
  },
  {
    group: 'Platforms & Infrastructure',
    items: [
      'Docker (~40 prod containers)',
      'WSL2 / Linux',
      'GitHub Actions & Pages',
      'ServiceNow',
      'API Management & Gateways',
      'ERP / MES / Kepware',
      'Unity & iOS TestFlight',
      'Power BI',
    ],
  },
];

export const UPDATED_RESUME = {
  header: {
    name: 'JORDAN RICHARDSON',
    title: 'AI RESEARCH ENGINEER | ML SYSTEMS | PRODUCTION SOFTWARE',
    meta: 'Mount Washington, KY  •  502-936-4548  •  jordanrichardson36@gmail.com  •  jordankrich.github.io  •  github.com/JordanKRich',
  },
  summary:
    'Software & AI Research Engineer bridging frontier ML systems (custom Blackwell CUDA/PTX kernels, distributed pretraining isolation, continual learning, VLM fine-tuning/evaluation) and production enterprise infrastructure (~40 Docker containers, rule-driven document engines, industrial middleware).',
  researchHighlights: [
    {
      title: 'Frontier Pretraining & Architecture Isolation Lab (2 × RTX 5060 Ti, WSL2, PyTorch 2.11 + Triton 3.6 + FP8)',
      bullets: [
        'Implemented 2-GPU Sharded Newton-Schulz Muon via dist.all_gather_into_tensor with 0.000e+00 10-step weight parity and +10.7%–15.8% steady throughput speedup across 168M–360M architectures on 500M zero-wraparound FineWeb-Edu tokens.',
        'Isolated Child-Attn (Offset-V + cuDNN log Z + v0 residual) in a 2×2 causal grid, multiplying 2,048-probe associative KV recall 3.90×–4.77×; executed pre-registered 5-seed falsification (Track 10D) and tuned 1.03B ZeRO-2 FSDP benchmarks.',
        'Validated continual consolidation (Bridge 7 bidirectional rewriting +74.5% closed-book NQ recall in 50/50 FineWeb-Edu mix; C3c elastic KL achieving 97.7%–100% forward / 100% reverse recall across 128 facts with ΔWT_Test <= +0.020).',
      ],
    },
    {
      title: 'Custom CUDA/PTX Microkernels & 12B–27B Model Compression',
      bullets: [
        'Engineered 3 pure CUDA C++ microkernels (deltanet_warp_scan.cu 72.88× at 0.333 ms, fused_layernorm_probe.cu 2.99×, cortical_block_gather.cu 3.99×) and ChunkedLinearPTXCE (3.48× speedup at 125M B=16, halving VRAM with 0.000001 loss diff).',
        'Mapped 48-layer singular spectra of Gemma 4 12B, shipping alternating Rank-512 SVD (Gemma4-12B-L4-6-alt-r512.gguf, +76%–244% prompt eval) and CBC byte-contextualization cutting vocab VRAM 99.86% (1,920 → 2.62 MB).',
      ],
    },
    {
      title: 'Multimodal VLM Fine-Tuning & Compiler-Grounded Evaluation',
      bullets: [
        'Fine-tuned Qwen3-VL (4B/8B) with Unsloth & QLoRA across 1,000+ Typst/PDF/image sets with Phase A→B text-to-vision mixing; evaluated compiled PDF outputs against ground-truth originals on a 200-file held-out split.',
      ],
    },
  ],
};
