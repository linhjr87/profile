import {
  Competition,
  Coursework,
  Education,
  Experience,
  Honor,
  Project,
} from './types';

export const PERSONAL_INFO = {
  name: 'Bui Anh Linh',
  nickname: 'Chris',
  role: 'Research Assistant',
  company: 'VinUniversity',
  // Rendered as HTML so key phrases can be emphasized.
  about: [
    'My foundation is mathematics. <strong>Nine years on the provincial math team</strong> taught me that an answer means little until you can show why it is true. I bring the same question to AI: when a model gives an answer, what makes it worth trusting?',
    'That question runs through my work. For my <strong>graduation thesis</strong>, graded <strong>9.1/10</strong>, my team built an agent that supports a diagnosis with similar confirmed cases and checks each statement against the evidence. The paper is now in submission to a journal. At <strong>VinUniversity</strong>, I now build teams of agents that design indoor air distribution, with each design checked by simulation. Before that, at <strong>Akila</strong>, I worked on digital twins with OpenUSD and NVIDIA Omniverse, and rebuilt real spaces in 3D from photos.',
    'I hold a <strong>Bachelor of Artificial Intelligence from FPT University</strong>, with a GPA of <strong>8.65/10</strong> and Semester Honors in eight semesters. I also like to test ideas under pressure, from leading a three-person team at <strong>Datathon 2026</strong> to winning gold at <strong>FPT Olympic AI 2026</strong>.',
  ],
  email: 'linhba215.work@gmail.com',
  phone: '+84 399792327',
  github: 'https://github.com/LinhJR87',
  linkedin: 'https://www.linkedin.com/in/chrisbui215/',
  location: 'Ha Noi City, Vietnam',
  avatar: 'avatar.jpg',
};

export const QUOTE = {
  text: 'I have no special talent. I am only passionately curious.',
  author: 'Albert Einstein',
};

export const EDUCATION: Education = {
  degree: 'Bachelor of Artificial Intelligence',
  school: 'FPT University',
};

export const EXPERIENCES: Experience[] = [
  {
    role: 'Research Assistant',
    company: 'VinUniversity',
    unit: 'R2Studio Lab',
    logo: 'logo-vinuniversity.png',
    period: 'Aug 2026 – Present',
    domain:
      'Research on AI for indoor environments: turning 2D building drawings into 3D rooms, then placing air terminals with agents and verifying the layouts by CFD simulation.',
    contributions: [
      {
        title: 'Multi-agent design loop',
        detail:
          'Built a closed loop in which a planner, a physics check, a knowledge agent, an optimizer and a CFD solver work together, from design brief to final report. It currently runs on one test room.',
      },
      {
        title: 'Traceable decisions',
        detail: 'Recorded each run in a provenance graph that links every design decision to the evidence behind it.',
      },
      {
        title: 'From 2D drawings to 3D',
        detail:
          'Built a web viewer that turns DXF floor plans into 3D models, and tested object detection, segmentation and geometric rules for reading real drawings.',
      },
      {
        title: 'Evaluation',
        detail:
          'Compared the loop with fixed rules, a single agent and other optimizers, using test briefs, planted faults and knowledge questions.',
      },
      { title: 'Talk', detail: 'Presented the work at the V-IndoorCARE workshop in December 2026.' },
    ],
  },
  {
    role: 'AI Engineer Intern',
    company: 'Akila',
    logo: 'logo-akila.png',
    period: 'Dec 2025 – June 2026',
    domain: 'A 3D digital-twin platform for buildings and infrastructure, built on OpenUSD and NVIDIA Omniverse.',
    contributions: [
      {
        title: 'BIM and CAD integration',
        detail:
          'Converted Revit and IFC models to OpenUSD, mapped data arriving as Excel, JSON and Unity exports, and ran the quality checks and validation on the result.',
      },
      {
        title: '3D pipelines and rendering',
        detail:
          'Built and optimized OpenUSD and Omniverse pipelines over scene and geometry data, reducing asset size and improving real-time rendering performance.',
      },
      {
        title: 'Large-scale spatial data',
        detail:
          'Processed, cleaned and reconciled large datasets in Python, using better algorithms and spatial data structures to significantly improve performance.',
      },
      {
        title: 'Crowd simulation analytics',
        detail:
          'Processed crowd-simulation output with analytical and computational-geometry algorithms and turned it into density heatmaps.',
      },
    ],
    research: {
      title: 'Reconstructing digital-twin scenes with 3D Gaussian Splatting',
      summary:
        'An R&D initiative at Akila. I researched a new way to create digital-twin scenes, reconstructing real spaces from photos and video and bringing them into the company’s Omniverse/USD viewer pipeline.',
      steps: [
        { name: 'Capture', detail: 'Photos and video of offices and buildings' },
        { name: 'COLMAP', detail: 'Camera poses and sparse points' },
        { name: '3DGS training', detail: 'PyTorch and CUDA, output as .ply' },
        { name: 'Convert', detail: '.ply to .usdz' },
        { name: 'Omniverse', detail: 'Scene loaded in the viewer' },
      ],
      results: [
        'Reconstructed real-world 3D scenes, including office spaces and buildings, from photos.',
        'Loaded the reconstructed scenes into NVIDIA Omniverse, validating an end-to-end path from photo capture to digital-twin asset.',
      ],
      stack: ['3D Gaussian Splatting', 'COLMAP', 'PyTorch', 'CUDA', 'NVIDIA Omniverse', 'OpenUSD (pxr)', 'Python'],
    },
  },
];

