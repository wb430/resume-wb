<template>
  <ParticleBackground :particleCount = "40"/>
  <ThemeToggle />
   <!-- 页面外层容器，控制整体边距 -->
    <div class="py-8 px-4 mx-auto">
      <!-- 内容最大宽度限制、水平居中 -->
      <div class="max-w-4xl mx-auto">
        <!-- 头部基础信息卡片 -->
         <InfoCard :info="resume">
            <div class="flex flex-col md:flex-row gap-6 items-center md:items-start">
                <!-- 头像区域 -->
                 <div class="w-[110px] h-[110px] shrink-0 rounded-full overflow-hidden bg-gray-100">
                    <img v-if="resume.basic.avatar" 
                    :src="resume.basic.avatar" 
                    class="w-full h-full object-cover" />
                 </div>
                 <!-- 个人文字信息 -->
                  <div>
                    <h1 class="text-[24px] font-bold text-dark">
                      <TypeWriter :text="resume.basic.name" :speed="120" />
                    </h1>
                    <div class="text-primary font-medium my-1">
                      <TypeWriter :text="resume.basic.job" :speed="100" :delay="800" />
                    </div>
                    <p class="text-gray-600 text-sm my-3">{{ resume.basic.intro }}</p>
                    <!-- 联系方式网格布局：移动端1列，PC端2列 -->
                     <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 text-sm">
                      <div>📞 {{ resume.basic.phone }}</div>
                      <div>📧 {{ resume.basic.email }}</div>
                      <div>📍 {{ resume.basic.location }}</div>
                      <div v-if="resume.basic.github">
                        🔗<a 
                        :href="resume.basic.github" 
                        target="_blank" 
                        class="text-primary underline"
                        >
                        Github</a>
                      </div>
                     </div>
                  </div>

            </div>
         </InfoCard>

         <!-- 专业技能 -->
         <InfoCard title="专业技能" data-reveal="0">
          <div class="flex flex-wrap gap-2">
            <!-- <span
            v-for="(item,index) of resume.skills" :key="index" 
            class="px-3 py-1 bg-slate-100 rounded text-sm"
            >
              {{ item.label }}
              <span class="text-gray-400">| {{ item.level }}</span>
            </span> -->
            <SkillBar
            v-for="(item,index) of resume.skills"
            :key="index"
            :label="item.label"
            :level="item.level"
            >
            </SkillBar>
          </div>
         </InfoCard>

         <!-- 教育经历 -->
         <InfoCard title="教育经历" data-reveal="100">
          <TimelineItem
          v-for="(item,index) of resume.education"
          :key="index"
          :time="`${item.startTime}-${item.endTime}`"
          :title="item.school"
          :subTitle ="`${item.degree}··${item.major}`"
          :content="item.desc"
          >
          </TimelineItem>
         </InfoCard>

         <!-- 工作经历 -->
         <InfoCard title="工作经历" v-if="resume.experience" data-reveal="200">
          <TimelineItem
          v-for="(item,index) of resume.experience"
          :key="item.name"
          :time="`${item.startTime}-${item.endTime}`"
          :title="item.company"
          :subTitle ="item.position"
          :content="item.content"
          >
          </TimelineItem>
         </InfoCard>

         <!-- 项目经历 -->
         <InfoCard title="项目经历" data-reveal="300">
          <TimelineItem
          v-for="item of resume.projects"
          :key="item.name"
          :time="item.time"
          :title="item.name"
          :subTitle ="item.tech"
          :content="item.content"
          >
          </TimelineItem>
         </InfoCard>

         <!-- 底部 -->
          <div class="text-center text-xs text-gray-400 mt-10">
            简历更新时间：{{ new Date().toLocaleDateString() }}
          </div>
      </div>

    </div>
</template>

<script setup>

import TimelineItem from './components/TimelineItem.vue'
import InfoCard from './components/InfoCard.vue'
import { resumeInfo as resume} from './config/resume.js'
import TypeWriter from './components/TypeWriter.vue'
import { useScrollReveal} from './composables/useScrollReveal'
useScrollReveal()

import ParticleBackground from './components/ParticleBackground.vue'
import SkillBar from './components/SkillBar.vue'
import ThemeToggle from './components/ThemeToggle.vue'
</script>