<template>
  <section class="py-20 bg-white">
    <div class="text-center mb-16">
      <h2 class="text-3xl font-semibold text-gray-900">How Rentlo Works?</h2>
      <p class="text-gray-500 mt-2">
        Providing an easy, simple & quick rental experience.
      </p>
    </div>

    <div class="relative max-w-5xl mx-auto flex justify-center">
      <div class="rounded-3xl overflow-hidden shadow-lg">
        <img
          src="@/assets/img/how-img.png"
          alt="Car Key"
          class="w-[420px] h-[520px] object-cover"
        />
      </div>

      <div
        class="absolute left-35 top-5 pt-10 bg-white shadow-md rounded-2xl p-6 w-64 "
      >
        <div
          class="w-13 border-5 border-white outline-1 outline-gray-200 h-13 absolute -top-5 left-1/2 transform -translate-x-1/2 rounded-full bg-sky-400 text-white flex items-center justify-center font-semibold mb-3"
        >
          1
        </div>
        <h3 class="font-semibold text-gray-900 mb-2">
          Find the perfect rent for you
        </h3>
        <p class="text-sm text-gray-500">
          Browse from a variety of Cars & Yachts around the world and choose
          the perfect one.
        </p>
      </div>

      <div
        class="absolute right-25 top-25 pt-10  bg-white shadow-md rounded-2xl p-6 w-64"
      >
        <div
          class="w-13 border-5 border-white outline-1 outline-gray-200 h-13 absolute -top-5 left-1/2 transform -translate-x-1/2 rounded-full bg-green-300 text-white flex items-center justify-center font-semibold mb-3"
        >
          2
        </div>
        <h3 class="font-semibold text-gray-900 mb-2">
          Book your Car or Yacht
        </h3>
        <p class="text-sm text-gray-500">
          You can book the perfect car or yacht you’ve chosen in simple,
          secure, and easy steps.
        </p>
      </div>

      <div
        class="absolute left-38 bottom-5 pt-10  bg-white shadow-md rounded-2xl p-6 w-64"
      >
        <div
          class="w-13 border-5 border-white outline-1 outline-gray-200 h-13 absolute -top-5 left-1/2 transform -translate-x-1/2 rounded-full bg-purple-500 text-white flex items-center justify-center font-semibold mb-3"
        >
          3
        </div>
        <h3 class="font-semibold text-gray-900 mb-2">
          Enjoy your ride!
        </h3>
        <p class="text-sm text-gray-500">
          Now you can pickup the car or yacht you booked from the merchant.
          You will find the address through checkout.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>