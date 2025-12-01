<script setup>
const resumeSections = [
  {
    title: 'Professional Summary',
    icon: '📋',
    content: 'Full-Stack Developer with 2+ years of experience building fintech applications and scalable web solutions. Proficient in JavaScript, Vue.js, Angular, Node.js, and database technologies. Known for clean code, disciplined work ethic, and continuous learning mindset.'
  },
  {
    title: 'Core Competencies',
    icon: '⚡',
    items: [
      'Full-Stack Web Development',
      'Frontend Architecture (Vue.js, Angular)',
      'Backend Development (Node.js, PHP)',
      'Database Design (SQL, MongoDB)',
      'RESTful API Development',
      'Authentication & Security (JWT)',
      'Responsive UI/UX Design',
      'Cloud Services (GCP basics)'
    ]
  },
  {
    title: 'Key Achievements',
    icon: '🏆',
    achievements: [
      'Built and deployed a complete fintech lending mobile application serving thousands of users',
      'Developed a personal finance dashboard with advanced data visualization features',
      'Implemented secure authentication systems with JWT and role-based access control',
      'Delivered client-facing solutions with SQL/MongoDB query optimization'
    ]
  }
]
</script>

<template>
  <section id="resume" class="section-padding relative overflow-hidden bg-dark-900/30">
    <!-- Background pattern -->
    <div class="absolute inset-0 opacity-[0.015]"
         style="background-image: linear-gradient(45deg, white 1px, transparent 1px),
                linear-gradient(-45deg, white 1px, transparent 1px);
                background-size: 60px 60px;">
    </div>

    <div class="section-container relative">
      <!-- Section header -->
      <div class="text-center mb-16 reveal">
        <span class="inline-block px-4 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-sm font-medium mb-4">
          Resume
        </span>
        <h2 class="section-title">
          My Professional <span class="gradient-text">Summary</span>
        </h2>
        <p class="section-subtitle mx-auto">
          A comprehensive overview of my skills, experience, and achievements in software development.
        </p>
      </div>

      <!-- Resume preview card -->
      <div class="max-w-4xl mx-auto">
        <div class="glass-card p-8 md:p-12 glow-purple reveal">
          <!-- Header -->
          <div class="text-center mb-10 pb-8 border-b border-dark-700/50">
            <h3 class="text-3xl md:text-4xl font-display font-bold text-white mb-2">Prakanksha</h3>
            <p class="text-accent-pink text-lg font-medium mb-4">Full-Stack Developer</p>
            <div class="flex flex-wrap items-center justify-center gap-4 text-sm text-dark-400">
              <span class="flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                India
              </span>
              <span class="flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Available for opportunities
              </span>
            </div>
          </div>

          <!-- Resume sections -->
          <div class="space-y-8">
            <!-- Professional Summary -->
            <div>
              <h4 class="flex items-center gap-2 text-lg font-display font-semibold text-white mb-4">
                <span class="text-xl">{{ resumeSections[0].icon }}</span>
                {{ resumeSections[0].title }}
              </h4>
              <p class="text-dark-300 leading-relaxed">{{ resumeSections[0].content }}</p>
            </div>

            <!-- Core Competencies -->
            <div>
              <h4 class="flex items-center gap-2 text-lg font-display font-semibold text-white mb-4">
                <span class="text-xl">{{ resumeSections[1].icon }}</span>
                {{ resumeSections[1].title }}
              </h4>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                <span 
                  v-for="item in resumeSections[1].items" 
                  :key="item"
                  class="px-3 py-2 text-sm text-dark-300 bg-dark-800/50 rounded-lg text-center"
                >
                  {{ item }}
                </span>
              </div>
            </div>

            <!-- Key Achievements -->
            <div>
              <h4 class="flex items-center gap-2 text-lg font-display font-semibold text-white mb-4">
                <span class="text-xl">{{ resumeSections[2].icon }}</span>
                {{ resumeSections[2].title }}
              </h4>
              <ul class="space-y-3">
                <li 
                  v-for="achievement in resumeSections[2].achievements" 
                  :key="achievement"
                  class="flex items-start gap-3 text-dark-300"
                >
                  <svg class="w-5 h-5 text-accent-pink mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                  {{ achievement }}
                </li>
              </ul>
            </div>
          </div>

          <!-- Download button -->
          <div class="mt-10 pt-8 border-t border-dark-700/50 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="/resume.pdf" 
              download="Prakanksha_Resume.pdf"
              class="btn-primary"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              Download Resume (PDF)
            </a>
            <span class="text-dark-500 text-sm">Last updated: December 2024</span>
          </div>
        </div>
      </div>

      <!-- Quick stats -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 reveal">
        <div class="text-center p-6 rounded-xl bg-dark-900/50 border border-dark-800/50">
          <div class="text-3xl font-display font-bold text-accent-pink mb-1">2+</div>
          <div class="text-dark-400 text-sm">Years Experience</div>
        </div>
        <div class="text-center p-6 rounded-xl bg-dark-900/50 border border-dark-800/50">
          <div class="text-3xl font-display font-bold text-accent-purple mb-1">10+</div>
          <div class="text-dark-400 text-sm">Technologies</div>
        </div>
        <div class="text-center p-6 rounded-xl bg-dark-900/50 border border-dark-800/50">
          <div class="text-3xl font-display font-bold text-accent-pink mb-1">5+</div>
          <div class="text-dark-400 text-sm">Projects Delivered</div>
        </div>
        <div class="text-center p-6 rounded-xl bg-dark-900/50 border border-dark-800/50">
          <div class="text-3xl font-display font-bold text-accent-purple mb-1">B.Tech</div>
          <div class="text-dark-400 text-sm">Engineering Degree</div>
        </div>
      </div>
    </div>
  </section>
</template>