/*
 * These five projects are designs, not finished work. When one moves forward, change `status`,
 * add `repo` / `demo` links, and put measured numbers in `results`.
 */
export const PROJECTS: Project[] = [
  {
    id: 'evidence-first-rag',
    title: 'Evidence-First RAG for Vietnamese and English Documents',
    area: 'RAG and knowledge systems',
    status: 'In design',
    overview:
      'Answers questions over long technical documents, cites the passage behind every claim, and declines when the evidence is not there.',
    problem:
      'Teams lose hours searching manuals, standards and policies, and a general chatbot answers fluently without showing where the answer came from. Vietnamese makes it harder: word segmentation and inconsistent diacritics weaken ordinary keyword search.',
    stages: [
      { name: 'Ingest', items: ['Layout-aware parsing', 'OCR for scanned pages', 'Metadata and versions'] },
      { name: 'Index', items: ['Chunks that follow document structure', 'Dense embeddings', 'BM25 with Vietnamese segmentation'] },
      { name: 'Retrieve', items: ['Query rewriting', 'Dense and BM25 results fused', 'Cross-encoder reranking'] },
      { name: 'Generate', items: ['Context packed to a token budget', 'Sentence-level citations', 'Refusal when support is weak'] },
      { name: 'Evaluate', items: ['Fixed question set', 'Per-stage metrics', 'Regression run on every change'] },
    ],
    loop: 'Failed questions decide the next change to chunking, fusion or prompts',
    challenges: [
      { issue: 'A small chunk matches well but loses its context', approach: 'Search over small passages, then hand the model the parent section they came from.' },
      { issue: 'Dense search misses exact codes and names', approach: 'Fuse dense and BM25 rankings with reciprocal rank fusion, then rerank the top candidates.' },
      { issue: 'The answer says more than its source does', approach: 'Check each cited sentence against its passage with an entailment model, and abstain below a threshold.' },
    ],
    evaluation: [
      { name: 'Retrieval', detail: 'Recall@k, MRR and nDCG@10 against BM25-only and dense-only baselines' },
      { name: 'Answers', detail: 'Faithfulness, citation precision and correct refusals on unanswerable questions' },
      { name: 'Serving', detail: 'Time to first token and p95 latency, broken down by stage' },
    ],
    stack: ['Python', 'FastAPI', 'Qdrant', 'PostgreSQL', 'BGE-M3', 'BGE Reranker', 'vLLM', 'Ragas', 'Docker'],
    buildsOn: 'the RAG pipeline I built for the VNPT AI Hackathon',
  },
  {
    id: 'multi-agent-research',
    title: 'Multi-Agent Research Assistant with Claim Checking',
    area: 'Agentic AI',
    status: 'In design',
    overview:
      'A team of agents that plans a research question, gathers and compares sources, and writes a structured report in which every claim can be traced.',
    problem:
      'A literature or market review means reading dozens of sources and keeping track of who said what. A single long prompt loses track of its sources and rarely notices when two of them disagree.',
    stages: [
      { name: 'Plan', items: ['Split into sub-questions', 'Assign agents', 'Set step and token budgets'] },
      { name: 'Gather', items: ['Researchers run in parallel', 'Web and paper-search tools', 'Shared, deduplicated source store'] },
      { name: 'Analyze', items: ['Claims extracted with source spans', 'Agreements and conflicts mapped'] },
      { name: 'Write', items: ['Outline first', 'Cited section drafts'] },
      { name: 'Verify', items: ['Critic traces each claim', 'Gaps and conflicts reported'] },
    ],
    loop: 'Claims the critic cannot trace go back to the researchers',
    challenges: [
      { issue: 'Agents loop, drift or repeat each other', approach: 'Coordinate them through an explicit state graph with step, token and time limits.' },
      { issue: 'Shared context outgrows the model’s window', approach: 'Agents exchange short structured notes. Full sources stay in the store and are fetched when needed.' },
      { issue: 'An early mistake spreads through the report', approach: 'Check claims against stored passages before the writer uses them, and again before delivery.' },
    ],
    evaluation: [
      { name: 'Quality', detail: 'Share of claims supported by their citation, on hand-checked reports' },
      { name: 'Efficiency', detail: 'Completion rate, tool calls and cost per report' },
      { name: 'Ablation', detail: 'The full team against a single agent given the same tools and budget' },
    ],
    stack: ['Python', 'LangGraph', 'Model Context Protocol', 'PostgreSQL', 'pgvector', 'Semantic Scholar API', 'arXiv API', 'Langfuse', 'Docker'],
    buildsOn: 'the prompt orchestration and tool selection work from the VNPT AI Hackathon',
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation with Human Approval',
    area: 'AI automation',
    status: 'In design',
    overview:
      'Turns a plain-language goal into a checked plan, runs it across business tools, and stops for a person before any risky step.',
    problem:
      'Rule-based automation breaks when inputs vary, while a fully autonomous agent is hard to trust with email, records or payments. Teams need the flexibility of an LLM with the control of a conventional workflow engine.',
    stages: [
      { name: 'Request', items: ['Plain-language goal', 'Schedule or event trigger'] },
      { name: 'Plan', items: ['LLM drafts a typed step graph', 'Validated against tool schemas and policy'] },
      { name: 'Approve', items: ['Risk level for each step', 'Reviewer edits, approves or rejects'] },
      { name: 'Execute', items: ['Durable workflow run', 'Sandboxed tool calls', 'Safe retries'] },
      { name: 'Monitor', items: ['Live trace of every step', 'Cost tracking', 'Audit log'] },
    ],
    loop: 'Rejected or failed steps return to the planner with the reason attached',
    challenges: [
      { issue: 'Some actions cannot be undone', approach: 'Label every tool as read, write or destructive, and require approval according to the label.' },
      { issue: 'A crash halfway through a run', approach: 'Use durable execution with idempotency keys, so a retry never sends the same email twice.' },
      { issue: 'Instructions hidden in tool output', approach: 'Treat tool results as data, and limit each step to the tools its approved plan names.' },
    ],
    evaluation: [
      { name: 'Task success', detail: 'Completion rate over a scripted suite of realistic workflows' },
      { name: 'Safety', detail: 'Share of deliberately planted risky steps stopped before execution' },
      { name: 'Reliability', detail: 'Recovery rate under injected failures, and reviewer time per run' },
    ],
    stack: ['Python', 'FastAPI', 'Temporal', 'LangGraph', 'Model Context Protocol', 'PostgreSQL', 'React', 'OpenTelemetry', 'Docker'],
    buildsOn: 'the multi-stage control logic and REST integration from FPT Hackathon 2025',
  },
  {
    id: 'llm-evaluation',
    title: 'Fine-Tuning and Evaluation Bench for Open LLMs',
    area: 'Fine-tuning and evaluation',
    status: 'In design',
    overview:
      'A repeatable way to adapt small open models to Vietnamese tasks, and to find out whether the tuned model is actually better.',
    problem:
      'Fine-tuning is easy to start and hard to judge. A single benchmark score can hide data leakage, lost general ability, or a gain that a better prompt would have delivered for free.',
    stages: [
      { name: 'Data', items: ['Curation and deduplication', 'Overlap check against benchmarks'] },
      { name: 'Train', items: ['LoRA and QLoRA', 'Every run tracked by config'] },
      { name: 'Evaluate', items: ['Vietnamese and English task suites', 'LLM judge calibrated on human labels'] },
      { name: 'Optimize', items: ['Adapter merging', 'Quantization sweep', 'vLLM serving'] },
      { name: 'Report', items: ['Gains and regressions by domain', 'Accuracy against cost'] },
    ],
    loop: 'Error clusters decide which data goes into the next run',
    challenges: [
      { issue: 'Benchmark questions leak into training data', approach: 'Run n-gram and embedding overlap checks before any training starts.' },
      { issue: 'An average hides what got worse', approach: 'Report each domain with confidence intervals, plus a regression suite against the base model.' },
      { issue: 'Limited GPU memory', approach: 'Use 4-bit QLoRA with gradient checkpointing, and sweep adapter rank before scaling anything up.' },
    ],
    evaluation: [
      { name: 'Accuracy', detail: 'Per-domain scores against the base model and few-shot prompting' },
      { name: 'Judge reliability', detail: 'Agreement between the LLM judge and human labels, as Cohen’s kappa' },
      { name: 'Inference', detail: 'Throughput, time to first token, memory, and accuracy lost at each quantization level' },
    ],
    stack: ['PyTorch', 'Transformers', 'PEFT', 'TRL', 'bitsandbytes', 'lm-evaluation-harness', 'vLLM', 'MLflow'],
    buildsOn: 'my BERT fine-tuning coursework and the Vietnamese benchmark from the VNPT AI Hackathon',
  },
  {
    id: 'multimodal-buildings',
    title: 'Multimodal Intelligence for Building Documents',
    area: 'Multimodal AI',
    status: 'In design',
    overview:
      'Reads drawings, equipment photos and maintenance records together, and returns structured asset data a digital twin can use.',
    problem:
      'What is known about a building is scattered over floor plans, nameplate photos, PDFs and spreadsheets. Someone has to find it, reconcile it and type it in before a digital twin can use any of it.',
    stages: [
      { name: 'Ingest', items: ['Drawings, photos, PDFs, spreadsheets', 'Page and region detection'] },
      { name: 'Extract', items: ['Vision-language model to typed schema', 'OCR as a cross-check'] },
      { name: 'Embed', items: ['Shared image and text space', 'Search across modalities'] },
      { name: 'Reason', items: ['Same asset matched across sources', 'Questions over mixed evidence'] },
      { name: 'Deliver', items: ['Validated JSON', 'Attributes mapped to OpenUSD and IFC'] },
    ],
    loop: 'Reviewer corrections on low-confidence fields feed back into extraction',
    challenges: [
      { issue: 'Vision-language models misread small text', approach: 'Detect and crop regions at full resolution, then reconcile the model’s reading with OCR.' },
      { issue: 'One asset carries a different name in every file', approach: 'Match on embeddings, location and equipment type together, and flag near ties for review.' },
      { issue: 'Plausible values that appear nowhere', approach: 'Validate units and ranges, and store the source region beside every extracted field.' },
    ],
    evaluation: [
      { name: 'Extraction', detail: 'Field-level precision, recall and F1, with DocVQA as a public reference' },
      { name: 'Retrieval', detail: 'Recall@k from text to image and from image to text' },
      { name: 'Matching', detail: 'Accuracy of asset links, and reviewer corrections per document' },
    ],
    stack: ['Python', 'PyTorch', 'Qwen-VL', 'SigLIP', 'PaddleOCR', 'Qdrant', 'OpenUSD (pxr)', 'FastAPI'],
    buildsOn: 'the BIM and CAD to OpenUSD integration work at Akila',
  },
];

