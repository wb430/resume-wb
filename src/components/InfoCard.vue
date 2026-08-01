<template>
    <!-- 
bg-white
背景颜色：白色
rounded-lg
圆角，大圆角（中等偏大圆角）
shadow-sm
小型阴影，淡淡的阴影，卡片浮起效果
p-5
padding 内边距：1.25rem（移动端默认内边距）
md:p-6
响应式：屏幕宽度 ≥ md 断点（默认 768px）时，padding 改为 1.5rem
md: 是 Tailwind 前缀，代表中等屏幕（平板 / 电脑）
mb-6
margin-bottom 底部外边距，下方留出间距
整体作用：白色卡片、圆角、浅阴影、自适应内边距，下方留白 
-->
  <div ref="cardRef" class="bg-white rounded-lg shadow-sm p-5 md:p-6 mb-6">
    <!-- 
    text-lg
字体大小：大号文本
font-bold
文字加粗
text-dark
文字颜色：深色（自定义颜色，不是 Tailwind 原生，项目自定义类）
border-l-4
左边框宽度：4px
border-primary
左边框颜色：主题主色（项目自定义主色调）
pl-3
padding-left 左侧内边距，文字和左边框拉开距离
mb-4
标题底部外边距，标题和下方插槽内容留出空隙
效果：左侧一条彩色竖线作为标题装饰，文字加粗深色
 -->
    <h2 class="text-lg font-bold text-dark border-l-4 border-primary pl-3 mb-4">
      {{ title }}
    </h2>
    <!-- 插槽：承载卡片内部任意内容 -->
    <slot />
  </div>
</template>


<script setup>
import { ref,onMounted} from 'vue'
import {useTilt} from '../composables/useTilt'

defineProps(['title'])

const cardRef = ref(null)
const {init} = useTilt()
onMounted(()=>{
  init(cardRef.value)
})
</script>
