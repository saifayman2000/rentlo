<template>
  <section class="bg-gradient-to-br from-[#F8FBFF] to-white py-24 relative overflow-hidden">
    
    <div class="max-w-3xl mx-auto px-6 text-center ">
      <h2 class="text-[70px] font-bold text-gray-900 relative">
        Frequently Asked <br />
        Questions
        <span class="absolute top-20 left-20 w-2 h-2 bg-blue-400 rounded-full"></span>
        <span class="absolute top-40 right-32 w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
        <span class="absolute bottom-20 left-1/2 w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
      </h2>

      <p class="text-gray-400 mt-3 text-sm">
        These are the answers to our most frequently <br />
        asked questions
      </p>

      <Accordion
        :activeIndex="0"
        class="mt-12 space-y-4  text-left faq-accordion"
      >
        <AccordionTab
          v-for="(item, index) in faqs"
          :key="index"
          :header="item.q"
        >
          <p class="text-sm  text-gray-500 leading-relaxed">
            {{ item.a }}
          </p>
        </AccordionTab>
      </Accordion>

      <div class="mt-16">
        <h4 class="font-semibold text-[30px] text-gray-900">
          Still have questions?
        </h4>

        <p class="text-gray-400 text-sm mt-2">
          If you cannot find answer to your question in our FAQ, you can always contact us.
          <br />
          Please connect with our friendly team, we will answer shortly.
        </p>

        <Button
          label="Contact Us"
          class="mt-6! px-12! py-4.5! text-sm! rounded-full! bg-purple-600! border-0! hover:bg-purple-700!"
        />
      </div>
    </div>
  </section>
</template>
<script setup>
import Accordion from "primevue/accordion";
import AccordionTab from "primevue/accordiontab";
import Button from "primevue/button";

const faqs = [
  {
    q: "How does Rentlo work?",
    a: "Rentlo is a B2B platform that helps growing Yachts & Cars rental businesses in Saudi Arabia and all over the world.",
  },
  {
    q: "What do I need to book a car on rentlo?",
    a: "You only need a valid driving license and basic personal information.",
  },
  {
    q: "Can I get my car delivered to me?",
    a: "Yes, delivery service is available depending on your location.",
  },
  {
    q: "Does Rentlo supports the business with dashboards?",
    a: "Yes, Rentlo provides dashboards and analytics tools.",
  },
  {
    q: "Do I need my own insurance?",
    a: "Insurance options are available with each booking.",
  },
  {
    q: "Does the cars packages has car fleet?",
    a: "Yes, packages include full fleet management.",
  },
];
</script>