<template>
    <div class ="skill-bar mb-4" data-reveal>
        <div class = "flex justify-between items-center mb-1.5">
            <span class="text-sm font-medium text-dark">
                {{ label }}
            </span>
            <span class="text-xs text-primary font-semibold bg-blue-50 px-2 py-0.5 rounded">
                {{ level }}
            </span>
        </div>
        <div class="bar-track h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div class="bar-fill h-full rounded-full" :style="{width:percentage+'%'}">
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref,onMounted} from 'vue'

const props = defineProps({
    label:{type:String,default:''},
    level:{type:String,default:''},
})

const levelMap = {
    '精通' : 80,
    '熟悉' : 70,
    '基础' : 60,
    '了解' : 20,
    '未掌握' : 0,
}

const percentage = ref(0)

onMounted(()=>{
    const target = levelMap[props.level] || 50
    requestAnimationFrame(()=>{
        percentage.value = target
    })
})
</script>

<style scoped>
.bar-fill{
    background: linear-gradient(90deg,#2563eb,#7c3aed);
    transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
}
.bar-fill::after{
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg,transparent,rgba(255, 255, 255, 0.4),transparent);
    background-size: 200% 100%;
    animation: shimmer 2s linear infinite reverse;
}

@keyframes shimmer{
    0%{
        background-position: 200% 0;
    }
    100%{
        background-position: -200% 0;
    }
}
</style>