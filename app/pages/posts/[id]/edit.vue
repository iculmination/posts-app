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
          v-model="postData.title"
          placeholder="Title"
          type="text"
          class="w-full border border-gray-200 p-4 text-sm"
        />
      </div>
      <div class="mb-4">
        <textarea
          v-model="postData.content"
          placeholder="Content"
          class="w-full border border-gray-200 p-4 text-sm"
        ></textarea>
      </div>
      <div class="flex justify-end">
        <button
          @click="updatePost"
          class="inline-block px-3 py-2 bg-emerald-600 border-emerald-700 text-white text-xs"
        >
          UPDATE
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const id = route.params.id;

const { data: postData } = await useFetch(`http://localhost:3001/posts/${id}`);

const updatePost = () => {
  $fetch(`http://localhost:3001/posts/${id}`, {
    method: "PATCH",
    body: postData.value,
  });
};
</script>

<style></style>
