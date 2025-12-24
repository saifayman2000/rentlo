<template>

  <Dialog  :closable="false" class="p-4!" modal :style="{ width: '500px' }" >
    <div class="p-2 text-center text-[25px] font-semibold transform  relative">
      <Button icon="pi pi-times"  class="text-black! bg-transparent! border-gray-200! rounded-full! absolute! top-0! right-0! text-base!" @click="visible = false">
      </Button>
      Login
    </div>
    <div class="px-12">
      <form class="flex flex-col gap-4 mt-4 ">
        <label for="" class="font-semibold">
          Phone or Email
        </label>
        <input type="text" placeholder="Username" class="px-4! mb-2 py-3 border! border-gray-300! rounded-xl! focus:outline-none! focus:ring-2! focus:ring-purple-500!" />
        <label for="" class="font-semibold">
          Password
        </label>
        <input type="password" placeholder="Password" class="px-4! py-3 border! border-gray-300! rounded-xl! focus:outline-none! focus:ring-2! focus:ring-purple-500!" />
        <button class="text-right text-sky-600! text-sm! font-semibold! cursor-pointer!">
          Forget Password?
        </button>
        <Button label="Login" class="w-full! bg-purple-600! hover:bg-purple-700! text-white! border-purple-600! rounded-md! text-sm! font-semibold!" />
      </form>
    </div>
  </Dialog>
  <Dialog  :closable="false" class="p-4!" modal :style="{ width: '500px' }" >
    <div class="p-2 text-center text-[25px] font-semibold transform  relative">
      <Button icon="pi pi-times"  class="text-black! bg-transparent! border-gray-200! rounded-full! absolute! top-0! right-0! text-base!" @click="visible = false">
      </Button>
      Create Account
    </div>
    <div class="px-12">
      <form class="flex flex-col gap-4 mt-4 ">
        <label for="" class="font-semibold">
          Full Name
        </label>
        <input type="text" placeholder="Type Name" class="px-4! mb-2 py-3 border! border-gray-300! rounded-xl! focus:outline-none! focus:ring-2! focus:ring-purple-500!" />
        <label for="" class="font-semibold">
          Phone Number
        </label>
        <input type="text" placeholder="Type Number" class="px-4! mb-2 py-3 border! border-gray-300! rounded-xl! focus:outline-none! focus:ring-2! focus:ring-purple-500!" />
        <label for="" class="font-semibold">
          Email Address
        </label>
        <input type="text" placeholder="Type Email" class="px-4! mb-2 py-3 border! border-gray-300! rounded-xl! focus:outline-none! focus:ring-2! focus:ring-purple-500!" />
        <label for="" class="font-semibold">
          Password
        </label>
        <input type="password" placeholder="Type Password" class="px-4! mb-2 py-3 border! border-gray-300! rounded-xl! focus:outline-none! focus:ring-2! focus:ring-purple-500!" />
       
        <label for="" class="font-semibold">
          Confirm Password
        </label>
        <input type="password" placeholder="Type Password" class="px-4!  mb-4 py-3 border! border-gray-300! rounded-xl! focus:outline-none! focus:ring-2! focus:ring-purple-500!" />
       
        
        <Button label="Create Account" class="w-full! bg-purple-600! hover:bg-purple-700! text-white! border-purple-600! rounded-md! text-sm! font-semibold!" />
      </form>
    </div>
  </Dialog>
  <Dialog  :maskStyle="{ backgroundColor: 'transparent' }" modal :closable="false" class="p-4!" :style="{ width: '500px' }" >
    <div class="p-2 text-center text-[25px] font-semibold transform  relative">
      <Button icon="pi pi-times"  class="text-black! bg-transparent! border-gray-200! rounded-full! absolute! top-0! right-0! text-base!" @click="visible = false">
      </Button>
      Forgot Password
    </div>
    <div class="px-12">
      <form class="flex flex-col gap-4 mt-4 ">
        <label for="" class="font-semibold">
          Phone or Email
        </label>
        <input type="password" placeholder="Type phone number or email" class="px-4!  mb-4 py-3 border! border-gray-300! rounded-xl! focus:outline-none! focus:ring-2! focus:ring-purple-500!" />
       
        
        <Button label="Login" class="w-full! bg-purple-600! hover:bg-purple-700! text-white! border-purple-600! rounded-md! text-sm! font-semibold!" />
      </form>
    </div>
  </Dialog>
  <Dialog v-model:visible="visible" :maskStyle="{ backgroundColor: 'transparent' }" modal :closable="false" class="p-4!" :style="{ width: '500px' }" >
    <div class="p-2 text-center text-[25px] font-semibold transform  relative">
      <Button icon="pi pi-times"  class="text-black! bg-transparent! border-gray-200! rounded-full! absolute! top-0! right-0! text-base!" @click="visible = false">
      </Button>
      Reset Password
    </div>
    <div class="px-12">
      <form class="flex flex-col gap-4 mt-4 ">
        <label for="" class="font-semibold">
          New Password
        </label>
        <input type="password" placeholder="Type Password" class="px-4!  mb-2 py-3 border! border-gray-300! rounded-xl! focus:outline-none! focus:ring-2! focus:ring-purple-500!" />
       
        <label for="" class="font-semibold">
          Confirm Password
        </label>
        <input type="password" placeholder="Type Password" class="px-4!  mb-4 py-3 border! border-gray-300! rounded-xl! focus:outline-none! focus:ring-2! focus:ring-purple-500!" />
       
        
        <Button label="Login" class="w-full! bg-purple-600! hover:bg-purple-700! text-white! border-purple-600! rounded-md! text-sm! font-semibold!" />
      </form>
    </div>
  </Dialog>
  <Navbar>
  <Button label="login" class="px-6! py-2! bg-purple-600! hover:bg-purple-700! text-white! rounded-full! text-sm! font-semibold! border-purple-600!" @click="openDialog('login')" />
  </Navbar>
  <Header/>
  <Popular/>
  <Browse/>
  <How/>
  <Footer/>
</template>


<script setup>
import Header from '@/components/header.vue';
import Popular from '@/components/popular.vue';
import Footer from '@/components/footer.vue'
import Navbar from '../components/navbar.vue'
import Browse from '@/components/browse.vue';
import How from '@/components/how.vue';
import Dialog from 'primevue/dialog';
import Button from 'primevue/button';
import { ref, computed } from 'vue'

const visible = ref(null)

const openDialog = (name) => {
  visible.value = name
}

const isDialogOpen = (name) => computed({
  get: () => visible.value === name,
  set: (val) => visible.value = val ? name : null
})
</script>