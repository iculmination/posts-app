<template>
  <div class="mx-auto w-1/2 p-4">
    <div class="mb-4">
      <NuxtLink
        :to="{ name: 'posts' }"
        class="inline-block px-3 py-2 bg-sky-600 border-sky-700 text-white text-xs"
        >BACK</NuxtLink
      >
    </div>
    <div class="bg-white w-full p-4 border border-gray-200 mb-4">
      <h3 class="text-lg text-gray-700 mb-2">
        {{ postData.title }}
      </h3>

      <p class="text-xs text-gray-500">{{ postData.content }}</p>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const { data: postData } = await useFetch(
  `http://localhost:3001/posts/${route.params.id}`
);
</script>

<style></style>
