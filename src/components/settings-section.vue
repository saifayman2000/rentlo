<template>
  <div class="w-full min-h-screen bg-[#F8F8FC] p-4 md:p-10 flex justify-center">
    <div class="bg-white w-full md:w-4/5 xl:w-3/5 rounded-3xl p-6 md:p-12 shadow">
      <div class="flex items-center gap-3 mb-10">
        <button class="p-2 rounded-full hover:bg-gray-100 transition">
          <i class="pi pi-arrow-left text-xl"></i>
        </button>
        <h1 class="text-2xl font-semibold">Settings</h1>
      </div>

      <div class="flex flex-col md:flex-row items-center  gap-6 mb-12">
        <img
          src="@/assets/img/profile-pic.png"
          class="w-40 h-40 rounded-full object-cover"
        />

        <div class="flex-1">
          <h2 class="text-lg font-semibold">Profile Photo</h2>
          <p class="text-sm text-gray-500">Update or remove your profile photo.</p>
        </div>

        <div class="flex flex-col gap-3 mt-4 md:mt-0">
          <button class="px-5 py-2 bg-purple-600 text-white rounded-lg">Upload</button>
          <button class="px-5 py-2 border border-gray-300 rounded-lg">Remove</button>
        </div>
      </div>

      <form class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm mb-1">Full Name</label>
          <input type="text" placeholder="Salma Ahmed Gamal" class="w-full p-3 focus:outline-none border border-gray-300 rounded-xl" />
        </div>

        <div>
          <label class="block text-sm mb-1">Email Address</label>
          <input type="email" placeholder="Salmagamal70@gmail.com" class="w-full p-3 focus:outline-none border border-gray-300 rounded-xl" />
        </div>

        <div>
          <label class="block text-sm mb-1">Phone Number</label>
          <input type="text" placeholder="+966 12345 567 890"   class="w-full p-3 focus:outline-none border border-gray-300 rounded-xl" />
        </div>

        <div>
          <label class="block text-sm mb-1">Birthday</label>
          <div class="relative">
            <input type="date"  value="15-06-1999" class="w-full p-3 focus:outline-none border-gray-300 border rounded-xl" />
          </div>
        </div>

        <div>
          <label class="block text-sm mb-1">Drive License ID</label>
          <input type="text" placeholder="9036412804512" class="w-full p-3 border border-gray-300 focus:outline-none rounded-xl" />
        </div>

        <div>
          <label class="block text-sm mb-1">Verification ID</label>
          <input type="text" placeholder="9036412804512" class="w-full p-3 border border-gray-300 focus:outline-none rounded-xl" />
        </div>
      </form>

      <div class="flex justify-end gap-4 mt-10">
        <button class="px-6 py-3 border border-gray-300 rounded-xl">Discard</button>
        <button class="px-6 py-3 bg-purple-600 text-white rounded-xl">Update</button>
      </div>
    </div>
  </div>
</template>

