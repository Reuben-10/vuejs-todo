<template>
  <div 
    :class="cn('animate-pulse rounded-md bg-gray-200 dark:bg-gray-700', ($attrs.class as string))"
    v-bind="{ ...$attrs, class: undefined }"
  />
</template>

<script setup lang="ts">
import { cn } from '@/lib/utils'

defineOptions({
  inheritAttrs: false
})
</script>