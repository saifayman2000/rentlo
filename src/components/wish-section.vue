<template>
  <section class="px-25 py-25 container mx-auto">
    <div class="flex items-center gap-2 mb-6">
      <button class="w-8 h-8 flex items-center border-gray-400 justify-center rounded-full border">
        <i class="pi pi-arrow-left text-[12px]!"></i>
      </button>
      <h2 class="text-lg font-semibold">Wishlist</h2>
      <span class="text-sm text-gray-700 border border-gray-300 rounded-lg px-2 py-1" >14</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="car in cars"
        :key="car.name"
        class="rounded-xl overflow-hidden bg-white"
      >
        <div class="relative">
          <img
            :src="car.img"
            class="w-full  object-cover"
          />
          <button
            class="absolute top-3 right-3 w-10 h-10 rounded-lg bg-white/10 text-white flex items-center justify-center"
          >
            <i class="pi pi-heart"></i>
          </button>
        </div>

        <div class="p-4 space-y-2">
          <div class="flex items-center justify-between mb-2">
              <div>
                <h3 class="font-bold text-base">{{ car.name }}</h3>
                <div class="flex items-center gap-2 text-xs text-gray-500">
                  <span>{{ car.year }}</span>
                  <span>•</span>
                  <span>{{ car.doors }} Doors</span>
                  <span>•</span>
                  <span>{{ car.seats }} Seats</span>
                </div>
              </div>
              <div class="flex items-center gap-1 text-sm">
                <span class="text-yellow-500"><i class="pi pi-star-fill text-sky-400"></i></span>
                <span class="font-medium">{{ car.rating }}</span>
              </div>
          </div>

          <div class="font-semibold text-sm">
            SR {{ car.price }} / Day
          </div>
        </div>
      </div>
    </div>

    <div class="flex justify-center mt-8">
      <button class="px-8 py-2.5 border border-gray-300 rounded-md text-sm">
        Load More
      </button>
    </div>
  </section>
</template>

<script setup>
const cars = [
  {
    name: "BMW X1",
    year: 2020,
    doors: 4,
    seats: 5,
    rating: 4.5,
    price: "250.00",
    img: "src/assets/img/car-1.png",
  },
  {
    name: "Mercedes Benz GLE",
    year: 2021,
    doors: 4,
    seats: 5,
    rating: 4.2,
    price: "300.00",
    img: "src/assets/img/car-1.png",
  },
  {
    name: "Tesla Model 3 Roadster",
    year: 2020,
    doors: 4,
    seats: 5,
    rating: 5.0,
    price: "320.00",
    img: "src/assets/img/car-1.png",
  },
  {
    name: "Chevrolet Camaro",
    year: 2019,
    doors: 2,
    seats: 4,
    rating: 5.0,
    price: "360.00",
    img: "src/assets/img/car-1.png",
  },
  {
    name: "Lamborghini Urus",
    year: 2020,
    doors: 4,
    seats: 5,
    rating: 4.5,
    price: "700.00",
    img: "src/assets/img/car-1.png",
  },
  {
    name: "Range Rover Evoque",
    year: 2021,
    doors: 4,
    seats: 5,
    rating: 4.2,
    price: "500.00",
    img: "src/assets/img/car-1.png",
  },
];
</script>
