<template>
  <nav class="h-[71px] flex px-3 items-center justify-evenly">
    <div class="h-[47px] flex py-3 px-3 gap-2">
      <img
        src="/assets/quill_todo.svg"
        alt="Todo List Logo"
        class="w-[37px] h-[37px]"
      />
      <span class="text-[24px] font-bold text-[#353644] dark:text-[#E5E6FF]">
        ToDo List
      </span>
    </div>
    <div class="mt-3">
      <ModeToggle />
    </div>
  </nav>
</template>

<script setup lang="ts">
import ModeToggle from './ModeToggle.vue'
</script>