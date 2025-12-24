<template>
  <div class="py-12 container mx-auto px-6">
    <h2 class="text-2xl font-semibold text-gray-900 mb-2">Popular Destinations</h2>
    <p class="text-gray-500 mb-6">Most visited destinations</p>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      <div
        v-for="(item, i) in popularDestinations"
        :key="i"
        class="cursor-pointer rounded-xl"
      >
        <img :src="item.image" class="w-full object-cover" />
        <div class="p-3">
          <h3 class="font-semibold text-[22px] text-gray-800">{{ item.name }}</h3>
          <p class="text-gray-500 text-sm">{{ item.count }} Destinations</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
  const popularDestinations = [
  { name: "Riyadh", count: 25, image: "src/assets/img/popular-1.png" },
  { name: "Dubai", count: 16, image: "src/assets/img/popular-2.png" },
  { name: "Paris", count: 12, image: "src/assets/img/popular-3.png" },
  { name: "London", count: 10, image: "src/assets/img/popular-4.png" },
];
</script>