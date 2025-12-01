<script setup>
const projects = [
  {
    title: 'Fintech Lending App',
    company: 'Synoriq',
    description: 'A comprehensive fintech lending Android application featuring loan processing workflows, EMI calculators, and interactive user dashboards. Built with a focus on reliability and user experience.',
    tech: ['Angular', 'Ionic', 'Node.js', 'SQL', 'MongoDB'],
    features: [
      'Loan application & approval workflows',
      'EMI calculator with amortization',
      'User dashboard with loan tracking',
      'Document upload & verification',
      'Push notifications integration'
    ],
    image: '/images/project-lending.png',
    color: 'pink',
    links: {
      demo: null,
      github: null
    }
  },
  {
    title: 'Personal Finance Dashboard',
    company: 'Bangalore Start-up',
    description: 'A modern fintech personal finance tracking dashboard with beautiful data visualizations, expense analytics, and budget management features.',
    tech: ['Vue.js', 'ApexCharts', 'Node.js', 'GCP', 'REST API'],
    features: [
      'Interactive expense tracking',
      'Data analytics & visualizations',
      'Budget planning tools',
      'Responsive UI design',
      'Real-time data updates'
    ],
    image: '/images/project-finance.png',
    color: 'purple',
    links: {
      demo: null,
      github: null
    }
  },
  {
    title: 'JWT Secure Auth System',
    company: 'Personal Project',
    description: 'A robust authentication and authorization system demonstrating secure JWT implementation with protected routes, role-based access, and session management.',
    tech: ['Node.js', 'Express', 'MongoDB', 'JWT', 'bcrypt'],
    features: [
      'User registration & login',
      'JWT token generation & refresh',
      'Protected API routes',
      'Role-based authorization',
      'Secure password hashing'
    ],
    image: '/images/project-auth.png',
    color: 'blue',
    links: {
      demo: '#',
      github: '#'
    }
  },
  {
    title: 'Real-time Chat Application',
    company: 'Personal Project',
    description: 'A full-stack real-time chat application with instant messaging, user authentication, and persistent message history.',
    tech: ['Node.js', 'Socket.io', 'Express', 'MongoDB', 'Vue.js'],
    features: [
      'Real-time messaging',
      'User authentication',
      'Message persistence',
      'Online status indicators',
      'Typing indicators'
    ],
    image: '/images/project-chat.png',
    color: 'green',
    links: {
      demo: '#',
      github: '#'
    }
  },
  {
    title: 'CRM Web Platform',
    company: 'Synoriq',
    description: 'A comprehensive Customer Relationship Management system for managing client interactions, sales pipelines, and business analytics.',
    tech: ['PHP', 'Node.js', 'MySQL', 'JavaScript', 'Bootstrap'],
    features: [
      'Client management',
      'Sales pipeline tracking',
      'Task & calendar management',
      'Reporting & analytics',
      'Email integration'
    ],
    image: '/images/project-crm.png',
    color: 'orange',
    links: {
      demo: null,
      github: null
    }
  },
  {
    title: 'DSA Practice Hub',
    company: 'Personal Project',
    description: 'A collection of Data Structures and Algorithms solutions with explanations, complexity analysis, and interactive visualizations.',
    tech: ['JavaScript', 'TypeScript', 'HTML/CSS', 'Vue.js'],
    features: [
      'Algorithm implementations',
      'Complexity analysis',
      'Interactive examples',
      'Categorized problems',
      'Progress tracking'
    ],
    image: '/images/project-dsa.png',
    color: 'pink',
    links: {
      demo: '#',
      github: '#'
    }
  }
]

