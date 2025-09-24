<template>
  <component
    :is="headingTag"
    v-if="hasContent"
    :class="headingClass"
    v-html="formattedText"
  />
</template>

<script setup>
const props = defineProps({
  block: {
    type: Object,
    required: true
  }
})

const hasContent = computed(() => {
  return props.block?.properties?.title && props.block.properties.title.length > 0
})

const headingTag = computed(() => {
  switch (props.block.type) {
    case 'header':
      return 'h1'
    case 'sub_header':
      return 'h2'
    case 'sub_sub_header':
      return 'h3'
    default:
      return 'h2'
  }
})

const headingClass = computed(() => {
  const baseClass = 'font-bold mb-4 text-gray-900'
  switch (props.block.type) {
    case 'header':
      return `${baseClass} text-3xl`
    case 'sub_header':
      return `${baseClass} text-2xl`
    case 'sub_sub_header':
      return `${baseClass} text-xl`
    default:
      return `${baseClass} text-2xl`
  }
})

const formattedText = computed(() => {
  if (!hasContent.value) return ''
  
  const title = props.block.properties.title
  return formatNotionText(title)
})

function formatNotionText(textArray) {
  if (!Array.isArray(textArray)) return ''
  
  return textArray.map(item => {
    if (typeof item === 'string') {
      return item
    }
    
    if (Array.isArray(item) && item.length >= 1) {
      let text = item[0] || ''
      const formatting = item[1] || []
      
      formatting.forEach(format => {
        if (Array.isArray(format)) {
          const [type, value] = format
          switch (type) {
            case 'b':
              text = `<strong>${text}</strong>`
              break
            case 'i':
              text = `<em>${text}</em>`
              break
            case 'c':
              text = `<code class="notion-inline-code">${text}</code>`
              break
            case 's':
              text = `<del>${text}</del>`
              break
            case 'u':
              text = `<u>${text}</u>`
              break
            case 'a':
              text = `<a href="${value}" target="_blank" rel="noopener noreferrer" class="notion-link">${text}</a>`
              break
          }
        }
      })
      
      return text
    }
    
    return ''
  }).join('')
}
</script>

<style scoped>
:deep(.notion-inline-code) {
  background-color: rgb(243 244 246);
  padding-left: 0.25rem;
  padding-right: 0.25rem;
  padding-top: 0.125rem;
  padding-bottom: 0.125rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}

:deep(.notion-link) {
  color: rgb(37 99 235);
  text-decoration-line: underline;
}

:deep(.notion-link:hover) {
  color: rgb(30 64 175);
}
</style>
