<template>
<section class="max-w-7xl mx-auto px-6 py-8 space-y-10">

  <div class="grid grid-cols-12 gap-4">

    <div class="col-span-8">
      <img
        src="@/assets/img/car-2.png"
        class="w-full h-[420px] object-cover rounded-2xl"
        alt=""
      />
    </div>

    <div class="col-span-4 grid grid-cols-2 gap-4">
      <img src="@/assets/img/car-2.png" class="w-full h-[200px] object-cover rounded-xl" />
      <img src="@/assets/img/car-2.png" class="w-full h-[200px] object-cover rounded-xl" />
      <img src="@/assets/img/car-2.png" class="w-full h-[200px] object-cover rounded-xl" />
      <img src="@/assets/img/car-2.png" class="w-full h-[200px] object-cover rounded-xl" />
    </div>

  </div>

  <div class="grid grid-cols-3 gap-8">

  <div class="lg:col-span-2 space-y-8  rounded-3xl p-8 space-y-8 bg-white">

  <div class="space-y-2">
    <h1 class="text-3xl font-bold">Lamborghini Urus</h1>

    <div class="flex items-center gap-6 text-sm text-gray-500">
      <div class="flex items-center gap-2">
        <i class="pi pi-calendar"></i>
        <span>Model: 2022</span>
      </div>
      <div class="flex items-center gap-2">
        <i class="pi pi-car"></i>
        <span>Doors: 4</span>
      </div>
      <div class="flex items-center gap-2">
        <i class="pi pi-users"></i>
        <span>Seats: 5</span>
      </div>
    </div>
  </div>

  <div class="flex items-center gap-4">
    <img
      src="@/assets/img/car-1.png"
      class="w-12 h-12 rounded-full object-cover"
    />

    <div>
      <p class="font-semibold">Car Supreme</p>
      <p class="text-sm text-gray-500 flex items-center gap-1">
        <i class="pi pi-map-marker"></i>
        Riyadh, SA
      </p>
    </div>

    <div class="ml-auto flex items-center gap-1 text-sm font-semibold">
      <span>4.5</span>
      <i class="pi pi-star-fill text-yellow-400"></i>
    </div>
  </div>


  <div class="space-y-2">
    <h2 class="font-semibold text-xl">Description</h2>
    <p class="text-gray-600 text-sm leading-relaxed">
      Meet Urus, brand new 2022 Lamborghini.
      Perfect for your trip to Dubai. Enjoy the comfort, luxury and power.
    </p>
  </div>


  <div>
    <h2 class="font-semibold text-xl mb-6">Features</h2>

    <div class="grid grid-cols-2 sm:grid-cols-4 gap-6">
      <div
        v-for="f in features"
        :key="f.title"
        class="flex flex-col items-center gap-2 text-center"
      >
        <div
          class="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center text-xl"
        >
          <i :class="f.icon"></i>
        </div>
        <p class="text-sm font-medium">{{ f.title }}</p>
      </div>
    </div>
  </div>


  <div>
    <div class="flex items-center justify-between mb-5">
      <h2 class="font-semibold text-xl">Reviews</h2>
      <div class="flex items-center gap-1 text-sm font-semibold">
        <span>4.5</span>
        <i class="pi pi-star-fill text-yellow-400"></i>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div
        v-for="r in 4"
        :key="r"
        class="border border-gray-200 p-4 rounded-xl space-y-2"
      >
        <div class="flex items-center justify-between">
          <p class="font-semibold text-sm">User {{ r }}</p>
          <span class="text-xs text-gray-400">Jun 29, 2022</span>
        </div>

        <div class="text-yellow-400 text-sm">★★★★★</div>

        <p class="text-sm text-gray-600">
          Amazing car and smooth experience.
        </p>
      </div>
    </div>
  </div>

