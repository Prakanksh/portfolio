<script setup>
const education = [
  {
    degree: 'B.Tech in Electronics, Instrumentation & Control',
    institution: 'Government Engineering College',
    university: 'Rajasthan Technical University',
    period: '2017 – 2021',
    grade: '71%',
    icon: '🎓'
  },
  {
    degree: '12th Standard (PCM)',
    institution: 'Physics, Chemistry, Mathematics',
    period: 'Senior Secondary',
    grade: '73.4%',
    icon: '📚'
  },
  {
    degree: '10th Standard',
    institution: 'M.B. International School',
    period: 'Secondary',
    grade: '10 CGPA',
    icon: '🏫'
  }
]

const experience = [
  {
    role: 'Frontend Engineer',
    company: 'Bangalore Start-up',
    period: 'May 2024 – Aug 2024',
    type: 'Full-time',
    highlights: [
      'Developed a fintech personal finance tracking dashboard',
      'Built responsive UI with Vue.js and ApexCharts',
      'Implemented data analytics and visualization components',
      'Worked with Node.js backend and GCP cloud services'
    ],
    tech: ['Vue.js', 'ApexCharts', 'Node.js', 'GCP']
  },
  {
    role: 'Associate Software Engineer',
    company: 'Synoriq',
    location: 'Jaipur',
    period: 'Dec 2021 – Jan 2024',
    type: 'Full-time',
    highlights: [
      'Built & deployed fintech lending Android application using Angular + Ionic',
      'Created backend features in Node.js with SQL & MongoDB databases',
      'Developed CRM website using PHP + Node.js',
      'Provided client support: SQL/Mongo queries, debugging, performance improvements'
    ],
    tech: ['Angular', 'Ionic', 'Node.js', 'PHP', 'SQL', 'MongoDB']
  }
]

const achievements = [
  {
    title: 'NCC C-Certificate',
    description: 'Alpha Grade holder',
    icon: '🎖️'
  }
]

const personalTraits = [
  { icon: '🧘', title: 'Daily Yoga', description: 'Maintaining mind-body balance through daily practice' },
  { icon: '📖', title: 'Lifelong Learner', description: 'DSA, courses, and continuous self-improvement' },
  { icon: '⏰', title: 'Disciplined', description: 'Structured and consistent lifestyle' },
  { icon: '🌙', title: 'Night Owl', description: 'Dark mode enthusiast, peak productivity at night' }
]
</script>

