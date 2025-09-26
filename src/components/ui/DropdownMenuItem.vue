<template>
  <MenuItem v-slot="{ active }">
    <button
      :class="cn(
        'group flex w-full items-center rounded-md px-2 py-2 text-sm transition-colors',
        active
          ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
          : 'text-gray-700 dark:text-gray-300',
        ($attrs.class as string)
      )"
      @click="$emit('click')"
    >
      <slot />
    </button>
  </MenuItem>
</template>

<script setup lang="ts">
import { MenuItem } from '@headlessui/vue'
import { cn } from '@/lib/utils'

defineEmits<{
  click: []
}>()

defineOptions({
  inheritAttrs: false
})
</script>