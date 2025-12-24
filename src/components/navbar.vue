<template>
  <nav class="w-full  border-b border-gray-300 ">
    <div class="container mx-auto flex items-center justify-between px-15 py-4 bg-white">
      <div class="flex items-center  gap-2 text-2xl font-bold text-gray-800">
        <img src="@/assets/img/logo.png" alt="Rentlo Logo" class=" w-[150px]">
      </div>

      <ul class="flex items-center gap-10 text-gray-500 text-sm">
        <li class="text-blue-500 font-semibold relative">
          Home
          <span class="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"></span>
        </li>
        <li>Listing</li>
        <li>How It Works</li>
        <li>FAQ</li>
      </ul>

      <div class="flex items-center gap-4">
        <button class="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600"><i class="pi pi-globe"></i></button>
        <button class="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600"><i class="pi pi-sun"></i></button>
        <slot></slot>
      </div>
    </div>
</nav>

</template>