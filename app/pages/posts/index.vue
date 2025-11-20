<template>
  <div class="mx-auto w-1/2 p-4">
    <div class="mb-4">
      <NuxtLink
        :to="{ name: 'posts-create' }"
        class="inline-block px-3 py-2 bg-sky-600 border-sky-700 text-white text-xs"
        >CREATE POST</NuxtLink
      >
    </div>
    <div
      v-for="post in postsData"
      class="bg-white w-full p-4 border border-gray-200 mb-4"
    >
      <div class="mb-4">
        <h3 class="text-lg text-gray-700 mb-2">
          <NuxtLink :to="{ name: 'posts-id', params: { id: post.id } }">
            {{ post.title }}
          </NuxtLink>
        </h3>
        <p class="text-xs text-gray-500">{{ post.content }}</p>
      </div>
      <div class="flex gap-2">
        <NuxtLink
          :to="{ name: 'posts-id-edit', params: { id: post.id } }"
          class="px-3 py-2 bg-yellow-600 border-yellow-700 text-white text-xs"
          >EDIT</NuxtLink
        >
        <button
          @click="deletePost(post.id)"
          class="px-3 py-2 bg-red-600 border-red-700 text-white text-xs"
        >
          DELETE
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: "Home - Posts App",
  meta: [{ name: "description", content: "My amazing site." }],
  bodyAttrs: {
    class: "test",
  },
});

const { data: postsData, refresh: postsRefresh } = await useFetch(
  "http://localhost:3001/posts"
);

const deletePost = async (id) => {
  await $fetch(`http://localhost:3001/posts/${id}`, {
    method: "DELETE",
  });
  await postsRefresh();
  // postsData.value = postsData.value.filter((post) => post.id !== id);
};
</script>

<style scoped></style>
