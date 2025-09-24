<template>
  <div class="w-full">
    <div v-if="blocks" class="space-y-2">
      <div
        v-for="(block, index) in renderableBlocks"
        :key="block.id || index"
        class="w-full"
      >
        <component
          :is="getBlockComponent(block)"
          :block="block"
          :level="level"
        />
      </div>
    </div>
    <div v-else class="p-4">
      <div class="animate-pulse">
        <div class="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div class="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div class="h-4 bg-gray-200 rounded w-5/6"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  blocks: {
    type: Object,
    default: null
  },
  level: {
    type: Number,
    default: 0
  }
})

const renderableBlocks = computed(() => {
  if (!props.blocks?.block) return []
  
  return Object.values(props.blocks.block)
    .filter(block => block?.value)
    .map(block => ({
      id: block.value.id,
      type: block.value.type,
      properties: block.value.properties,
      content: block.value.content,
      format: block.value.format,
      value: block.value
    }))
    .sort((a, b) => {
      // 简单的排序逻辑，可以根据需要调整
      return 0
    })
})

const getBlockComponent = (block) => {
  switch (block.type) {
    case 'text':
    case 'paragraph':
      return 'NotionParagraph'
    case 'header':
    case 'sub_header':
    case 'sub_sub_header':
      return 'NotionHeading'
    case 'bulleted_list':
    case 'numbered_list':
      return 'NotionList'
    case 'code':
      return 'NotionCode'
    case 'quote':
      return 'NotionQuote'
    case 'image':
      return 'NotionImage'
    case 'video':
      return 'NotionVideo'
    case 'audio':
      return 'NotionAudio'
    case 'file':
      return 'NotionFile'
    case 'bookmark':
      return 'NotionBookmark'
    case 'callout':
      return 'NotionCallout'
    case 'toggle':
      return 'NotionToggle'
    case 'divider':
      return 'NotionDivider'
    case 'column_list':
      return 'NotionColumnList'
    case 'column':
      return 'NotionColumn'
    case 'embed':
      return 'NotionEmbed'
    case 'equation':
      return 'NotionEquation'
    default:
      return 'NotionUnsupported'
  }
}
</script>

