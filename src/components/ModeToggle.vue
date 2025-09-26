<template>
  <DropdownMenu>
    <template #trigger>
      <Button variant="outline" size="icon">
        <Sun 
          :size="20" 
          class="rotate-0 scale-100 transition-all dark:rotate-90 dark:scale-0" 
        />
        <Moon 
          :size="20" 
          class="absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" 
        />
        <span class="sr-only">Toggle theme</span>
      </Button>
    </template>

    <DropdownMenuItem @click="setTheme('light')">
      Light
    </DropdownMenuItem>
    <DropdownMenuItem @click="setTheme('dark')">
      Dark
    </DropdownMenuItem>
    <DropdownMenuItem @click="setTheme('system')">
      System
    </DropdownMenuItem>
  </DropdownMenu>
</template>

<script setup lang="ts">
import { Sun, Moon } from 'lucide-vue-next'
import { useTheme } from '@/composables/useTheme'
import Button from '@/components/ui/Button.vue'
import DropdownMenu from '@/components/ui/DropdownMenu.vue'
import DropdownMenuItem from '@/components/ui/DropdownMenuItem.vue'

const { setTheme } = useTheme()
</script>