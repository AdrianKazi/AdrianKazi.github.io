// Portfolio data. To add a project, append an object to PROJECTS.
// section: "engineering" (working systems) or "science" (experiments and findings).
// Only public repositories belong here.

window.PROFILE = {
  name: "Adrian Kazi",
  login: "AdrianKazi",
  bio: "Deep learning, reinforcement learning, LLM internals and representation learning. I build the systems and run the experiments that explain them.",
  education: [
    "Georgia Tech, M.S. Computer Science (expected 2027)",
    "Warsaw School of Economics (SGH), B.Sc. Quantitative Methods & Information Systems",
    "Warsaw School of Economics (SGH), B.Sc. Finance & Accounting",
  ],
  github: "https://github.com/AdrianKazi",
  linkedin: "https://www.linkedin.com/in/adrian-kazi-29135a193/",
};

window.SECTIONS = [
  { id: "engineering", name: "Engineering", blurb: "Working systems: models trained end to end, pipelines, environments and deployed apps." },
  { id: "science", name: "Science", blurb: "Experiments that explain how models learn and fail: ablations, analyses and write-ups." },
];

const GH = "https://github.com/AdrianKazi/";

window.PROJECTS = [
  // ---------- Engineering ----------
  {
    section: "engineering", featured: true,
    title: "Vision Transformer from Scratch",
    repo: GH + "ViT",
    extra: { label: "Weights", url: "https://huggingface.co/AdrianSK/vit-b16-in21k-cifar100" },
    desc: "Paper-faithful PyTorch reimplementation of ViT (Dosovitskiy et al., 2021). Official ImageNet-21k ViT-B/16 weights loaded 1:1 (verified against timm in tests) and fine-tuned to 91.3% top-1 on CIFAR-100. Training from scratch reproduces the paper's small-data overfitting finding. Gradio demo and Hugging Face export.",
    tech: ["PyTorch", "timm", "Gradio", "Hugging Face"], lang: "Python", year: 2026,
  },
  {
    section: "engineering", featured: true,
    title: "AWS DeepRacer PPO Agent",
    repo: GH + "AWS-DeepRacer-PPO-Agent-Full",
    paper: GH + "AWS-DeepRacer-PPO-Agent-Full/blob/main/AWS_DeepRacer_PPO_Agent_Architecture_and_Training.pdf",
    desc: "Custom PPO agent driving from raw front-camera input, with its own Gym adapter, Docker setup and configs. Converged to five consecutive clean laps on reInvent2019_wide. The report covers the CNN, reward shaping, training dynamics and failure cases on harder tracks.",
    tech: ["PPO", "PyTorch", "Docker", "AWS DeepRacer"], lang: "Python", year: 2025,
  },
  {
    section: "engineering",
    title: "Bayesian Submarine Search",
    repo: GH + "Bayesian-Search-and-Robotics-Locating-a-Lost-Submarine",
    demo: "https://robotics-bayesian-submarine-search.vercel.app",
    desc: "A search robot locates a lost submarine by Bayesian updates over acoustic signals, re-planning its path as its belief map changes. Shipped as an interactive web simulation.",
    tech: ["Bayesian Inference", "NumPy", "Vercel"], lang: "Jupyter Notebook", year: 2024,
  },
  {
    section: "engineering",
    title: "Fraud Rank",
    repo: GH + "Fraud-Rank-App",
    demo: "https://fraud-rank.streamlit.app",
    desc: "Streamlit app that ranks bank customers for AML investigation. Heuristics for card theft, push-payment scams and money mules turn transactions into behavioural variables; per-customer Prophet and Isolation Forest models score how far each period departs from that customer's own normal. Started as my SGH thesis; the live app may need a minute to wake up.",
    tech: ["Prophet", "Isolation Forest", "Streamlit", "pandas"], lang: "Python", year: 2024, years: "2022–2024",
  },
  {
    section: "engineering",
    title: "Slingerr",
    slug: "Slingerr",
    demo: "https://www.slingerr.com",
    demoLabel: "Live app",
    desc: "Web app for finding people to join projects. Built and shipped with a small team; React front end. Live at slingerr.com.",
    tech: ["React", "JavaScript"], lang: "JavaScript", year: 2024, years: "2023–2024",
  },
  {
    section: "engineering",
    title: "Neural Heart Disease Classifier",
    repo: GH + "Neural_Heart_Disease_Classifier",
    desc: "Complete supervised workflow in PyTorch on clinical data: preprocessing, scaling, network design, K-fold cross-validation and ROC-AUC evaluation.",
    tech: ["PyTorch", "scikit-learn"], lang: "Jupyter Notebook", year: 2025,
  },

  // ---------- Science ----------
  {
    section: "science", featured: true,
    title: "Video-to-Policy: Learning Control from Expert Videos",
    repo: GH + "Video-to-Policy-Model",
    paper: GH + "Video-to-Policy-Model/blob/main/Learning%20Control%20Policies%20from%20Expert%20Videos.pdf",
    desc: "Can real control actions be recovered from video alone? Frames are encoded into latents, video-implied latent deltas are matched against how real LunarLander actions move the same space, and an action search picks the best match. Every component beat its baseline; closed-loop control did not, and the write-up diagnoses why.",
    tech: ["PyTorch", "Gymnasium", "Autoencoder", "LSTM"], lang: "Jupyter Notebook", year: 2026,
  },
  {
    section: "science", featured: true,
    title: "GPT Deconstruction",
    repo: GH + "GPT_Deconstruction",
    desc: "A GPT built step by step from one attention head to GPT-2 scale (12 blocks, 768-d, 1,024 context), with tensor-level checks and plots of the residual stream, attention and block-to-block representation change at every step. Verified against pretrained GPT-2 weights.",
    tech: ["PyTorch", "GPT-2", "Transformers"], lang: "Jupyter Notebook", year: 2026,
  },
  {
    section: "science", featured: true,
    title: "LLMs in PyTorch",
    repo: GH + "LLMs-PyTorch",
    desc: "61 notebooks on the full LLM stack: tokenization and BPE, embeddings, a GPT built up block by block, pretraining on FineWeb (initialization, dropout, numerical scaling), fine-tuning (learning rates, freezing, PEFT, clipping, schedulers) and instruction tuning of GPT-2. Based on Mike X Cohen's LLM course.",
    tech: ["PyTorch", "GPT-2", "BERT", "FineWeb"], lang: "Jupyter Notebook", year: 2026, years: "2025–2026",
  },
  {
    section: "science", featured: true,
    title: "Deep Learning in PyTorch",
    repo: GH + "DeepLearning-PyTorch",
    desc: "70 notebooks of experiments on how networks learn, generalize and fail: gradient descent and ANNs from scratch, regularization, metaparameters (batch size, normalization, activations, losses, optimizers, LR decay), weight initialization, autoencoders, CNNs, transfer learning and RNN/LSTM/GRU, plus 7 projects. Based on Mike X Cohen's deep learning course.",
    tech: ["PyTorch", "CNN", "Autoencoders", "RNN"], lang: "Jupyter Notebook", year: 2025, years: "2025–2026",
  },
  {
    section: "science", featured: true,
    title: "LeVJEPA & SIGReg, Visually",
    repo: GH + "LeVJEPA-SigReg-Demo",
    extra: { label: "Open in Colab", url: "https://colab.research.google.com/github/AdrianKazi/LeVJEPA-SigReg-Demo/blob/main/LeVJEPA_SigReg_Demo.ipynb" },
    desc: "From-scratch visual walkthrough of LeVJEPA's collapse-free objective: why invariance-only training collapses, and how SIGReg prevents it using characteristic functions of random projections.",
    tech: ["PyTorch", "JEPA", "Self-Supervised"], lang: "Jupyter Notebook", year: 2026,
  },
  {
    section: "science", featured: true,
    title: "RNN Memory Ablation",
    repo: GH + "RNN-Implementation-and-Memory-Ablation",
    desc: "From-scratch RNN with controlled latent-state ablations, testing when a hidden state becomes real temporal memory and when it collapses without recurrence.",
    tech: ["PyTorch", "RNN"], lang: "Jupyter Notebook", year: 2026,
  },
  {
    section: "science",
    title: "DDPG vs TD3 on LunarLander",
    repo: GH + "DDPG-and-TD3-for-LunarLander-Env",
    desc: "Empirical stability study of DDPG and TD3 in continuous control: critic overestimation, actor-critic update dynamics, training collapse and hyperparameter sensitivity.",
    tech: ["PyTorch", "Gymnasium", "Actor-Critic"], lang: "Python", year: 2025,
  },
  {
    section: "science",
    title: "RL for Traffic Signal Control",
    repo: GH + "Reinforcement-Learning-Traffic-and-Robot-Control",
    desc: "Q-learning, SARSA and dynamic programming on a stochastic traffic intersection: how learning paradigm, reward shaping and terminal conditions change agent behaviour and stability.",
    tech: ["Gymnasium", "Q-Learning", "SARSA", "MLflow"], lang: "Python", year: 2025,
  },
  {
    section: "science",
    title: "Probabilistic AI Foundations",
    repo: GH + "Probability-AI-Foundations",
    desc: "Bayesian inference, KL divergence, the ELBO and variational inference derived from first principles, then implemented in PyTorch.",
    tech: ["PyTorch", "Variational Inference", "Bayesian"], lang: "Jupyter Notebook", year: 2025,
  },
  {
    section: "science",
    title: "Positional Embeddings in GPT-2",
    repo: GH + "Positional-Embeddings",
    desc: "Visual and algebraic look at GPT-2's positional embeddings: how to read the rows and columns of the WPE matrix and how its dimensions combine into position signals.",
    tech: ["PyTorch", "GPT-2"], lang: "Jupyter Notebook", year: 2026,
  },
  {
    section: "science",
    title: "Transformer + KL Divergence for Trading",
    repo: GH + "Transformer-KL-Divergence-for-Trading",
    desc: "Small experiment: a custom Transformer trained with a KL-divergence objective to predict the distribution of winning assets from historical ETF returns.",
    tech: ["PyTorch", "Transformer"], lang: "Jupyter Notebook", year: 2026,
  },
  {
    section: "science",
    title: "Attention: Intuition & Implementation",
    repo: GH + "Attention_Mechanism_Intuition_and_Implementation",
    desc: "Self-attention built up from intuition to a working implementation.",
    tech: ["PyTorch", "Attention"], lang: "Jupyter Notebook", year: 2026,
  },
];
