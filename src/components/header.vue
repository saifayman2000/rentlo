<template>
  <section class="w-full flex flex-col items-center text-center px-6 py-16 bg-white">
    <h1 class="text-[70px] font-extrabold text-gray-800 leading-snug relative mb-10">
        Find and Rent The Perfect <br />
        Car & Yacht Experience!
        <span class="w-2 h-2 bg-teal-400 rounded-full absolute top-5 -left-10  "></span>
        <span class="w-2 h-2 bg-yellow-400 rounded-full absolute top-20 -right-5 "></span>
        <span class="w-2 h-2 bg-yellow-400 rounded-full absolute top-49 left-70 "></span>
    </h1>
    <div class="w-full max-w-5xl mt-10 rounded-3xl overflow-hidden shadow-lg">
      <img src="@/assets/img/header-img.png" class="w-full h-auto object-cover" />
    </div>
    <div class="w-full max-w-4xl mt-[-40px] bg-white rounded-3xl shadow-lg relative p-6 flex flex-col">
      <div class="flex w-full mb-6 absolute w-[300px]! p-5 bg-white -top-20 rounded-lg left-[50%] transform -translate-x-[50%] ">
        <button class="flex-1 py-3 text-blue-500 font-semibold border-b-2 border-blue-500">Cars</button>
        <button class="flex-1 py-3 text-gray-400">Yachts</button>
      </div>
      <div class="grid grid-cols-4 gap-6 text-left">
        <div>
          <label class="font-semibold text-gray-700 flex items-center gap-2"><i class="pi pi-map-marker"></i> Location</label>
          <p class="text-gray-400 text-sm">Your location, city or address</p>
        </div>
        <div>
          <label class="font-semibold text-gray-700 flex items-center gap-2"><i class="pi pi-calendar"></i> From</label>
          <p class="text-gray-400 text-sm">When you pickup the car?</p> 
        </div>
        <div>
          <label class="font-semibold text-gray-700 flex items-center gap-2"><i class="pi pi-calendar"></i> Until</label>
          <p class="text-gray-400 text-sm">When you dropoff the car?</p>
        </div>
        <div class="flex items-center justify-center">
          <button class="w-14 h-14 bg-purple-600 hover:bg-purple-700 text-white rounded-full flex items-center justify-center text-xl"><i class="pi pi-search"></i></button>
        </div>
      </div>
    </div>
  </section>
</template>