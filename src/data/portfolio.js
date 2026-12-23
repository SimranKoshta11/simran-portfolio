// Single source of truth: populated strictly from Simran Koshta's resume and provided profile links.

export const profile = {
  name: 'Simran Koshta',
  firstName: 'Simran',
  role: 'Computer Science Undergraduate & Software Developer',
  heroSubtitle: 'Full-Stack Systems & Deep Learning Research',
  tagline:
    'I design and build practical software systems—from dual-routing campus navigation apps to 3D medical imaging pipelines—backed by strong CS fundamentals.',
  location: 'NIT Calicut, India',
  email: 'simrankoshta20@gmail.com',
  instituteEmail: 'simran_b230707cs@nitc.ac.in',
  phone: '+91-7987089981',
  github: 'https://github.com/SimranKoshta11',
  linkedin: 'https://www.linkedin.com/', // Replace with your exact LinkedIn profile URL
  leetcode: 'https://leetcode.com/u/simran_koshta/',
  leetcodeUsername: 'simran_koshta',
  resume: '/resume.pdf',
};

export const aboutContent = {
  lead: 'Building with logic. Engineering with purpose.',
  paragraphs: [
    'I’m a Computer Science undergraduate at NIT Calicut (2023–2027), passionate about building reliable software and understanding how systems work.',
    'My experience spans full-stack and mobile development, algorithmic problem-solving, and deep learning research. As a Summer Research Intern, I work on MRI-based epilepsy detection and FCD lesion segmentation using 3D nnU-Net.',
    'I enjoy solving challenging problems, building practical projects, and creating technology that combines strong engineering with thoughtful design.',
  ],
  highlights: [
    { label: 'Degree', value: 'B.Tech CSE' },
    { label: 'Institute', value: 'NIT Calicut' },
    { label: 'CGPA', value: '8.56 / 10' },
    { label: 'Class XII', value: '96.4%' },
    { label: 'Class X', value: '97.25%' },
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: ['C', 'C++', 'Python', 'SQL', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & AI / ML',
    items: ['React.js', 'Flutter', 'PyTorch', '3D nnU-Net', 'Deep Learning (CNN)', 'Data Augmentation'],
  },
  {
    id: 'core',
    title: 'CS Core Fundamentals',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
    ],
  },
  {
    id: 'tools',
    title: 'Tools, Platforms & Design',
    items: ['Git', 'Linux', 'Windows', 'Firebase', 'GraphHopper API', 'Figma', 'Canva', 'Photoshop'],
  },
];

export const projects = [
  {
    number: '01',
    title: 'NITC Departmental Navigation System',
    date: 'Apr 2026',
    category: 'Mobile & Full-Stack · Routing',
    problem:
      'Navigating large academic buildings with separate outdoor roads and multi-floor indoor faculty cabins, halls, and labs.',
    contribution:
      'Built a dual-routing Flutter mobile app combining GraphHopper outdoor GPS with a custom A* indoor pathfinder, alongside a React.js admin portal with an interactive Graph Editor for campus nodes and real-time user reports.',
    stack: ['Flutter', 'React.js', 'Firebase', 'GraphHopper API', 'A* Algorithm'],
    github: 'https://github.com/utpalgautam/group1_DepartmentalNavigation',
    featured: true,
    visualType: 'navigation',
  },
  {
    number: '02',
    title: 'GTSRB Traffic Sign Classification',
    date: 'Oct 2025',
    category: 'Deep Learning · Computer Vision',
    problem:
      'Accurately classifying 43 distinct traffic sign classes under varied lighting, rotations, and perspective distortions.',
    contribution:
      'Developed an end-to-end PyTorch pipeline and designed a custom CNN (TrafficSignCNN) with multi-scale feature aggregation and aggressive data augmentation, achieving 98.86% test accuracy.',
    stack: ['Python', 'PyTorch', 'CNN', 'Data Augmentation'],
    github: 'https://github.com/SimranKoshta11',
    featured: false,
    visualType: 'vision',
  },
  {
    number: '03',
    title: 'code2offer — Coding Interview Prep Platform',
    date: 'Dec 2025',
    category: 'Web Development · EdTech',
    problem:
      'Organizing company-specific coding interview questions so students can filter and practice efficiently.',
    contribution:
      'Built a responsive web platform with search, sorting, and difficulty filtering for structured company-wise interview preparation.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/SimranKoshta11/interview',
    featured: false,
    visualType: 'interview',
  },
];

export const experience = [
  {
    period: 'May – July 2026',
    role: 'Summer Research Intern',
    organization: 'NIT Calicut',
    type: 'Research',
    technologies: ['Python', 'PyTorch', '3D nnU-Net', 'Medical Imaging', 'TV Regularization'],
    points: [
      'Researching MRI-based epilepsy detection and focal cortical dysplasia (FCD) lesion segmentation using 3D nnU-Net.',
      'Applied Total Variation (TV) regularization to improve spatial coherence and reduce false positives.',
      'Analyzed OpenNeuro FCD MRI data, preprocessing pipelines, segmentation performance, and model predictions.',
    ],
  },
  {
    period: '2025',
    role: 'UI/UX Tech Team Member',
    organization: 'Ragam — NITC Fest',
    type: 'Engineering & Design',
    technologies: ['UI/UX', 'Web Development'],
    points: ['Contributed to the design and development of the official Ragam fest website.'],
  },
  {
    period: '2024 – Present',
    role: 'Social Media Content Design Head',
    organization: 'HVG Club, NIT Calicut',
    type: 'Leadership & Design',
    technologies: ['Figma', 'Canva', 'Photoshop'],
    points: ['Created engaging visual and social media content using Figma, Canva, and Photoshop.'],
  },
];