export const THESIS = {
  title: 'APS-WSI: Retrieved Patients as Evidence',
  subtitle: 'An agentic framework for case-based differential support in whole-slide pathology',
  grade: '9.1/10',
  context: 'Graduation thesis, FPT University, 2026. Team of four, supervised by Assoc. Prof. Phan Duy Hung.',
  role: 'I worked on building the agentic framework, supported the components inside it, and helped write the paper.',
  // Update `status` as the paper moves from submission to review and publication.
  paper: {
    status: 'In submission',
    title: 'Retrieved Patients as Evidence: An Agentic Framework for Case-Based Differential Support in Whole-Slide Pathology',
    authors: ['Than Tue Minh', 'Nguyen Anh Tu', 'Ngo Duy Anh', 'Bui Anh Linh', 'Phan Duy Hung'],
    journal: 'Journal of Imaging Informatics in Medicine',
    url: 'https://link.springer.com/journal/10278',
  },
  overview:
    'A diagnosis label alone does not show a pathologist why it should be trusted. APS-WSI compares a new tissue slide with patients whose diagnoses are already confirmed, and returns five of those cases as a differential, each with a reason and the evidence behind it.',
  problem:
    'Slide models have become good at naming a disease, but a name gives a pathologist nothing to check. In practice a difficult slide is judged against cases seen before. APS-WSI follows that habit: it searches a bank of confirmed cases, gathers evidence for and against each likely diagnosis, and shows real precedents that the reader can open and compare.',
  steps: [
    {
      title: 'Build the case bank',
      detail:
        'Each dataset is split once into a case bank and a set of query slides. The bank takes a small share of every diagnosis, and all of its diagnoses are confirmed. A query is never part of the bank, so the system cannot find the slide it is asked about.',
    },
    {
      title: 'Retrieve a first list',
      detail:
        'TITAN, a foundation model for whole slides, turns each slide into one vector. The vectors are centered on the bank average and compared by cosine similarity. The five closest cases become the first list, together with their ranks under two more encoders, PRISM and PRISM2. All three models are used as released, with no training.',
    },
    {
      title: 'Filter Gate',
      detail:
        'The gate decides whether a query needs the agent at all. It reads the diagnoses of the K nearest cases. If they all agree, the first list goes straight to the explanation; if not, the query moves on to the agent. The rule has a single setting, K, needs no threshold learned from data, and costs only a comparison of labels. It settled 47 of 438 breast queries (10.7%, K = 7) and 788 of 1,855 brain queries (42.5%, K = 5). Breast lesions overlap more, so full agreement is rarer there. On the brain dataset this saved 27.3% of the language model calls and about a third of the agent’s time.',
    },
    {
      title: 'Agent',
      detail:
        'For the remaining queries, one language model (Qwen3.8-27B) works in a loop with a fixed number of turns. It reads the evidence so far, then calls a tool or gives its ranking. Every tool result is saved as an evidence card that later steps can cite. The agent may replace the leading diagnosis only when at least two independent pieces of evidence support the change and none supports the original.',
    },
    {
      title: 'Compile five cases',
      detail:
        'The agent ranks diagnoses, and a separate Layout Engine turns that ranking into five confirmed cases. The engine is ordinary code without a language model, so the same ranking always gives the same five cases. Each case carries its reason and the evidence cards behind it.',
    },
    {
      title: 'Explain and verify',
      detail:
        'The model writes a short account for the pathologist, naming the evidence behind each statement. A grader then sees one statement and its cited evidence at a time and decides whether the evidence supports it. Unsupported statements are held back and listed with the reason.',
    },
  ],
  tools: {
    caption: 'The five tools the agent can call',
    head: ['Tool', 'What it returns'],
    rows: [
      ['Search', 'The nearest confirmed cases under any of the three encoders, or under all of them combined'],
      ['Vet', 'How reliable a candidate is: whether its own neighbors share its diagnosis, and how highly each encoder ranks it'],
      ['Expert Opinion', 'PRISM2’s reading of the slide on criteria that separate two diagnoses, combined into a likelihood ratio'],
      ['RAG', 'Approved reference passages about a diagnosis, or documents of cases in the bank'],
      ['Experience', 'Earlier confirmed cases with a similar neighborhood, and how the agent did on them'],
    ],
  },
  example:
    'For one breast slide, the first list held five diagnoses from three families, with a benign lesion in front. The agent called four tools: a wider search, a check of ten candidates, and two readings of the slide that compared the benign diagnosis with the closest alternatives. All three encoders supported it, and six of the ten nearest cases carried the same label, so the agent kept the order and added its reasons. The explanation also warned that the encoders disagreed on the single closest case. All four of its statements passed verification.',
  evaluation:
    'The system was compared with the raw rankings of TITAN, PRISM and PRISM2, and with a fusion of the three. Every method returned five cases for the same queries from the same bank. Scoring asked whether the correct diagnosis, or at least its family, appeared among the first one, three or five cases.',
  benchmarks: {
    caption: 'Four public datasets, chosen for different tissue and different numbers of diagnoses',
    head: ['Dataset', 'Tissue', 'Diagnoses', 'Families'],
    rows: [
      ['BRACS', 'Breast lesions', '7', '3'],
      ['EBRAINS', 'Brain tumors', '30', '11'],
      ['AI4SKIN', 'Spindle cell skin tumors', '6', '4'],
      ['UBC-OCEAN', 'Ovarian carcinoma', '5', '3'],
    ],
  },
  results: {
    text: 'APS-WSI put the correct diagnosis first more often than every baseline on all four datasets. The gain is largest for breast lesions, where neighboring diagnoses are hardest to tell apart, and small for skin tumors, where the encoders are already strong. The correct family appeared among the first three cases for 99.6% of queries on average, against 95.0% for the best baseline. On the breast dataset, the same system without the agent reached 54.1%.',
    table: {
      caption: 'How often the first case has the correct diagnosis (Acc@1, %)',
      head: ['Dataset', 'Best baseline', 'APS-WSI'],
      rows: [
        ['BRACS', '50.2', '57.5'],
        ['EBRAINS', '70.5', '73.4'],
        ['AI4SKIN', '88.4', '88.6'],
        ['UBC-OCEAN', '84.9', '87.0'],
      ],
      source: 'our manuscript, not yet peer reviewed',
    },
    note: 'Queries ran in five batches. After each batch, its confirmed diagnoses were added to the memory behind the Experience tool, so later queries could draw on earlier ones. The baselines have no such memory.',
  },
  limits:
    'APS-WSI is a research prototype and has not yet been tested with pathologists. It offers similar confirmed cases as evidence, and the diagnosis stays with the pathologist. It can only return diagnoses that exist in its bank, so a rare disease with no confirmed case will not appear.',
  figure: 'aps-wsi.png',
  stack: ['Python', 'Qwen', 'TITAN', 'PRISM', 'PRISM2', 'RAG', 'llama.cpp', 'FastAPI', 'React'],
  repo: 'https://github.com/thanminh24/APS-WSI',
};

