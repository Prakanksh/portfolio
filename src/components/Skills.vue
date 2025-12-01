<script setup>
const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    color: 'pink',
    skills: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3/SCSS', level: 90 },
      { name: 'JavaScript', level: 92 },
      { name: 'Vue.js', level: 88 },
      { name: 'Angular', level: 85 },
      { name: 'Responsive Design', level: 90 },
      { name: 'ApexCharts', level: 80 },
      { name: 'Dark Mode Design', level: 95 }
    ]
  },
  {
    title: 'Backend',
    icon: '⚙️',
    color: 'purple',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'PHP', level: 75 },
      { name: 'REST APIs', level: 88 },
      { name: 'SQL', level: 82 },
      { name: 'MongoDB', level: 80 },
      { name: 'JWT Auth', level: 85 },
      { name: 'Socket.io', level: 75 },
      { name: 'GCP (Basics)', level: 65 }
    ]
  },
  {
    title: 'Tools & Workflow',
    icon: '🛠️',
    color: 'blue',
    skills: [
      { name: 'Git/GitHub', level: 88 },
      { name: 'VS Code/Cursor', level: 95 },
      { name: 'Postman', level: 85 },
      { name: 'Ionic Framework', level: 78 },
      { name: 'Vite/Webpack', level: 80 },
      { name: 'npm/yarn', level: 88 },
      { name: 'Chrome DevTools', level: 90 },
      { name: 'Linux/CLI', level: 75 }
    ]
  }
]

const softSkills = [
  { name: 'Discipline', icon: '🎯', description: 'Structured approach to work and life' },
  { name: 'Consistency', icon: '📈', description: 'Steady progress through daily habits' },
  { name: 'Communication', icon: '💬', description: 'Clear and effective collaboration' },
  { name: 'Fast Learner', icon: '🚀', description: 'Quick to adapt and master new tech' },
  { name: 'Problem Solving', icon: '🧩', description: 'Analytical and creative solutions' },
  { name: 'Work-Life Balance', icon: '⚖️', description: 'Sustainable productivity mindset' }
]

const getColorClasses = (color) => {
  const colors = {
    pink: {
      bg: 'bg-accent-pink/10',
      border: 'border-accent-pink/30',
      text: 'text-accent-pink',
      bar: 'bg-gradient-to-r from-accent-pink to-accent-pinkLight'
    },
    purple: {
      bg: 'bg-accent-purple/10',
      border: 'border-accent-purple/30',
      text: 'text-accent-purple',
      bar: 'bg-gradient-to-r from-accent-purple to-accent-purpleLight'
    },
    blue: {
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/30',
      text: 'text-blue-400',
      bar: 'bg-gradient-to-r from-blue-500 to-blue-400'
    }
  }
  return colors[color] || colors.pink
}
</script>

