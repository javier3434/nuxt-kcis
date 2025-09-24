<template>
  <div v-if="hasContent" class="border border-gray-200 rounded-lg overflow-hidden mb-4">
    <div v-if="language" class="bg-gray-50 px-4 py-2 border-b border-gray-200">
      <span class="text-sm text-gray-600 font-mono">{{ language }}</span>
    </div>
    <pre class="bg-gray-900 text-gray-100 p-4 overflow-x-auto"><code :class="codeClass" class="font-mono text-sm leading-relaxed" v-html="codeContent"></code></pre>
  </div>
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

const language = computed(() => {
  const lang = props.block?.properties?.language?.[0]?.[0]
  return lang || 'text'
})

const codeClass = computed(() => {
  return `language-${language.value}`
})

const codeContent = computed(() => {
  if (!hasContent.value) return ''
  
  const title = props.block.properties.title
  return title.map(item => {
    if (typeof item === 'string') {
      return escapeHtml(item)
    }
    if (Array.isArray(item) && item.length >= 1) {
      return escapeHtml(item[0] || '')
    }
    return ''
  }).join('')
})

function escapeHtml(text) {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}
</script>

