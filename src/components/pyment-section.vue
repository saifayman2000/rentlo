<template>
  <div class="min-h-screen flex bg-gray-50">
    <div class="w-3/4 flex flex-col px-42 py-12">
    <h1 class="text-2xl font-semibold mb-6">Payment</h1>

    <div class="w-full max-w-md space-y-4">
      <button class="w-full bg-black text-white py-3 rounded-lg flex justify-center items-center gap-2">
        <i class="fab fa-apple"></i> Apple Pay
      </button>
      <button class="w-full bg-purple-700 text-white py-3 rounded-lg flex justify-center items-center gap-2">
        <i class="fas fa-credit-card"></i> STC Pay
      </button>
    </div>

    <div class="flex items-center w-full max-w-md my-6">
      <hr class="flex-grow border-gray-300" />
      <span class="px-2 text-gray-400 text-sm">Or pay with your credit card</span>
      <hr class="flex-grow border-gray-300" />
    </div>

    <div class="w-full max-w-md space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1">Name on Card</label>
        <input
          type="text"
          placeholder="Name on card"
          class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      <div>
        <label class="block text-sm font-medium mb-1">
          Credit Card Information
        </label>

        <div class="grid grid-cols-2 ">
          <input
            type="text"
            placeholder="1234 5678 9101 1121"
            class="col-span-2 w-full border border-gray-300 rounded-t-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="text"
            placeholder="MM/YY"
            class="border border-gray-300 rounded-bl-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="text"
            placeholder="CVC"
            class="border border-gray-300 rounded-br-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>


      <button class="w-full bg-purple-700 text-white py-3 rounded-lg font-semibold">
        Pay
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

