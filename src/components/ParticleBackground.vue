<template>
    <canvas ref = "canvasRef"
    class="fixed inset-0 -z-10 pointer-events-none">
    </canvas>
</template>

<script setup>
import { ref, onMounted,onUnmounted} from 'vue'

const props = defineProps({
    //支持外部传参 如<ParticleBackground particleCount="100" linkDistance="150" speed="0.6"articleBackground>
    particleCount:{type: Number, default:60},   //李子数量
    linkDistance:{type: Number , default: 120}, //连接距离
    speed:{type: Number , default : 0.4}, //速度
})

const canvasRef = ref(null)
let ctx = null
let particles = []
let mouse = {x:null,y:null}
let rafId = null

//粒子类
class Particle{
    constructor(w,h){
        //随机粒子位置
        this.x = Math.random()*w
        this.y = Math.random()*h
        //随机粒子速度
        this.vx = (Math.random()-0.5) * props.speed
        this.vy = (Math.random()-0.5) * props.speed
        //随机粒子大小 [1,3)
        this.size = Math.random() * 2 + 15
    }
    update(w,h){
        //跟新粒子位置
        this.x += this.vx
        this.y += this.vy
        //粒子边界碰撞后反弹为反向速度
        if(this.x < 0 || this.x >w){ this.vx *= -1}
        if(this.y < 0 || this.y >h){ this.vy *= -1}
        //鼠标交互
        if(mouse.x !==null ){
            //计算鼠标与粒子的距离
            const dx = this.x - mouse.x
            const dy = this.y - mouse.y
            const dist = Math.sqrt(dx*dx + dy*dy)
            //如果鼠标与粒子的距离小于150，就添加力到粒子速度
            //从而产生排斥的效果
            if(dist < 150){
                //设计一个力参数，距离越近，力越大
                const force = (150 - dist) / 150 * 0.02
                //根据鼠标位置，添加力到粒子速度
                this.vx += (dx / dist )*force
                this.vy += (dy / dist )*force
            }
        }
    }
    draw(){
        //绘制粒子
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI *2)
        ctx.fillStyle = 'rgba(39,99,235, 0.5)'
        ctx.fill()
    }
}
//连接粒子
const connectParticles = ( )=>{
    //遍历所有粒子
    for(let i=0;i< particles.length;i++){
        for(let j = i +1;j<particles.length;j++){
            const dx = particles[i].x - particles[j].x
            const dy = particles[i].y - particles[j].y
            const dist = Math.sqrt(dx * dx + dy*dy)
            //如果粒子距离小于连接距离，就绘制连接线
            if(dist < props.linkDistance){
                //根据距离，计算透明度
                //距离越近，透明度越大
                //距离越远，透明度越小
                const opacity = 1 - dist/props.linkDistance
                //绘制连接线
                ctx.beginPath()
                //连接线起点
                ctx.moveTo(particles[i].x, particles[i].y)
                //连接线终点
                ctx.lineTo(particles[j].x, particles[j].y)
                //连接线颜色
                ctx.strokeStyle = `rgba(37,99,235, ${opacity *0.25})`

                ctx.lineWidth = 1
                //绘制连接线
                ctx.stroke()
            }
        }
    }
}

//粒子动画
const animate = ()=>{
    
    const w = canvasRef.value.width
    const h = canvasRef.value.height
    ctx.clearRect(0,0,w,h)
    particles.forEach(p=>{
        p.update(w,h);
        p.draw()
    })
    connectParticles()
    rafId = requestAnimationFrame(animate)
}

const init = ()=>{
    const canvas=canvasRef.value
    ctx = canvas.getContext('2d')
    const w = canvas.width = window.innerWidth
    const h = canvas.height = window.innerHeight
    particles = Array.from(
        { length: props.particleCount},
        ()=> new Particle(w,h),
    )
}

const handleResize = ()=>{
    canvasRef.value.width = window.innerWidth
    canvasRef.value.height = window.innerHeight
    init()
}

const handleMouseMove = (e)=>{
    mouse.x = e.clientX
    mouse.y = e.clientY
}

const handleMouseLeave = ()=>{
    mouse.x = null
    mouse.y = null
}

onMounted(()=>{
    init()
    animate()
    window.addEventListener('resize',handleResize)
    window.addEventListener('mousemove',handleMouseMove)
    window.addEventListener('mouseleave',handleMouseLeave)
})

onUnmounted(()=>{
    cancelAnimationFrame(rafId)
    window.removeEventListener('resize',handleResize)
    window.removeEventListener('mousemove',handleMouseMove)
    window.removeEventListener('mouseleave',handleMouseLeave)
})
</script>