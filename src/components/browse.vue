<template>
  <section class="py-12 container mx-auto px-6">
    <h2 class="text-2xl font-semibold text-gray-900 text-center mb-2">Browse Cars</h2>
    <p class="text-gray-500 text-center mb-8">
      Discover a thousands of cars around the world.
    </p>

    <div class="flex flex-wrap justify-center gap-4 mb-10">
      <button
        v-for="(city, i) in cities"
        :key="i"
        class=""
        
        @click="activeCity = city"
      >
      <div class="p-4 rounded-2xl border flex items-center gap-2 text-sm hover:bg-gray-100 duration-200">
        <img src="@/assets/img/browes-icon.png" class="w-7 h-7" alt="">
      </div>
        {{ city }}
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div
        v-for="(car, i) in filteredCars"
        :key="i"
        class="rounded-xl  duration-200"
      >
        <img :src="car.image" class="w-full  object-cover" />

        <div class="p-4 space-y-1">
          <h3 class="font-semibold text-[20px] text-gray-800 flex justify-between">
            {{ car.name }}
            <span class="text-blue-500 text-sm"><i class="pi pi-star-fill"></i> {{ car.rate }}</span>
          </h3>

          <p class="text-gray-500 text-sm">{{ car.year }} • {{ car.doors }} Doors • {{ car.seats }} Seats</p>

          <p class="text-gray-900 font-semibold mt-2">SR {{ car.price }} / Day</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { ref, computed } from 'vue';
const cities = [
  "All Cities", "Riyadh", "Jeddah", "Dubai", "Abu Dhabi",
  "Cairo", "New York", "London", "Paris"
];

let activeCity = "All Cities";

const cars = [
  { name: "BMW IX1", year: 2019, doors: 4, seats: 5, rate: 4.5, price: 250, city: "Riyadh", image: "src/assets/img/car-1.png" },
  { name: "Mercedes Benz GLE", year: 2021, doors: 5, seats: 5, rate: 4.2, price: 580, city: "Dubai", image: "src/assets/img/car-1.png" },
  { name: "Tesla Model 3 Roadster", year: 2019, doors: 4, seats: 5, rate: 5.0, price: 367, city: "Paris", image: "src/assets/img/car-1.png" },
  { name: "Ford F-150 Raptor", year: 2020, doors: 4, seats: 5, rate: 4.5, price: 259, city: "Riyadh", image: "src/assets/img/car-1.png" },
  { name: "BMW IX1", year: 2019, doors: 4, seats: 5, rate: 4.5, price: 250, city: "Riyadh", image: "src/assets/img/car-1.png" },
  { name: "Mercedes Benz GLE", year: 2021, doors: 5, seats: 5, rate: 4.2, price: 580, city: "Dubai", image: "src/assets/img/car-1.png" },
  { name: "Tesla Model 3 Roadster", year: 2019, doors: 4, seats: 5, rate: 5.0, price: 367, city: "Paris", image: "src/assets/img/car-1.png" },
  { name: "Ford F-150 Raptor", year: 2020, doors: 4, seats: 5, rate: 4.5, price: 259, city: "Riyadh", image: "src/assets/img/car-1.png" },
];

const filteredCars = computed(() =>
  activeCity === "All Cities"
    ? cars
    : cars.filter((car) => car.city === activeCity)
);
</script>


