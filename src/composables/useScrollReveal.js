import { onMounted,onUnmounted} from 'vue'

export function useScrollReveal(options = {}){
    const {
        threshold = 0.15,
        rootMargin = '0px 0px -60px 0px',
        staggerDelay = 80,
        selector = '[data-reveal]',
    } = options

    let observer = null
    

    const setup= ()=>{
        if(observer) return
        observer = new IntersectionObserver((entries)=>{
            entries.forEach((entry)=>{ 
                const el = entry.target
                const delay = Number(el.dataset.delay || 0)
                if(entry.isIntersecting){
                    setTimeout(()=>{
                        el.style.opacity = '1'
                        el.style.transform = 'translateY(0px)'
                        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out'
                        
                    },delay)
                    // observer.unobserve(el)
                }
                else{
                    // 只有元素彻底远离视口才重置
                    setTimeout(()=>{
                        if (!entry.isIntersecting) {
                            el.style.opacity = '0'
                            el.style.transform = 'translateY(30px)'
                        }
                    },200)
                }
            })
        },{threshold,rootMargin}
    )

    document.querySelectorAll(selector).forEach(el =>{
        el.style.opacity = '0'
        el.style.transform = 'translateY(30px)'
        el.style.transition = 'opacity 0.6s ease-out,transform 0.6s ease-out'
        observer.observe(el)
        })
    }
    
    const destroy = () =>{
        observer?.disconnect()
        observer = null
    }

    onMounted(setup)
    onUnmounted(destroy)
    
}
