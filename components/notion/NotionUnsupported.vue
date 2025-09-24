<template>
  <div class="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
    <div class="flex items-center space-x-2 text-yellow-700">
      <span class="text-lg">⚠️</span>
      <span class="text-sm font-medium">
        不支持的块类型: {{ block.type }}
      </span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  block: {
    type: Object,
    required: true
  }
})
</script>