<template>
  <section id="skills" class="section-padding relative overflow-hidden bg-dark-900/30">
    <!-- Background pattern -->
    <div class="absolute inset-0 opacity-[0.02]"
         style="background-image: radial-gradient(circle at 1px 1px, white 1px, transparent 1px);
                background-size: 40px 40px;">
    </div>

    <div class="section-container relative">
      <!-- Section header -->
      <div class="text-center mb-16 reveal">
        <span class="inline-block px-4 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-sm font-medium mb-4">
          Skills & Expertise
        </span>
        <h2 class="section-title">
          Technologies I <span class="gradient-text">Work With</span>
        </h2>
        <p class="section-subtitle mx-auto">
          A comprehensive toolkit for building modern, scalable web applications from frontend to backend.
        </p>
      </div>

      <!-- Technical Skills Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        <div
          v-for="(category, index) in skillCategories"
          :key="category.title"
          class="glass-card p-6 reveal-scale"
          :style="{ animationDelay: `${index * 100}ms` }"
        >
          <!-- Category header -->
          <div class="flex items-center gap-3 mb-6">
            <span 
              class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              :class="getColorClasses(category.color).bg"
            >
              {{ category.icon }}
            </span>
            <h3 class="text-xl font-display font-semibold text-white">{{ category.title }}</h3>
          </div>

          <!-- Skills list -->
          <div class="space-y-4">
            <div 
              v-for="skill in category.skills" 
              :key="skill.name"
              class="group"
            >
              <div class="flex items-center justify-between mb-1.5">
                <span class="text-dark-300 text-sm font-medium group-hover:text-white transition-colors">
                  {{ skill.name }}
                </span>
                <span class="text-dark-500 text-xs font-mono">{{ skill.level }}%</span>
              </div>
              <div class="h-1.5 bg-dark-800 rounded-full overflow-hidden">
                <div 
                  class="h-full rounded-full transition-all duration-1000 ease-out"
                  :class="getColorClasses(category.color).bar"
                  :style="{ width: `${skill.level}%` }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Soft Skills -->
      <div class="reveal">
        <div class="text-center mb-8">
          <h3 class="text-2xl font-display font-semibold text-white mb-2">
            Soft Skills & <span class="text-accent-pink">Mindset</span>
          </h3>
          <p class="text-dark-400 text-sm">
            Beyond technical expertise, these qualities drive my work
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div
            v-for="(skill, index) in softSkills"
            :key="skill.name"
            class="group text-center p-4 rounded-xl bg-dark-900/50 border border-dark-800/50 
                   hover:border-accent-pink/30 hover:bg-dark-800/30 transition-all duration-300"
            :style="{ animationDelay: `${index * 50}ms` }"
          >
            <span class="text-3xl mb-3 block group-hover:scale-110 transition-transform">
              {{ skill.icon }}
            </span>
            <h4 class="text-white font-medium text-sm mb-1">{{ skill.name }}</h4>
            <p class="text-dark-500 text-xs leading-relaxed">{{ skill.description }}</p>
          </div>
        </div>
      </div>

      <!-- Tech stack visual -->
      <div class="mt-16 reveal">
        <div class="glass-card p-6 md:p-8">
          <div class="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <!-- Tech logos/badges -->
            <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 transition-colors">
              <svg class="w-6 h-6 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
              </svg>
              <span class="text-dark-300 text-sm font-medium">JavaScript</span>
            </div>
            
            <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 transition-colors">
              <svg class="w-6 h-6 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 22.525H0l12-21.05 12 21.05z"/>
              </svg>
              <span class="text-dark-300 text-sm font-medium">Vue.js</span>
            </div>

            <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 transition-colors">
              <svg class="w-6 h-6 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.931 12.645h4.138l-2.07-4.908m0-7.737L.68 3.982l1.726 14.771L12 24l9.596-5.242L23.32 3.984 11.999.001zm7.064 18.31h-2.638l-1.422-3.503H8.996l-1.422 3.504h-2.64L12 2.65z"/>
              </svg>
              <span class="text-dark-300 text-sm font-medium">Angular</span>
            </div>

            <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 transition-colors">
              <svg class="w-6 h-6 text-green-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z"/>
              </svg>
              <span class="text-dark-300 text-sm font-medium">Node.js</span>
            </div>

            <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 transition-colors">
              <svg class="w-6 h-6 text-indigo-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zm-1.945 6.47L6.6 8.323h2.253c.876 0 1.478.178 1.805.534.329.355.407.916.236 1.681-.116.533-.305.972-.565 1.317-.259.346-.582.6-.969.762-.387.16-.911.24-1.573.24h-.982l-.364 1.82H5.065zM12.627 8.323h1.3l-.327 1.676c.38-.555.778-.942 1.193-1.16.414-.22.88-.328 1.397-.328h.112c.014 0 .028.001.041.003l-.309 1.617a2.893 2.893 0 00-.132-.012 2.266 2.266 0 00-.15-.006c-.543 0-1.005.152-1.385.457-.38.304-.651.75-.812 1.338l-.493 2.415h-1.308l.873-4M16.95 12.26c-.14.704-.036 1.187.309 1.448.345.261.896.392 1.652.392.757 0 1.352-.13 1.786-.392.435-.261.73-.744.887-1.448.156-.704.067-1.187-.269-1.448-.336-.26-.88-.391-1.633-.391-.752 0-1.348.13-1.787.391-.44.26-.788.744-.945 1.448zm3.928-2.594c.764.44 1.127 1.152.976 2.133-.076.492-.245.922-.507 1.29a2.79 2.79 0 01-.98.848c-.4.21-.832.356-1.296.44-.464.082-1.04.124-1.73.124-.688 0-1.227-.042-1.617-.124a2.88 2.88 0 01-1.092-.44c-.308-.21-.521-.488-.64-.835-.12-.345-.137-.74-.052-1.186.076-.49.245-.922.507-1.29a2.78 2.78 0 01.98-.848c.4-.21.832-.357 1.296-.44a9.64 9.64 0 011.728-.124c.69 0 1.228.042 1.619.124.39.083.712.212.965.39.254.178.442.383.565.617l.078.221z"/>
              </svg>
              <span class="text-dark-300 text-sm font-medium">PHP</span>
            </div>

            <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 transition-colors">
              <svg class="w-6 h-6 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.136.326A11.987 11.987 0 000 12.143a11.987 11.987 0 0012.136 11.817A11.987 11.987 0 0024 12.143 11.987 11.987 0 0012.136.326zm5.237 16.306h-2.63v-4.683h-5.485v4.683h-2.63V7.225h2.63v4.342h5.486V7.225h2.629v9.407z"/>
              </svg>
              <span class="text-dark-300 text-sm font-medium">SQL</span>
            </div>

            <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 transition-colors">
              <svg class="w-6 h-6 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"/>
              </svg>
              <span class="text-dark-300 text-sm font-medium">MongoDB</span>
            </div>

            <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 transition-colors">
              <svg class="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 1.846c5.595 0 10.154 4.559 10.154 10.154 0 5.595-4.559 10.154-10.154 10.154-5.595 0-10.154-4.559-10.154-10.154C1.846 6.405 6.405 1.846 12 1.846zm-.001 2.77a7.384 7.384 0 100 14.769 7.384 7.384 0 000-14.77zM12 6.923a5.077 5.077 0 110 10.154 5.077 5.077 0 010-10.154z"/>
              </svg>
              <span class="text-dark-300 text-sm font-medium">Ionic</span>
            </div>

            <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 transition-colors">
              <svg class="w-6 h-6 text-orange-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
              </svg>
              <span class="text-dark-300 text-sm font-medium">JWT Auth</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

