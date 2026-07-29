<template>
    <span class="typewriter-wrapper">
        <span>{{ displayText }}</span>
        <span class="cursor" :class="{ blink:showCursor}">|</span>
    </span>
</template>

<script setup>
    import { ref,onMounted,onUnmounted,watch } from 'vue'

    const props = defineProps({
        text:{ type: String, required: true},
        speed:{ type: Number, default:80},
        delay:{ type: Number , default:0},
        loop:{ type: Boolean, default:false},
        loopDelay:{type: Number , default:1500},
    })

    const displayText = ref('')
    const showCursor = ref(true)
    let timer = null

    const animate = ()=>{
        if(displayText.value.length < props.text.length){
            displayText.value += props.text.charAt(displayText.value.length)
            timer = setTimeout(animate,props.speed)
        }else if(props.loop){
            timer = setTimeout(()=>{
                displayText.value = ''
                animate()
            },props.loopDelay)
        }
    }

    onMounted(()=>{
        if(props.delay>0){
            timer = setTimeout(animate,props.delay)
        }else{
            animate()
        }
    })

    onUnmounted(()=> clearTimeout(timer))
</script>

<style scoped>
.cursor{
    color:#2563eb;
    font-weight:700;
}
.cursor.blink{
    animation:blink 0.8s step-end infinite;
}

@keyframes blink{
    50%{
        opacity: 0;
    }
}
</style>