<template>
  <section id="about" class="section-padding relative overflow-hidden">
    <!-- Background decoration -->
    <div class="absolute top-0 right-0 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl"></div>
    <div class="absolute bottom-0 left-0 w-96 h-96 bg-accent-pink/5 rounded-full blur-3xl"></div>

    <div class="section-container relative">
      <!-- Section header -->
      <div class="text-center mb-16 reveal">
        <span class="inline-block px-4 py-1.5 rounded-full bg-accent-pink/10 text-accent-pink text-sm font-medium mb-4">
          About Me
        </span>
        <h2 class="section-title">
          My Journey & <span class="gradient-text">Background</span>
        </h2>
        <p class="section-subtitle mx-auto">
          A passionate full-stack developer with a strong foundation in fintech and a commitment to continuous growth.
        </p>
      </div>

      <!-- Main content grid -->
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <!-- Left column - Story & Personal -->
        <div class="space-y-8">
          <!-- Introduction -->
          <div class="reveal">
            <div class="glass-card p-6 md:p-8 glow-pink">
              <h3 class="text-xl font-display font-semibold text-white mb-4">
                Hello! 👋
              </h3>
              <p class="text-dark-300 leading-relaxed mb-4">
                I'm <span class="text-accent-pink font-medium">Prakanksha</span>, a full-stack developer with a passion for building 
                clean, maintainable products. With extensive experience in fintech, I specialize in creating 
                reliable and scalable web experiences that make a real impact.
              </p>
              <p class="text-dark-400 leading-relaxed">
                My journey in tech started with a B.Tech in Electronics, and I've since evolved into a versatile 
                developer comfortable across the entire stack — from crafting pixel-perfect UIs to designing 
                robust backend architectures.
              </p>
            </div>
          </div>

          <!-- Personal traits -->
          <div class="reveal" style="animation-delay: 200ms;">
            <h3 class="text-lg font-display font-semibold text-white mb-4 flex items-center gap-2">
              <span class="w-8 h-8 rounded-lg bg-accent-purple/20 flex items-center justify-center text-sm">✨</span>
              Beyond the Code
            </h3>
            <div class="grid grid-cols-2 gap-3">
              <div
                v-for="trait in personalTraits"
                :key="trait.title"
                class="glass-card p-4 hover:border-accent-pink/30 transition-all duration-300 group"
              >
                <span class="text-2xl mb-2 block group-hover:scale-110 transition-transform">{{ trait.icon }}</span>
                <h4 class="text-white font-medium text-sm mb-1">{{ trait.title }}</h4>
                <p class="text-dark-500 text-xs">{{ trait.description }}</p>
              </div>
            </div>
          </div>

          <!-- Personal touches -->
          <div class="reveal" style="animation-delay: 300ms;">
            <div class="flex items-center gap-4 p-4 rounded-xl bg-dark-900/30 border border-dark-800/50">
              <div class="flex items-center gap-2">
                <span class="text-2xl">🐱</span>
                <span class="text-dark-400 text-sm">Cat lover</span>
              </div>
              <div class="w-px h-6 bg-dark-700"></div>
              <div class="flex items-center gap-2">
                <span class="text-2xl">🌹</span>
                <span class="text-dark-400 text-sm">Pink roses</span>
              </div>
              <div class="w-px h-6 bg-dark-700"></div>
              <div class="flex items-center gap-2">
                <span class="text-2xl">💭</span>
                <span class="text-dark-400 text-sm">Loves quotes</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right column - Experience & Education -->
        <div class="space-y-8">
          <!-- Work Experience -->
          <div class="reveal-right">
            <h3 class="text-lg font-display font-semibold text-white mb-4 flex items-center gap-2">
              <span class="w-8 h-8 rounded-lg bg-accent-pink/20 flex items-center justify-center">
                <svg class="w-4 h-4 text-accent-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </span>
              Work Experience
            </h3>
            <div class="space-y-4">
              <div
                v-for="(job, index) in experience"
                :key="job.company"
                class="glass-card p-5 hover:border-accent-pink/30 transition-all duration-300"
              >
                <div class="flex items-start justify-between mb-3">
                  <div>
                    <h4 class="text-white font-semibold">{{ job.role }}</h4>
                    <p class="text-accent-pink text-sm">{{ job.company }} <span v-if="job.location" class="text-dark-500">• {{ job.location }}</span></p>
                  </div>
                  <span class="text-xs text-dark-500 bg-dark-800 px-2 py-1 rounded">{{ job.period }}</span>
                </div>
                <ul class="space-y-2 mb-4">
                  <li 
                    v-for="highlight in job.highlights" 
                    :key="highlight"
                    class="text-dark-400 text-sm flex items-start gap-2"
                  >
                    <svg class="w-4 h-4 text-accent-purple mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                    </svg>
                    {{ highlight }}
                  </li>
                </ul>
                <div class="flex flex-wrap gap-2">
                  <span 
                    v-for="tech in job.tech" 
                    :key="tech"
                    class="text-xs px-2 py-1 rounded bg-dark-800 text-dark-300"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Education -->
          <div class="reveal-right" style="animation-delay: 200ms;">
            <h3 class="text-lg font-display font-semibold text-white mb-4 flex items-center gap-2">
              <span class="w-8 h-8 rounded-lg bg-accent-purple/20 flex items-center justify-center">
                <svg class="w-4 h-4 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                </svg>
              </span>
              Education
            </h3>
            <div class="space-y-3">
              <div
                v-for="edu in education"
                :key="edu.degree"
                class="flex items-start gap-4 p-4 rounded-xl bg-dark-900/30 border border-dark-800/50 hover:border-dark-700 transition-colors"
              >
                <span class="text-2xl">{{ edu.icon }}</span>
                <div class="flex-1">
                  <h4 class="text-white font-medium text-sm">{{ edu.degree }}</h4>
                  <p class="text-dark-400 text-xs">{{ edu.institution }}</p>
                  <p v-if="edu.university" class="text-dark-500 text-xs">{{ edu.university }}</p>
                </div>
                <div class="text-right">
                  <span class="text-accent-pink font-mono text-sm font-medium">{{ edu.grade }}</span>
                  <p class="text-dark-500 text-xs">{{ edu.period }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Achievement -->
          <div class="reveal-right" style="animation-delay: 300ms;">
            <div class="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-accent-pink/10 to-accent-purple/10 border border-accent-pink/20">
              <span class="text-3xl">🎖️</span>
              <div>
                <h4 class="text-white font-semibold">NCC C-Certificate Holder</h4>
                <p class="text-dark-400 text-sm">Alpha Grade • National Cadet Corps</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

