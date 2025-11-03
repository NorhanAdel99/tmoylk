<template>

   <!-- Google Tag Manager (noscript) -->
   <noscript>
    <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MVCRRXCJ"
      height="0" width="0" style="display:none;visibility:hidden"></iframe>
  </noscript>
  <!-- End Google Tag Manager (noscript) -->

  <layout_site_header />
  <NuxtPage />
  <layout_site_footer />
  <div class="d-flex gap-3">
    <section class="call-buton" v-if="!loading">
      <a
        class="cc-calto-action-ripple"
        :href="`https://api.whatsapp.com/send?phone=${whatsapp}&text=Hello!%20Got%20your%20reference%20from%20Website...`"
        id="fixedWhatsAppIcon"
        target="_blank"
        ><font-awesome-icon :icon="['fab', 'whatsapp']" class="f-20" />
      </a>
    </section>
    <section class="call-buton" v-if="!loading">
      <a class="cc-calto-action-ripple call" :href="`tel:${phone}`"
        ><font-awesome-icon :icon="['fas', 'phone']" class="f-20" />
      </a>
    </section>
  </div>
</template>

<script setup>
/*************** DATA **************** */
// const islogin = ref(false)
const phone = ref("");
const axios = useApi();
const loading = ref(true);
const whatsapp = ref("");

/*************** Methods **************** */
const get_data = () => {
  axios.get("settings").then((res) => {
    if (res.data.key == "success") {
      whatsapp.value = res.data.data.whatsapp;
      phone.value = res.data.data.phone;
      loading.value = false;
    }
  });
};
/*************** Mounted **************** */
onMounted(() => {
  get_data();
});
</script>

<style lang="scss">
.call-buton {
  .cc-calto-action-ripple {
    z-index: 99999;
    position: fixed;
    right: 1rem;
    bottom: 8rem;
    background: #27ec00;
    width: 3rem;
    height: 3rem;
    // padding: 0.5rem;
    border-radius: 100%;
    box-sizing: border-box;
    color: #ffffff;
    animation: cc-calto-action-ripple 0.6s linear infinite;
    display: flex;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    text-align: center;
    svg {
      width: 28px !important;
      height: 28px !important;
    }
    &.call {
      bottom: 3rem !important;
      svg {
        width: 22px !important;
        height: 22px !important;
      }
    }
  }
}

// .call-buton .cc-calto-action-ripple i {
//   -webkit-transition: 0.3s ease;
//   transition: 0.3s ease;
//   font-size: 2.2rem;
// }
// .call-buton .cc-calto-action-ripple:hover i {
//   -webkit-transform: rotate(135deg);
//   transform: rotate(135deg);
// }

@-webkit-keyframes cc-calto-action-ripple {
  0% {
    -webkit-box-shadow: 0 4px 10px rgba(75, 236, 0, 0.2),
      0 0 0 0 rgba(75, 236, 0, 0.2), 0 0 0 5px rgba(67, 236, 0, 0.2),
      0 0 0 10px rgba(94, 236, 0, 0.2);
    box-shadow: 0 4px 10px rgba(20, 236, 0, 0.2), 0 0 0 0 rgba(114, 236, 0, 0.2),
      0 0 0 5px rgba(0, 236, 31, 0.2), 0 0 0 10px rgba(28, 236, 0, 0.2);
  }
  100% {
    -webkit-box-shadow: 0 4px 10px rgba(67, 236, 0, 0.2),
      0 0 0 5px rgba(75, 236, 0, 0.2), 0 0 0 10px rgba(106, 236, 0, 0.2),
      0 0 0 20px rgba(28, 236, 0, 0);
    box-shadow: 0 4px 10px rgba(236, 139, 0, 0.2),
      0 0 0 5px rgba(55, 236, 0, 0.2), 0 0 0 10px rgba(0, 236, 0, 0.2),
      0 0 0 20px rgba(236, 139, 0, 0);
  }
}

@keyframes cc-calto-action-ripple {
  0% {
    -webkit-box-shadow: 0 4px 10px rgba(75, 236, 0, 0.2),
      0 0 0 0 rgba(75, 236, 0, 0.2), 0 0 0 5px rgba(28, 236, 0, 0.2),
      0 0 0 10px rgba(28, 236, 0, 0.2);
    box-shadow: 0 4px 10px rgba(0, 236, 31, 0.2), 0 0 0 0 rgba(126, 236, 0, 0.2),
      0 0 0 5px rgba(94, 236, 0, 0.2), 0 0 0 10px rgba(86, 236, 0, 0.2);
  }
  100% {
    -webkit-box-shadow: 0 4px 10px rgba(165, 236, 0, 0.2),
      0 0 0 5px rgba(0, 236, 12, 0.2), 0 0 0 10px rgba(67, 236, 0, 0.2),
      0 0 0 20px rgba(236, 139, 0, 0);
    box-shadow: 0 4px 10px rgba(67, 236, 0, 0.2),
      0 0 0 5px rgba(86, 236, 0, 0.2), 0 0 0 10px rgba(47, 236, 0, 0.2),
      0 0 0 20px rgba(86, 236, 0, 0);
  }
}
</style>

