<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)
const submitStatus = ref(null) // 'success' | 'error' | null

const handleSubmit = async () => {
  isSubmitting.value = true
  submitStatus.value = null
  
  // Simulate form submission (replace with actual API call)
  try {
    await new Promise(resolve => setTimeout(resolve, 1500))
    submitStatus.value = 'success'
    form.value = { name: '', email: '', message: '' }
  } catch (error) {
    submitStatus.value = 'error'
  } finally {
    isSubmitting.value = false
  }
}

const socialLinks = [
  {
    name: 'Email',
    icon: 'email',
    href: 'mailto:prakanksha@example.com',
    label: 'prakanksha@example.com'
  },
  {
    name: 'GitHub',
    icon: 'github',
    href: 'https://github.com/prakanksha',
    label: 'github.com/prakanksha'
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    href: 'https://linkedin.com/in/prakanksha',
    label: 'linkedin.com/in/prakanksha'
  }
]

const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House"
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson"
  }
]

// Random quote selection
const currentQuote = quotes[Math.floor(Math.random() * quotes.length)]
</script>

<template>
  <section id="contact" class="section-padding relative overflow-hidden">
    <!-- Background decoration -->
    <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-pink/5 rounded-full blur-3xl"></div>

    <div class="section-container relative">
      <!-- Section header -->
      <div class="text-center mb-16 reveal">
        <span class="inline-block px-4 py-1.5 rounded-full bg-accent-pink/10 text-accent-pink text-sm font-medium mb-4">
          Get In Touch
        </span>
        <h2 class="section-title">
          Let's Work <span class="gradient-text">Together</span>
        </h2>
        <p class="section-subtitle mx-auto">
          Have a project in mind or just want to chat? I'd love to hear from you.
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
        <!-- Contact form -->
        <div class="reveal">
          <div class="glass-card p-6 md:p-8">
            <h3 class="text-xl font-display font-semibold text-white mb-6">Send a Message</h3>
            
            <form @submit.prevent="handleSubmit" class="space-y-5">
              <div>
                <label for="name" class="block text-sm font-medium text-dark-300 mb-2">Your Name</label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="John Doe"
                  class="input-field"
                />
              </div>

              <div>
                <label for="email" class="block text-sm font-medium text-dark-300 mb-2">Email Address</label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  class="input-field"
                />
              </div>

              <div>
                <label for="message" class="block text-sm font-medium text-dark-300 mb-2">Message</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  required
                  rows="5"
                  placeholder="Tell me about your project or just say hello..."
                  class="input-field resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="btn-primary w-full justify-center"
              >
                <svg v-if="isSubmitting" class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <template v-else>
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  Send Message
                </template>
              </button>

              <!-- Success/Error messages -->
              <transition
                enter-active-class="transition-all duration-300"
                enter-from-class="opacity-0 -translate-y-2"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition-all duration-200"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 -translate-y-2"
              >
                <div 
                  v-if="submitStatus === 'success'"
                  class="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm"
                >
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
                <div 
                  v-else-if="submitStatus === 'error'"
                  class="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
                >
                  ✗ Something went wrong. Please try again or email me directly.
                </div>
              </transition>
            </form>
          </div>
        </div>

        <!-- Contact info & quote -->
        <div class="space-y-8 reveal-right">
          <!-- Social links -->
          <div>
            <h3 class="text-xl font-display font-semibold text-white mb-6">Connect With Me</h3>
            <div class="space-y-4">
              <a
                v-for="link in socialLinks"
                :key="link.name"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-4 p-4 rounded-xl bg-dark-900/50 border border-dark-800/50 
                       hover:border-accent-pink/30 transition-all duration-300 group"
              >
                <!-- Email icon -->
                <div v-if="link.icon === 'email'" class="w-12 h-12 rounded-lg bg-accent-pink/10 flex items-center justify-center group-hover:bg-accent-pink/20 transition-colors">
                  <svg class="w-6 h-6 text-accent-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <!-- GitHub icon -->
                <div v-else-if="link.icon === 'github'" class="w-12 h-12 rounded-lg bg-dark-700/50 flex items-center justify-center group-hover:bg-dark-600/50 transition-colors">
                  <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </div>
                <!-- LinkedIn icon -->
                <div v-else-if="link.icon === 'linkedin'" class="w-12 h-12 rounded-lg bg-blue-600/10 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                  <svg class="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <div>
                  <div class="text-white font-medium group-hover:text-accent-pink transition-colors">{{ link.name }}</div>
                  <div class="text-dark-500 text-sm">{{ link.label }}</div>
                </div>
                <svg class="w-5 h-5 text-dark-500 ml-auto group-hover:text-accent-pink group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Quote card -->
          <div class="p-6 rounded-xl bg-gradient-to-br from-accent-pink/10 to-accent-purple/10 border border-accent-pink/20">
            <div class="flex items-start gap-4">
              <svg class="w-8 h-8 text-accent-pink flex-shrink-0 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>
              <div>
                <p class="text-dark-200 text-lg italic leading-relaxed mb-3">
                  "{{ currentQuote.text }}"
                </p>
                <p class="text-accent-pink text-sm font-medium">— {{ currentQuote.author }}</p>
              </div>
            </div>
          </div>

          <!-- Availability status -->
          <div class="flex items-center gap-3 p-4 rounded-xl bg-dark-900/50 border border-dark-800/50">
            <span class="relative flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <div>
              <p class="text-white font-medium text-sm">Currently Available</p>
              <p class="text-dark-500 text-xs">Open to full-time opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

