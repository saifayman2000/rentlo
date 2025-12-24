<template>
  <div class="flex">
    <div class="w-3/4">
      <div class="max-w-5xl mx-auto p-6">
      <div class="flex items-center gap-3 mb-8">
        <button class="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center">
          <i class="pi pi-arrow-left"></i>
        </button>
        <h1 class="text-xl font-semibold">Add-Ons</h1>
      </div>

      <div class="flex gap-4 mb-10">
        <div class="flex items-center flex-col px-5 py-3 rounded-xl bg-gray-900 text-white">
          <input type="radio">
          <div class="flex justify-between gap-2">
            <p class="text-sm font-medium">Open Kilometers</p>
            <p class="text-xs opacity-80">SR 50</p>
          </div>
        </div>

        <div class="flex items-center flex-col px-5 py-3 rounded-xl border border-gray-200 ">
          <input type="radio">
          <div class="flex justify-between gap-2">
            <p class="text-sm font-medium">Open Kilometers</p>
            <p class="text-xs opacity-80">SR 50</p>
          </div>
        </div>

        <div class="flex items-center  flex-col px-5 py-3 rounded-xl bg-gray-900 text-white">
         <input type="radio">
          <div class="flex justify-between gap-2">
            <p class="text-sm font-medium">Open Kilometers</p>
            <p class="text-xs opacity-80">SR 50</p>
          </div>
        </div>

        <div class="flex items-center  flex-col px-5 py-3 rounded-xl border border-gray-200 ">
         <input type="radio">
          <div class="flex justify-between gap-2">
            <p class="text-sm font-medium">Open Kilometers</p>
            <p class="text-xs opacity-80">SR 50</p>
          </div>
        </div>
      </div>

      <h2 class="text-lg font-semibold mb-6">Your Information</h2>

      <div class="grid grid-cols-2 gap-6 max-w-4xl">
        <div>
          <label class="text-sm font-medium block mb-1">Full Name</label>
          <input class="w-full border border-gray-200  rounded-lg px-4 py-2" placeholder="Type Name" />
        </div>

        <div>
          <label class="text-sm font-medium block mb-1">Email Address</label>
          <input class="w-full border border-gray-200  rounded-lg px-4 py-2" placeholder="Type Email" />
        </div>

        <div>
          <label class="text-sm font-medium block mb-1">Phone Number</label>
          <input class="w-full border border-gray-200  rounded-lg px-4 py-2" placeholder="+966 XXXX XXXX" />
        </div>

        <div>
          <label class="text-sm font-medium block mb-1">Birthday</label>
          <input type="date" class="w-full border border-gray-200  rounded-lg px-4 py-2" />
        </div>

        <div>
          <label class="text-sm font-medium block mb-1">Drive License ID</label>
          <input class="w-full border border-gray-200  rounded-lg px-4 py-2" placeholder="Type ID Number" />
        </div>

        <div>
          <label class="text-sm font-medium block mb-1">
            Drive License Expiry Date
          </label>
          <input type="date" class="w-full border border-gray-200  rounded-lg px-4 py-2" />
        </div>

        <div>
          <label class="text-sm font-medium block mb-1">Id Number / Iqama</label>
          <input class="w-full border border-gray-200  rounded-lg px-4 py-2" placeholder="Type ID Number" />
        </div>
      </div>

      <div class="flex items-center gap-2 mt-6">
        <input type="checkbox" class="accent-cyan-500" />
        <span class="text-sm">I agree to the Terms & Conditions.</span>
      </div>

      <button class="mt-6 px-10 py-3 rounded-xl bg-purple-600 text-white font-semibold">
        Confirm
      </button>
    </div>

    </div>
    <div class="w-1/4 bg-white border-l border-gray-300! p-12">
      <div class="rounded-xl relative shadow-md mb-6">
        <img src="@/assets/img/car-2.png" alt="Lamborghini Urus" class="w-full object-cover"/>
        <span class="absolute bg-sky-500 text-white text-xs px-4 py-1 top-2 left-2 rounded-[30px]">%25 Off</span>
      </div>
      <h2 class="text-lg  flex justify-between font-semibold mb-2">Lamborghini Urus <span class=" font-semibold">SR 879.00 <span class="text-gray-500 font-normal">/Day</span></span></h2>
      <div class="text-gray-500 text-sm mb-6 grid grid-cols-2 gap-y-2 gap-x-6">
        <p><span class="font-semibold"> <i class="pi pi-calendar"></i> DAYS:</span> 5 Days</p>
        <p><span class="font-semibold"> <i class="pi-map-marker"></i> LOCATION:</span> Riyadh</p>
        <p><span class="font-semibold"> <i class="pi pi-calendar"></i> PICKUP:</span> Fri, 15 August</p>
        <p><span class="font-semibold"> <i class="pi pi-calendar"></i> DROPOFF:</span> Mon, 22 Sep</p>
      </div>

      <div class="relative mb-6">
        <input type="text" placeholder="Promo Code" class=" border w-full border-gray-300 rounded-[50px] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
        <button class="bg-blue-500 absolute top-1 right-2 text-white  px-3 py-1.5 rounded-[30px]">Apply</button>
      </div>

      <div class="bg-gray-100 p-4 rounded-lg space-y-2 text-sm">
        <p>SR 879.00 x 2 Days <span class="float-right">SR 1,934.00</span></p>
        <p>Service Fee <span class="float-right">SR 180</span></p>
        <p>Promo Code <span class="float-right line-through text-green-400">SR 1,200</span></p>
        <p class="font-semibold text-md text-gray-900">Total <span class="float-right">SR 2,500.00</span></p>
      </div>
    </div>
  </div>
</template>