</div>


    <div class="border border-gray-200 rounded-3xl p-6 space-y-6 w-full max-w-sm bg-white">

      <div class="flex justify-between items-center border-b border-gray-200 pb-4">
        <div class="flex items-center gap-2 bg-purple-600 text-white px-3 py-2 rounded-xl w-fit">
          <span class="font-semibold text-sm">4.5 ★</span>
          <span class="text-xs opacity-90">(72 Reviews)</span>
        </div>

        <div class="flex items-end gap-2">
          <p class="text-lg font-bold">SR 879.00</p>
          <span class="text-sm text-gray-500 mb-1">/ Day</span>
        </div>

      </div>
      <div class="space-y-2">
        <p class="text-sm font-medium">Pickup Location</p>
        <div class="flex items-center gap-2 border border-gray-200 rounded-[30px] px-4 py-3 text-sm text-gray-600">
          <i class="pi pi-map-marker text-gray-400"></i>
          Al Uraija Al Gharbiyah, Riyadh, SA
        </div>
      </div>

      <div class="space-y-2">
        <p class="text-sm font-medium">From</p>
        <div class="flex items-center justify-between gap-3 border border-gray-200 rounded-[30px] px-4 py-3 text-sm text-gray-600">
          <div class="flex items-center gap-2">
            <i class="pi pi-calendar text-gray-400"></i>
            Fri, 15 August
          </div>
          <div class="flex items-center gap-2">
            <i class="pi pi-clock text-gray-400"></i>
            10:30 PM
          </div>
        </div>
      </div>

      <div class="space-y-2">
        <p class="text-sm font-medium">Until</p>
        <div class="flex items-center justify-between gap-3 border border-gray-200 rounded-[30px] px-4 py-3 text-sm text-gray-600">
          <DatePicker v-model="date" showIcon>
            <template #input="{ value }">
              <input 
                type="text" 
                class="w-[150px] border rounded px-3 py-2" 
                :value="formattedDate" 
              />
            </template>
          </DatePicker>
          <div class="flex items-center gap-2">
            <i class="pi pi-clock text-gray-400"></i>
            12:30 AM
          </div>
        </div>
      </div>

      <div class="relative mb-6">
        <input type="text" placeholder="Promo Code" class=" border w-full border-gray-300 rounded-[50px] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
        <button class="bg-blue-500 absolute top-1 right-2 text-white  px-3 py-1.5 rounded-[30px]">Apply</button>
      </div>


      <div class="space-y-2 text-sm">
        <div class="flex justify-between text-gray-600">
          <span>SR 879.00 × 2 Days</span>
          <span>SR 1,934.00</span>
        </div>
        <div class="flex justify-between text-gray-600">
          <span>Service Fee</span>
          <span>SR 180.00</span>
        </div>
        <div class="flex justify-between text-cyan-500">
          <span>Promo Code</span>
          <span>- SR 1,200.00</span>
        </div>


        <div class="flex justify-between font-semibold">
          <span>Total</span>
          <span>SR 2,500.00</span>
        </div>
      </div>

      <button
        class="w-full bg-purple-600 hover:bg-purple-700 transition text-white py-3 rounded-2xl font-semibold"
      >
        Book
      </button>

    </div>


  </div>

</section>


</template>


<script setup>
import { ref, computed } from "vue";
import DatePicker from 'primevue/datepicker';
import 'primeicons/primeicons.css';

const date = ref(new Date("2000-08-15"));

const formattedDate = computed(() => {
  if (!date.value) return "";
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    day: "2-digit",
    month: "long"
  }).format(date.value);
});
const features = [
  { title: "Must be 25+", icon: "pi pi-user" },
  { title: "GPS", icon: "pi pi-map" },
  { title: "Heated Seats", icon: "pi pi-sun" },
  { title: "Automatic", icon: "pi pi-cog" },
  { title: "Bluetooth", icon: "pi pi-bluetooth" },
  { title: "Pet Friendly", icon: "pi pi-heart" },
  { title: "USB Charger", icon: "pi pi-bolt" },
  { title: "Apple CarPlay", icon: "pi pi-apple" },
];
</script>