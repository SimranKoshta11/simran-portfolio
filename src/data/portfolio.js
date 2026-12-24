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
    'I’m a Computer Science undergraduate at NIT Calicut (2023–2027), focused on practical software and reliable systems.',
    'I build full-stack and mobile apps, and research MRI-based epilepsy detection and FCD segmentation with 3D nnU-Net.',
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
    problem: 'Campus routes span outdoor roads and multi-floor buildings.',
    contribution:
      'Built a Flutter app combining GraphHopper GPS with custom indoor A* routing, plus a React admin portal for campus nodes and user reports.',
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
    problem: 'Classify 43 traffic signs despite changes in lighting, rotation, and perspective.',
    contribution:
      'Built a PyTorch pipeline and multi-scale CNN with data augmentation; recorded 98.86% test accuracy.',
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
    problem: 'Company-specific interview problems are hard to organize and filter.',
    contribution:
      'Built a responsive practice platform with company-wise search, sorting, and difficulty filters.',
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
      'Researching MRI-based epilepsy detection and FCD lesion segmentation with 3D nnU-Net.',
      'Applying Total Variation regularization to improve spatial coherence and reduce false positives.',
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
    period: '2024 – 2026',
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
    detail: 'Coursework: DSA, OOP, operating systems, databases, and computer networks.',
  },
  {
    period: '2022',
    degree: 'Higher Secondary Education (Class XII)',
    institution: 'GOVT. Pt. Lajja Shankar Jha Model H.S. Excellence School, Jabalpur',
    score: '96.4%',
    detail: '',
  },
  {
    period: '2020',
    degree: 'Secondary Education (Class X)',
    institution: 'GOVT. Pt. Lajja Shankar Jha Model H.S. Excellence School, Jabalpur',
    score: '97.25%',
    detail: '',
  },
];

export const codeSnippets = [
  {
    id: 'astar',
    filename: 'a_star.cpp',
    language: 'C++',
    context: 'NITC Departmental Navigation · Indoor A* Pathfinding',
    meta: [
      ['Module', 'Indoor Router'],
      ['Complexity', 'O(E log V)'],
      ['Heuristic', 'Euclidean (3D)'],
      ['Language', 'C++17'],
    ],
    lines: [
      '// Indoor campus A* route',
      'vector<int> route(int start, int goal) {',
      '    priority_queue<Node, vector<Node>, greater<>> open;',
      '    dist[start] = 0;',
      '    open.push({h(start, goal), start});',
      '    while (!open.empty()) {',
      '        auto [score, node] = open.top();',
      '        open.pop();',
      '        if (node == goal) return path(node);',
      '        for (auto edge : graph[node]) {',
      '            auto next = dist[node] + edge.weight;',
      '            if (dist.count(edge.to) && next >= dist[edge.to])',
      '                continue;',
      '            dist[edge.to] = next;',
      '            auto priority = next + h(edge.to, goal);',
      '            open.push({priority, edge.to});',
      '        }',
      '    }',
      '    return {};',
      '}',
    ],
  },
  {
    id: 'cnn',
    filename: 'traffic_cnn.py',
    language: 'Python',
    context: 'GTSRB Classification · 98.86% Test Accuracy',
    meta: [
      ['Model', 'TrafficSignCNN'],
      ['Classes', '43 Signs'],
      ['Test Accuracy', '98.86%'],
      ['Framework', 'PyTorch'],
    ],
    lines: [
      '# Multi-scale CNN for 43 traffic-sign classes',
      'class TrafficSignCNN(nn.Module):',
      '    def __init__(self, classes=43):',
      '        super().__init__()',
      '        self.stem = ConvBlock(3, 64)',
      '        self.branch3 = nn.Conv2d(',
      '            64, 128, 3, padding=1)',
      '        self.branch5 = nn.Conv2d(',
      '            64, 128, 5, padding=2)',
      '        self.classifier = nn.Linear(256, classes)',
      '',
      '    def forward(self, x):',
      '        feat = self.stem(x)',
      '        multi = torch.cat([',
      '            self.branch3(feat), self.branch5(feat)',
      '        ], dim=1)',
      '        pooled = F.adaptive_avg_pool2d(multi, 1)',
      '        pooled = pooled.flatten(1)',
      '        return self.classifier(pooled)',
    ],
  },
  {
    id: 'tvloss',
    filename: 'tv_loss.py',
    language: 'Python',
    context: 'Summer Research Intern · 3D MRI FCD Segmentation',
    meta: [
      ['Pipeline', '3D nnU-Net'],
      ['Dataset', 'OpenNeuro FCD'],
      ['Objective', 'Spatial Coherence'],
      ['Framework', 'PyTorch'],
    ],
    lines: [
      '# Spatial smoothness for 3D MRI segmentation',
      'def total_variation_3d(prob):',
      '    depth = prob.diff(dim=2).abs().mean()',
      '    height = prob.diff(dim=3).abs().mean()',
      '    width = prob.diff(dim=4).abs().mean()',
      '    return depth + height + width',
      '',
      'def seg_loss(logits, target, weight=0.05):',
      '    probs = torch.softmax(logits, dim=1)',
      '    smooth = total_variation_3d(probs)',
      '    base = dice_ce_loss(logits, target)',
      '    return base + weight * smooth',
    ],
  },
];
