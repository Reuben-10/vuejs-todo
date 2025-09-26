<template>
  <div class="flex flex-col items-center justify-center min-h-[80vh] bg-[#FEFEFB] dark:bg-[#1E1E1E]">
    <div class="bg-white dark:bg-[#1E1E1E] rounded-[44px] shadow-xl border border-[#FDBF46] dark:border-[#53462b] px-12 py-16 flex flex-col items-center">
      <img src="/assets/quill_todo.svg" alt="Not Found" class="w-16 h-16 mb-4" />
      <h1 class="text-5xl font-bold text-[#5B6097] mb-2">404</h1>
      <h2 class="text-2xl font-semibold text-[#FDBF46] mb-2">Page Not Found</h2>
      <p class="text-[#A3A3B9] mb-6 text-center max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <router-link
        to="/"
        class="bg-blue-600 hover:bg-blue-700 text-white rounded-[1406.64px] px-8 py-3 font-semibold shadow text-lg transition-all duration-200"
      >
        Go Home
      </router-link>
    </div>
  </div>
</template>