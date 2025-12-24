<template>
  <section class="min-h-screen bg-gray-50 py-10">
    <div class="max-w-5xl mx-auto px-6">

      <div class="bg-white rounded-3xl relative pt-26 pb-0 shadow-sm p-6 flex items-center justify-between">
        <div class=" absolute top-0 left-0">
          <img src="@/assets/img/profile-bg.png" alt="">
        </div>
        <div class="flex items-center gap-4">
          <img
            src="@/assets/img/profile-pic.png"
            class="w-40 h-40 transform rounded-full z-9999 object-cover"
          />

          <div>
            <h2 class="font-semibold text-lg text-gray-900">
              Salma Ahmed Gamal
            </h2>

            <div class="text-sm text-gray-500 flex gap-4 mt-1">
              <span><i class="pi pi-envelope"></i> SalmaGamal20@gmail.com</span>
              <span><i class="pi pi-phone"></i> +966 123 456 789</span>
            </div>
          </div>
        </div>

        <div class="flex gap-2">
          <button class="w-10 h-10 cursor-pointer rounded-xl border border-gray-300 flex items-center justify-center">
            <i class="pi pi-cog"></i>
          </button>
          <button class="w-10 h-10 cursor-pointer rounded-xl text-red-500 border border-gray-300 flex items-center justify-center">
            <i class="pi pi-sign-out"></i>
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between mt-10">
        <h3 class="text-xl font-semibold text-gray-900">
          Your Bookings
          <span class="text-sm text-gray-400 ml-1">(8)</span>
        </h3>

        <div class="flex bg-gray-200 rounded-full p-1.5">
          <button class="px-4 py-2 text-sm rounded-full bg-white shadow">
            Current
          </button>
          <button class="px-4 py-2 text-sm text-gray-500">
            Previous
          </button>
        </div>
      </div>

      <div class="space-y-4 mt-6">
        <div
          v-for="booking in bookings"
          :key="booking.id"
          class="bg-white rounded-2xl shadow-sm p-4 flex items-center justify-between"
        >
          <div class="flex items-center gap-4">
            <img
              :src="booking.img"
              class="w-24 h-16 rounded-xl object-cover"
            />

            <div>
              <h4 class="font-semibold text-gray-900">
                {{ booking.car }}
              </h4>
              <p class="text-sm text-gray-500">
                {{ booking.location }}
              </p>
            </div>
          </div>

          <div class="flex gap-10 text-sm text-gray-600">
            <div>
              <p class="uppercase text-xs mb-5 text-gray-400"><i class="pi pi-calendar"></i> Pickup Date</p>
              <p class="font-medium">{{ booking.pickup }}</p>
            </div>
            <div>
              <i class="pi pi-angle-right text-[22px]!"></i>
            </div>
            <div>
              <p class="uppercase text-xs mb-5 text-gray-400"><i class="pi pi-calendar"></i> Dropoff Date</p>
              <p class="font-medium">{{ booking.dropoff }}</p>
            </div>
          </div>

          <div class="text-right">
            <p class="text-blue-600 font-semibold">
              {{ booking.price }}
            </p>
            <p class="text-xs text-gray-400 ">
              {{ booking.oldPrice }} <i class="pi pi-clone"></i>
            </p>
          </div>
        </div>
      </div>

      <div class="flex justify-center mt-8">
        <button class="px-8 py-3 cursor-pointer text-sm border rounded-xl border-gray-300 hover:bg-gray-100">
          Load More
        </button>
      </div>

    </div>
  </section>
</template>
<script setup>
const bookings = [
  {
    id: 1,
    car: "Tesla Model X",
    location: "Riyadh, SA",
    pickup: "Tue, 10 Aug",
    dropoff: "Wed, 12 Sep",
    price: "SR 750.00",
    oldPrice: "#SA-87645325469",
    img: "src/assets/img/car-1.png",
  },
  {
    id: 2,
    car: "Jeep Grand Cherokee",
    location: "Riyadh, SA",
    pickup: "Fri, 15 Aug",
    dropoff: "Mon, 22 Sep",
    price: "SR 1,250.00",
    oldPrice: "#SA-87645325469",
    img: "src/assets/img/car-1.png",
  },
  {
    id: 3,
    car: "Mercedes Benz Coupe",
    location: "Riyadh, SA",
    pickup: "Fri, 15 Aug",
    dropoff: "Mon, 22 Sep",
    price: "SR 1,250.00",
    oldPrice: "#SA-87645325469",
    img: "src/assets/img/car-1.png",
  },
]
</script>