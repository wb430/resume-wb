export function useTilt(){
    const init = (el)=>{
        if(!el) return
        const MAX_TILT = 8

        el.style.transformStyle = 'preserve-3d'
        el.style.transition = 'transform 0.15s ease-out'
        el.style.willChange = 'transform'

        const handleMouseMove = (e)=>{
            const rect = el.getBoundingClientRect()
            const x = e.clientX-rect.left
            const y = e.clientY-rect.top
            const centerX = rect.width/2
            const centerY = rect.height/2
            const rotateY = ((x-centerX)/centerX)*MAX_TILT
            const rotateX = ((y-centerY)/centerY)*MAX_TILT
           
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)
            scale3d(1.02,1.02,1.02)`
            el.style.background = `radial-gradient(circle at ${x}px $[y]px ,rgba(37,99,235,0.08),
            transparent 60%), #ffffff`
        }
        
        const handleMouseLeave = ()=>{
            el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
            el.style.background = '#FFFFFF'
        }

        el.addEventListener('mousemove',handleMouseMove)
        el.addEventListener('mouseleave',handleMouseLeave)
    }
    return{ init }
}