// Each entry opens its report from reports.ts. Add `ownResults` once there are results from the project itself.
export const COURSEWORK: Coursework[] = [
  { id: 'bert', title: 'Sentiment analysis with fine-tuned BERT', date: 'Aug 2025', methods: ['BERT', 'transfer learning', 'text preprocessing'] },
  { id: 'recommender', title: 'Movie recommendation system', date: 'June 2025', methods: ['SVD', 'neural collaborative filtering', 'content-based filtering'] },
  { id: 'yolo', title: 'Object detection on a custom dataset', date: 'Apr 2025', methods: ['YOLOv5', 'transfer learning', 'data augmentation'] },
  { id: 'unet', title: 'Medical image segmentation', date: 'Feb 2025', methods: ['U-Net', 'data augmentation', 'loss function optimization'] },
  { id: 'vit', title: 'Vision Transformers against CNNs', date: 'Dec 2024', methods: ['ViT', 'attention visualization', 'comparative analysis'] },
  { id: 'gan', title: 'Image synthesis with GANs', date: 'Oct 2024', methods: ['DCGAN', 'Progressive GAN', 'loss analysis'] },
];

export const COMPETITIONS: Competition[] = [
  {
    name: 'Datathon 2026: The Gridbreaker',
    headline: 'R² 0.92',
    headlineNote: 'on the forecast, leading a team of three',
    host: 'VinTelligence, VinUni',
    role: 'Team Lead, Data Science and ML',
    period: 'Apr 2026',
    challenge:
      'Led Team AkilaNewDawn, three people, in VinUni’s inaugural data competition (200+ contestants). The task: analyze and forecast a Vietnamese fashion e-commerce business from 13 tables covering 2012 to 2022.',
    approach: [
      'Built the pipeline end to end, from exploratory analysis to forecast.',
      'Stacked LightGBM, Ridge and Prophet, validated with walk-forward cross-validation to keep future data out of training.',
    ],
    result:
      'Turned the analysis into 12 business recommendations. It found that 34.5% of catalog products were dead stock and 48 of 50 promotions had negative ROI, with a projected revenue uplift of 8–12%.',
    figures: [
      { value: '371K', label: 'VND mean absolute error on holdout' },
      { value: '~2.1M', label: 'transactions analyzed' },
      { value: '120', label: 'leakage-safe features' },
    ],
  },
  {
    name: 'VNPT AI Hackathon: Age of AInicorns',
    headline: 'RAG',
    headlineNote: 'pipeline shipped as one reproducible Docker container',
    role: 'AI Contestant',
    period: 'Dec 2025',
    challenge:
      'Answer a Vietnamese multiple-choice benchmark spanning culture, history, geography, reading comprehension, and math and logic, with no external inference APIs allowed.',
    approach: [
      'Built a RAG pipeline on VNPT AI’s LLM and embedding APIs, with a vector database made from open-licensed data.',
      'Tuned retrieval, context, prompt orchestration and tool selection for accuracy, while optimizing time to first token and requests per second.',
    ],
    result: 'The container runs from CSV input to predictions, with versioned code on GitHub.',
  },
  {
    name: 'Olympic AI 2025',
    headline: 'Top 15',
    headlineNote: 'in the Northern Region, top 35 nationally',
    role: 'AI Contestant, Computer Vision Specialist',
    period: 'Sep – Dec 2025',
    challenge: 'Recognize sign language from video, with the model designed and trained inside a 6-hour limit.',
    approach: [
      'Built the video pipeline in OpenCV and NumPy, with frame sampling and normalization.',
      'Designed and trained a CRNN (CNN and LSTM) for spatio-temporal features, then tuned its hyperparameters, training strategy and optimizer.',
    ],
  },
  {
    name: 'FPT Hackathon 2025',
    headline: 'Top 3',
    headlineNote: 'in the Group A qualifiers, regional round',
    role: 'AI Engineer and Algorithm Developer',
    period: 'May – Sep 2025',
    challenge: 'Chip AI, Logistic on Edge: drive an autonomous robot through multi-objective tasks in real time.',
    approach: [
      'Wrote shortest-path navigation on a JSON-based map, and control logic driven by live sign recognition.',
      'Built vision modules that read information signs and traffic signs, and tied control, vision and server together over a REST API.',
    ],
  },
];

