<template>
  <div class="mx-auto w-1/2 p-4">
    <div class="mb-4">
      <NuxtLink
        :to="{ name: 'posts' }"
        class="inline-block px-3 py-2 bg-sky-600 border-sky-700 text-white text-xs"
        >BACK</NuxtLink
      >
    </div>

    <div>
      <div class="mb-4">
        <input
          v-model="post.title"
          placeholder="Title"
          type="text"
          class="w-full border border-gray-200 p-4 text-sm"
        />
      </div>
      <div class="mb-4">
        <textarea
          v-model="post.content"
          placeholder="Content"
          class="w-full border border-gray-200 p-4 text-sm"
        ></textarea>
      </div>
      <div class="flex justify-end">
        <button
          @click="storePost"
          class="inline-block px-3 py-2 bg-emerald-600 border-emerald-700 text-white text-xs"
        >
          STORE
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const post = reactive({ title: "", content: "" });

const storePost = () => {
  $fetch("http://localhost:3001/posts", {
    method: "POST",
    body: post,
  });
};
</script>

<style></style>