const getColorClasses = (color) => {
  const colors = {
    pink: { gradient: 'from-accent-pink/20 to-accent-pink/5', border: 'hover:border-accent-pink/50', tag: 'bg-accent-pink/20 text-accent-pink' },
    purple: { gradient: 'from-accent-purple/20 to-accent-purple/5', border: 'hover:border-accent-purple/50', tag: 'bg-accent-purple/20 text-accent-purple' },
    blue: { gradient: 'from-blue-500/20 to-blue-500/5', border: 'hover:border-blue-500/50', tag: 'bg-blue-500/20 text-blue-400' },
    green: { gradient: 'from-green-500/20 to-green-500/5', border: 'hover:border-green-500/50', tag: 'bg-green-500/20 text-green-400' },
    orange: { gradient: 'from-orange-500/20 to-orange-500/5', border: 'hover:border-orange-500/50', tag: 'bg-orange-500/20 text-orange-400' }
  }
  return colors[color] || colors.pink
}
</script>

<template>
  <section id="projects" class="section-padding relative overflow-hidden">
    <!-- Background decoration -->
    <div class="absolute top-1/2 left-0 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl -translate-y-1/2"></div>
    <div class="absolute top-1/4 right-0 w-80 h-80 bg-accent-pink/5 rounded-full blur-3xl"></div>

    <div class="section-container relative">
      <!-- Section header -->
      <div class="text-center mb-16 reveal">
        <span class="inline-block px-4 py-1.5 rounded-full bg-accent-pink/10 text-accent-pink text-sm font-medium mb-4">
          Featured Projects
        </span>
        <h2 class="section-title">
          Things I've <span class="gradient-text">Built</span>
        </h2>
        <p class="section-subtitle mx-auto">
          A selection of projects that showcase my skills in full-stack development, from fintech applications to real-time systems.
        </p>
      </div>

      <!-- Projects grid -->
      <div class="grid md:grid-cols-2 gap-6 lg:gap-8">
        <div
          v-for="(project, index) in projects"
          :key="project.title"
          class="group glass-card overflow-hidden transition-all duration-500 reveal-scale"
          :class="getColorClasses(project.color).border"
          :style="{ animationDelay: `${index * 100}ms` }"
        >
          <!-- Project image placeholder -->
          <div 
            class="relative h-48 overflow-hidden bg-gradient-to-br"
            :class="getColorClasses(project.color).gradient"
          >
            <!-- Placeholder pattern -->
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="text-center">
                <div class="w-16 h-16 mx-auto mb-3 rounded-xl bg-dark-800/50 flex items-center justify-center">
                  <svg class="w-8 h-8 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <span class="text-dark-500 text-xs">Project Screenshot</span>
              </div>
            </div>

            <!-- Company badge -->
            <div class="absolute top-4 left-4">
              <span 
                class="px-3 py-1 rounded-full text-xs font-medium"
                :class="getColorClasses(project.color).tag"
              >
                {{ project.company }}
              </span>
            </div>

            <!-- Hover overlay -->
            <div class="absolute inset-0 bg-dark-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
              <a 
                v-if="project.links.demo"
                :href="project.links.demo"
                class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                target="_blank"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
              </a>
              <a 
                v-if="project.links.github"
                :href="project.links.github"
                class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                target="_blank"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Project content -->
          <div class="p-6">
            <h3 class="text-xl font-display font-semibold text-white mb-2 group-hover:text-accent-pink transition-colors">
              {{ project.title }}
            </h3>
            <p class="text-dark-400 text-sm leading-relaxed mb-4">
              {{ project.description }}
            </p>

            <!-- Features -->
            <div class="mb-4">
              <ul class="space-y-1">
                <li 
                  v-for="feature in project.features.slice(0, 3)" 
                  :key="feature"
                  class="text-dark-500 text-xs flex items-center gap-2"
                >
                  <svg class="w-3 h-3 text-accent-purple" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  {{ feature }}
                </li>
              </ul>
            </div>

            <!-- Tech stack -->
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="tech in project.tech" 
                :key="tech"
                class="text-xs px-2 py-1 rounded bg-dark-800 text-dark-300"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- View more -->
      <div class="text-center mt-12 reveal">
        <a 
          href="https://github.com/prakanksha" 
          target="_blank"
          class="btn-secondary"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          View More on GitHub
        </a>
      </div>
    </div>
  </section>
</template>