export const RESEARCH = {
  aim: 'I want to build AI agents that can act on real physical systems and show why their decisions should be trusted.',
  overview:
    'To get there, I combine language models with tools, simulation and verified evidence, so that a decision can be tested before anyone acts on it. Today I study this in buildings and digital twins. In the long run, I hope to extend it to robotics and other embodied systems.',
};

export const HONORS: Honor[] = [
  { medal: 'gold', mark: 'Gold Medal', title: 'FPT Olympic AI 2026', detail: 'Top 1, FPT University' },
  { medal: 'silver', mark: 'Silver Medal', title: 'F Talent Code 2026', detail: 'Top 2, FPT University. First solve on problems B and L' },
  { medal: 'bronze', mark: 'Bronze Medal', title: 'Olympic AI 2025', detail: 'Top 35 nationally, regional round' },
  { medal: 'bronze', mark: 'Bronze Medal', title: 'Olympic AI 2025', detail: 'Top 15, Northern Region qualifiers' },
  { mark: 'Promising Award', title: 'FPT Hackathon 2025', detail: 'National final. Third prize in the Group A qualifiers' },
  { mark: 'Top 7', title: 'F Talent Code 2025', detail: 'FPT University. First solve on problem F' },
  { mark: 'Top 5', title: 'F Talent Code 2024', detail: 'FPT University' },
  { mark: 'Top 7', title: 'FPTU Math Olympiad 2023', detail: 'Mathematical Analysis' },
  {
    mark: '8 terms',
    title: 'Semester Honors, FPT University',
    detail: 'Spring, Summer and Fall 2024. Spring and Summer 2025. Spring, Summer and Fall 2026',
  },
  {
    mark: '9 years',
    title: 'Provincial Math Team',
    detail: 'Member for nine consecutive years, from elementary to high school',
  },
];
