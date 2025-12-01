<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const activeSection = ref('home')

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50

  // Update active section based on scroll position
  const sections = navLinks.map(link => document.getElementById(link.id))
  const scrollPosition = window.scrollY + 100

  sections.forEach((section, index) => {
    if (section) {
      const offsetTop = section.offsetTop
      const offsetHeight = section.offsetHeight
      if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
        activeSection.value = navLinks[index].id
      }
    }
  })
}

const scrollToSection = (id) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
    isMobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="[
      isScrolled 
        ? 'bg-dark-950/90 backdrop-blur-xl border-b border-dark-800/50 shadow-lg shadow-dark-950/50' 
        : 'bg-transparent'
    ]"
  >
    <div class="section-container">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <button
          @click="scrollToSection('home')"
          class="group flex items-center gap-2"
        >
          <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-pink to-accent-purple flex items-center justify-center
                      transition-transform duration-300 group-hover:scale-110">
            <span class="text-white font-display font-bold text-xl">P</span>
          </div>
          <span class="hidden sm:block text-xl font-display font-semibold text-white group-hover:text-accent-pink transition-colors">
            Prakanksha
          </span>
        </button>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-1">
          <button
            v-for="link in navLinks"
            :key="link.id"
            @click="scrollToSection(link.id)"
            class="relative px-4 py-2 text-sm font-medium transition-all duration-300"
            :class="[
              activeSection === link.id 
                ? 'text-accent-pink' 
                : 'text-dark-300 hover:text-white'
            ]"
          >
            {{ link.label }}
            <span
              v-if="activeSection === link.id"
              class="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent-pink rounded-full"
            ></span>
          </button>
        </div>

        <!-- CTA Button -->
        <a
          href="#contact"
          @click.prevent="scrollToSection('contact')"
          class="hidden md:inline-flex btn-primary text-sm"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>
          Hire Me
        </a>

        <!-- Mobile Menu Button -->
        <button
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden p-2 text-dark-300 hover:text-white transition-colors"
        >
          <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-4"
      >
        <div
          v-if="isMobileMenuOpen"
          class="md:hidden absolute top-full left-0 right-0 bg-dark-900/95 backdrop-blur-xl border-b border-dark-800/50"
        >
          <div class="section-container py-4 space-y-1">
            <button
              v-for="link in navLinks"
              :key="link.id"
              @click="scrollToSection(link.id)"
              class="block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300"
              :class="[
                activeSection === link.id 
                  ? 'text-accent-pink bg-accent-pink/10' 
                  : 'text-dark-300 hover:text-white hover:bg-dark-800/50'
              ]"
            >
              {{ link.label }}
            </button>
            <div class="pt-4 px-4">
              <a
                href="#contact"
                @click.prevent="scrollToSection('contact')"
                class="btn-primary w-full justify-center text-sm"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Hire Me
              </a>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>