export const education = [
  {
    period: '2023 – 2027',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'National Institute of Technology Calicut',
    score: 'CGPA: 8.56 / 10',
    detail: 'Core coursework in Data Structures & Algorithms, OOP, Operating Systems, DBMS, and Computer Networks.',
  },
  {
    period: '2022',
    degree: 'Higher Secondary Education (Class XII)',
    institution: 'GOVT. Pt. Lajja Shankar Jha Model H.S. Excellence School, Jabalpur',
    score: '96.4%',
    detail: 'Completed senior secondary education with distinction.',
  },
  {
    period: '2020',
    degree: 'Secondary Education (Class X)',
    institution: 'GOVT. Pt. Lajja Shankar Jha Model H.S. Excellence School, Jabalpur',
    score: '97.25%',
    detail: 'Completed secondary education with distinction.',
  },
];

export const codeSnippets = [
  {
    id: 'astar',
    filename: 'a_star_router.cpp',
    language: 'C++',
    context: 'NITC Departmental Navigation · Indoor A* Pathfinding',
    meta: [
      ['Module', 'Indoor Router'],
      ['Complexity', 'O(E log V)'],
      ['Heuristic', 'Euclidean (3D)'],
      ['Language', 'C++17'],
    ],
    lines: [
      '// Indoor A* routing between campus nodes & cabins',
      'vector<int> findIndoorPath(int start, int goal, const Graph& g) {',
      '    priority_queue<Node, vector<Node>, greater<>> pq;',
      '    unordered_map<int, double> dist;',
      '    pq.push({heuristic(start, goal), start});',
      '    dist[start] = 0.0;',
      '',
      '    while (!pq.empty()) {',
      '        auto [f, u] = pq.top(); pq.pop();',
      '        if (u == goal) return reconstructPath(u);',
      '        for (const auto& edge : g.adj(u)) {',
      '            double nextG = dist[u] + edge.weight;',
      '            if (!dist.count(edge.to) || nextG < dist[edge.to]) {',
      '                dist[edge.to] = nextG;',
      '                pq.push({nextG + heuristic(edge.to, goal), edge.to});',
      '            }',
      '        }',
      '    }',
      '    return {};',
      '}',
    ],
  },
  {
    id: 'cnn',
    filename: 'traffic_sign_cnn.py',
    language: 'Python',
    context: 'GTSRB Classification · 98.86% Test Accuracy',
    meta: [
      ['Model', 'TrafficSignCNN'],
      ['Classes', '43 Signs'],
      ['Test Accuracy', '98.86%'],
      ['Framework', 'PyTorch'],
    ],
    lines: [
      '# Multi-scale feature aggregation for GTSRB (43 classes)',
      'class TrafficSignCNN(nn.Module):',
      '    def __init__(self, num_classes=43):',
      '        super().__init__()',
      '        self.stem = ConvBlock(3, 64)',
      '        self.branch_3x3 = nn.Conv2d(64, 128, kernel_size=3, padding=1)',
      '        self.branch_5x5 = nn.Conv2d(64, 128, kernel_size=5, padding=2)',
      '        self.classifier = nn.Linear(256, num_classes)',
      '',
      '    def forward(self, x):',
      '        feat = self.stem(x)',
      '        multi = torch.cat([self.branch_3x3(feat), self.branch_5x5(feat)], dim=1)',
      '        pooled = F.adaptive_avg_pool2d(multi, 1).flatten(1)',
      '        return self.classifier(pooled)',
    ],
  },
  {
    id: 'tvloss',
    filename: 'tv_regularization.py',
    language: 'Python',
    context: 'Summer Research Intern · 3D MRI FCD Segmentation',
    meta: [
      ['Pipeline', '3D nnU-Net'],
      ['Dataset', 'OpenNeuro FCD'],
      ['Objective', 'Spatial Coherence'],
      ['Framework', 'PyTorch'],
    ],
    lines: [
      '# Total Variation regularization to reduce false positives in 3D MRI',
      'def total_variation_3d(prob_map):',
      '    dz = torch.abs(prob_map[:, :, 1:, :, :] - prob_map[:, :, :-1, :, :]).mean()',
      '    dy = torch.abs(prob_map[:, :, :, 1:, :] - prob_map[:, :, :, :-1, :]).mean()',
      '    dx = torch.abs(prob_map[:, :, :, :, 1:] - prob_map[:, :, :, :, :-1]).mean()',
      '    return dz + dy + dx',
      '',
      'def segmentation_loss(logits, target, tv_weight=0.05):',
      '    probs = torch.softmax(logits, dim=1)',
      '    return dice_ce_loss(logits, target) + tv_weight * total_variation_3d(probs)',
    ],
  },
];
