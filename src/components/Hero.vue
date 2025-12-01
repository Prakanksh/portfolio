<script setup>
import { ref, onMounted } from 'vue'

const isVisible = ref(false)

const scrollToSection = (id) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true
  }, 100)
})
</script>

<template>
  <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <!-- Animated background elements -->
    <div class="absolute inset-0 pointer-events-none">
      <!-- Floating orbs -->
      <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-accent-purple/20 rounded-full blur-3xl animate-float"></div>
      <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-pink/15 rounded-full blur-3xl animate-float animation-delay-300"></div>
      
      <!-- Grid pattern -->
      <div class="absolute inset-0 opacity-[0.02]"
           style="background-image: linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), 
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px);
                  background-size: 60px 60px;">
      </div>
      
      <!-- Radial gradient overlay -->
      <div class="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-dark-950"></div>
    </div>

    <div class="section-container relative z-10 pt-20">
      <div class="max-w-4xl mx-auto text-center">
        <!-- Greeting badge -->
        <div 
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800/50 border border-dark-700/50 mb-8
                 opacity-0 animate-fade-in-down"
          :class="{ 'opacity-100': isVisible }"
        >
          <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          <span class="text-dark-300 text-sm">Available for new opportunities</span>
        </div>

        <!-- Main heading -->
        <h1 
          class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6
                 opacity-0 animate-fade-in-up"
          :class="{ 'opacity-100': isVisible }"
          style="animation-delay: 150ms;"
        >
          Hi, I'm
          <span class="gradient-text"> Prakanksha</span>
          <br />
          <span class="text-dark-300">Full-Stack Developer</span>
        </h1>

        <!-- Subtitle -->
        <p 
          class="text-lg sm:text-xl text-dark-400 max-w-2xl mx-auto mb-4
                 opacity-0 animate-fade-in-up"
          :class="{ 'opacity-100': isVisible }"
          style="animation-delay: 300ms;"
        >
          Crafting reliable and scalable web experiences with modern technologies.
        </p>

        <!-- Tech stack -->
        <p 
          class="text-sm sm:text-base text-dark-500 max-w-xl mx-auto mb-8
                 opacity-0 animate-fade-in-up"
          :class="{ 'opacity-100': isVisible }"
          style="animation-delay: 400ms;"
        >
          <span class="text-accent-pink">JavaScript</span> •
          <span class="text-accent-purple">Vue.js</span> •
          <span class="text-accent-pink">Angular</span> •
          <span class="text-accent-purple">Node.js</span> •
          <span class="text-accent-pink">PHP</span> •
          <span class="text-accent-purple">SQL/MongoDB</span>
        </p>

        <!-- Personal tagline -->
        <div 
          class="flex flex-wrap items-center justify-center gap-4 text-sm text-dark-400 mb-12
                 opacity-0 animate-fade-in-up"
          :class="{ 'opacity-100': isVisible }"
          style="animation-delay: 500ms;"
        >
          <span class="flex items-center gap-2">
            <svg class="w-4 h-4 text-accent-pink" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            Disciplined Learner
          </span>
          <span class="flex items-center gap-2">
            <svg class="w-4 h-4 text-accent-purple" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            Yoga Practitioner
          </span>
          <span class="flex items-center gap-2">
            <svg class="w-4 h-4 text-accent-pink" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            Problem Solver
          </span>
        </div>

        <!-- CTA Buttons -->
        <div 
          class="flex flex-wrap items-center justify-center gap-4
                 opacity-0 animate-fade-in-up"
          :class="{ 'opacity-100': isVisible }"
          style="animation-delay: 600ms;"
        >
          <button @click="scrollToSection('resume')" class="btn-primary">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            View Resume
          </button>
          <button @click="scrollToSection('projects')" class="btn-secondary">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
            </svg>
            View Projects
          </button>
          <button @click="scrollToSection('contact')" class="btn-ghost">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            Hire Me
          </button>
        </div>

        <!-- Scroll indicator -->
        <div 
          class="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in"
          :class="{ 'opacity-100': isVisible }"
          style="animation-delay: 1000ms;"
        >
          <button 
            @click="scrollToSection('about')"
            class="flex flex-col items-center gap-2 text-dark-500 hover:text-accent-pink transition-colors"
          >
            <span class="text-xs tracking-wider uppercase">Scroll</span>
            <svg class="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

