<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Projects from './components/Projects.vue'
import Resume from './components/Resume.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'

// Intersection Observer for scroll animations
const observerRef = ref(null)

onMounted(() => {
  observerRef.value = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
  )

  // Observe all elements with reveal classes
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
    observerRef.value.observe(el)
  })
})

onUnmounted(() => {
  if (observerRef.value) {
    observerRef.value.disconnect()
  }
})
</script>

<template>
  <div class="min-h-screen relative">
    <!-- Noise overlay for texture -->
    <div class="noise-overlay"></div>
    
    <!-- Background gradient orbs -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/4 -left-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl"></div>
      <div class="absolute top-3/4 -right-1/4 w-96 h-96 bg-accent-pink/10 rounded-full blur-3xl"></div>
    </div>
    
    <!-- Main content -->
    <Navbar />
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Resume />
      <Contact />
    </main>
    <Footer />
  </div>
</template>

