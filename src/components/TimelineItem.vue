<template>
  <div class="flex gap-3 mb-5">
    <!-- 左侧时间区域，禁止宽度压缩 shrink-0 -->
    <div class="shrink-0 w-[110px] md:w-[120px] text-gray-500">
      {{ time }}
    </div>
    <!-- 右侧内容区域 -->
    <div class="flex-1">
      <div class="font-semibold">{{ title }}</div>
      <div v-if="subTitle" class="text-gray-600 text-sm mb-1">
        {{ subTitle }}
      </div>
      <!-- 判断内容是数组（多条工作内容）还是普通文本 -->
      <ul v-if="Array.isArray(content)" class="text-sm text-gray-700">
        <li
          v-for="(item, index) of content"
          :key="index"
          class="relative pl-4 mb-1"
        >
          <span class="absolute left-0">·</span>
          {{ item }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
defineProps(["time", "title", "subTitle", "content"]);
</script>
