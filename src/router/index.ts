import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/home.vue';
import Faq from '@/views/faq.vue';
import Profile from '@/views/profile.vue';
import Wish from '@/views/wish.vue';
import Settings from '@/views/settings.vue';
import Pymment from '@/views/pyment.vue';
import Checkout from '@/views/checkout.vue';
import Details from '@/views/details.vue';



const routes = [
  {path: "/",name:"Home",component:Home,},
  {path: "/faq",name:"Faq",component:Faq,},
  {path: "/profile",name:"Profile",component:Profile,},
  {path: "/wish",name:"Wish",component:Wish,},
  {path: "/settings",name:"Settings",component:Settings,},
  {path: "/payment",name:"Payment",component:Pymment,},
  {path: "/checkout",name:"Checkout",component:Checkout,},
  {path: "/details",name:"Details",component:Details,},

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;



