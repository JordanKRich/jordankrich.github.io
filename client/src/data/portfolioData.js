import portraitImg from '../assets/jordan-richardson.jpg';
import figComparison from '../assets/fig-p18-11model-comparison.png';
import figScaling from '../assets/fig-p18-iter2-scaling.png';

export const PROFILE = {
  name: 'Jordan Richardson',
  tagline: 'Software Engineer',
  headline:
    'Software engineer building enterprise systems and exploring AI on the side.',
  bio:
    'I work full time as a Software Engineer at Steel Technologies building internal software, data pipelines, and containerized services. Outside of work, I spend my free time training and benchmarking small language models from scratch on consumer hardware.',
  location: 'Mount Washington, KY',
  email: 'jordanrichardson36@gmail.com',
  phone: '502-936-4548',
  githubReposUrl: 'https://github.com/JordanKRich?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/jordan-richardson-9630011b1',
  portrait: portraitImg,
};

export const FEATURED_PROJECT = {
  id: 'frontier-065b',
  tag: 'Personal AI Project',
  title: 'Frontier-0.65B: Training a Language Model From Scratch',
  summary:
    'Designed, trained, and benchmarked a 652M-parameter language model from scratch on a 2-GPU home workstation to test how far architecture choices, training efficiency, and targeted post-training can go on a modest compute budget.',
  keyTakeaway:
    'Trained to 2.75B tokens at ~20k tok/s without VRAM spillover (scaling toward 5.35B tokens). On the same deterministic evaluation suite across 11 open models, it matched GPT-2 Large (38.4%) and beat Pythia-410M (37.8%) on general knowledge, reached 6.7% HumanEval and 10.0% MBPP in sandboxed Python execution, and scored 98.3% trigger F1 with 0% false positives on live web-search tool calling.',
  stack: [
    'PyTorch',
    'torchao FP8',
    'Triton / Liger',
    'torch.compile',
    'Multi-GPU DDP',
    'Python',
  ],
  details: {
    overview:
      'Models trained on 4T to 36T tokens such as SmolLM2 and Qwen still hold a clear lead on broad world knowledge. Within a 2.75B-token budget trained from scratch on two consumer GPUs, this project focused on throughput stability, honest apples-to-apples comparisons across 11 public checkpoints, and practical coding and web-search tool execution.',
    highlights: [
      'Architecture & 2-GPU Training Stack (652M params): Built a 24-layer GQA transformer (ReLU-squared MLP, symmetric U-Net skips, gated attention, per-head value residual) trained with tensorwise FP8, fused cross-entropy, compiled sharded Muon, and deterministic BF16 stochastic rounding at ~20k tokens/sec inside 11.8 GiB VRAM per GPU with zero multi-rank drift.',
      '11-Model Knowledge & Python Benchmarks (2.75B tokens + SFT): On an identical deterministic evaluation suite, scored 38.4%–39.5% general knowledge average (matching GPT-2 Large at 38.4% and beating Pythia-410M at 37.8%) and 6.7% HumanEval / 10.0% MBPP pass@1 in sandboxed Python execution (beating TinyLlama-1.1B, Pythia-410M, Pythia-1B, and SmolLM2-360M on HumanEval), while noting the remaining gap to 4T–36T token models on broad trivia.',
      'Live Web-Search Tool Calling: Added a small surgical SFT pass on unseen prompts, achieving 98.3% trigger F1 (96.7% recall, 0.0% false positives), 96.7% strict JSON formatting, and 90%–95% grounded synthesis verified against live Wikipedia, PyPI, and Open-Meteo weather APIs.',
      'Pretraining & Continual-Learning Experiments: Earlier controlled 360M-parameter studies (500M tokens) solved a 30M-to-120M optimizer horizon inversion and tested sequential fact updates across 64 waves (2,048 facts), holding 96.6%–97.9% recall with 0.0% cross-wave bleed and unlocking 17x–21x higher zero-shot QA transfer after zero-leakage QA mid-training (while documenting that forward-only updates still exhibit the Reversal Curse).',
    ],
    figures: [
      {
        src: figComparison,
        caption:
          'Frontier-0.65B (2.75B tokens + SFT) compared against 11 open models on general knowledge, sandboxed Python execution (HumanEval / MBPP), and tool calling.',
      },
      {
        src: figScaling,
        caption:
          'Frontier-0.65B training loss curves, validation perplexity progression, and throughput metrics up to 2.75B tokens.',
      },
    ],
  },
};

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
    group: 'Languages & Web',
    items: [
      'Python',
      'SQL',
      'JavaScript / TypeScript',
      'React',
      'Node.js',
      'C#',
      'C++',
      'PowerShell',
    ],
  },
  {
    group: 'Systems & Platforms',
    items: [
      'Docker',
      'PostgreSQL',
      'Linux / WSL2',
      'ServiceNow',
      'ERP / Kepware',
      'Git / GitHub Actions',
    ],
  },
  {
    group: 'AI & Machine Learning',
    items: [
      'PyTorch',
      'Triton',
      'FP8 / torch.compile',
      'Multi-GPU Training',
      'Model Evaluation',
    ],
  },
];

export const UPDATED_RESUME = {
  header: {
    name: 'JORDAN RICHARDSON',
    title: 'SOFTWARE ENGINEER',
    meta: 'Mount Washington, KY  •  502-936-4548  •  jordanrichardson36@gmail.com  •  jordankrich.github.io  •  github.com/JordanKRich',
  },
  summary:
    'Software Engineer at Steel Technologies building production enterprise software, data conversions, and containerized services. Outside of work, I independently train and evaluate small language models from scratch on consumer multi-GPU hardware.',
  featuredProject: {
    title:
      'Frontier-0.65B — Small Language Model Pretraining & Evaluation (PyTorch, FP8, Multi-GPU)',
    bullets: [
      'Designed and trained a 652M-parameter transformer from scratch across 2 GPUs using tensorwise FP8, fused cross-entropy, compiled sharded Muon, and BF16 stochastic rounding (~20k tok/s inside 11.8 GiB VRAM/GPU with 0.0 rank drift), completing 2.75B tokens and scaling toward 5.35B.',
      'Evaluated honestly against 11 open models on an identical deterministic harness: scored 38.4%–39.5% general knowledge average (matching GPT-2 Large and beating Pythia-410M with 100x+ fewer tokens) and 6.7% HumanEval / 10.0% MBPP in sandboxed Python execution.',
      'Added a lightweight SFT pass for live web-search tool calling on unseen prompts, achieving 98.3% trigger F1 (0.0% false positives), 96.7% strict JSON formatting, and 90%–95% grounded synthesis against live Wikipedia, PyPI, and weather APIs.',
      'Ran controlled 360M-parameter pretraining and continual-learning studies (500M tokens), resolving a 30M-to-120M optimizer horizon inversion and sustaining 96.6%–97.9% fact recall across 2,048 sequential updates with zero cross-wave bleed.',
    ],
  },
};
