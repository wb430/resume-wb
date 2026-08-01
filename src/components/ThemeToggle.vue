<template>
    <button 
    @click="toggleTheme"
    class="fixed top-4 right-4 z-50 w-11 h-11 rounded-full bg-white dark:bg-slate-800 shadow-lg flex
    items-center justify-center transition-all duration-300 hover:scale-110"
    aria-label="切换主题"
    :title="isDark ? '切换到亮色模式':'切换到暗色模式'"
    >
     <svg v-if="isDark" class="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
      <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 
      0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 
      1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 
      1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"/>
    </svg>
    <svg v-else class="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
    </svg>
    </button>
</template>
<script setup>
import { ref,onMounted } from 'vue'

const isDark = ref(false)

const toggleTheme = ()=>{
    isDark.value = !isDark.value
    document.documentElement.dataset.theme = isDark.value ? 'dark' : 'light'
    localStorage.setItem('theme',isDark.value ? 'dark' : 'light')
}

onMounted(()=>{
    const saved = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme:dark)').matches
    if(saved === 'dark' || (!saved && prefersDark)){
        isDark.value = true
        document.documentElement.dataset.theme = 'dark'
    }
})
</script>