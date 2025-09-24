<template>
  <div v-if="imageUrl" class="text-center mb-4">
    <img
      :src="imageUrl"
      :alt="caption || 'Notion image'"
      :class="imageClass"
      @error="onImageError"
      @load="onImageLoad"
    />
    <div v-if="caption" class="text-sm text-gray-600 mt-2 italic">
      {{ caption }}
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

const imageUrl = computed(() => {
  const source = props.block?.properties?.source?.[0]?.[0]
  if (!source) return null
  
  // 如果是Notion的AWS链接，使用签名URL
  if (source.includes('amazonaws.com')) {
    return `https://notion.so/signed/${encodeURIComponent(source)}?table=block&id=${props.block.id}`
  }
  
  return source
})

const caption = computed(() => {
  const captionArray = props.block?.properties?.caption
  if (!captionArray || !Array.isArray(captionArray)) return ''
  
  return captionArray.map(item => {
    if (typeof item === 'string') return item
    if (Array.isArray(item) && item.length >= 1) return item[0] || ''
    return ''
  }).join('')
})

const imageClass = computed(() => {
  const format = props.block?.format
  let classes = 'max-w-full h-auto rounded-lg'
  
  if (format?.block_width) {
    classes += ` w-${Math.round(format.block_width * 100)}%`
  }
  
  return classes
})

const onImageError = () => {
  console.warn('Failed to load image:', imageUrl.value)
}

const onImageLoad = () => {
  console.log('Image loaded successfully:', imageUrl.value)
}
</script>

