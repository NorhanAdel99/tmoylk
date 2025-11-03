<template>
  <transition>
    <header>
      <!-- Google Tag Manager (noscript) -->
      <noscript>
        <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NVDS9L9Z" height="0" width="0"
          style="display:none;visibility:hidden"></iframe>
      </noscript>

      <div class="container">
        <div class="flex-between">
          <NuxtLink to="/" class="d-block">
            <img src="@/assets/images/logo.webp" class="headerLogo"  title="logo" alt="logo" />
          </NuxtLink>
          <ul class="main_nav headerNav  gap-md-3 flex-wrap justify-contentlg--between justify-content-md-center">
            <li>
              <NuxtLink to="/" class="mainLink">{{ $t("main_page") }}</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/about_us" class="mainLink">{{ $t("about_us") }}</NuxtLink>
            </li>
            <li>
              <NuxtLink @click="checkLogin('/orders')" :class="['mainLink', { active: isActive('/orders') }]">
                {{ $t("financing_orders") }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/terms_and_conditions" class="mainLink">{{ $t("terms_and_conditions") }}</NuxtLink>
            </li>
            <li>
              <a href="https://blog.tammk.com/" class="mainLink" target="_blank"> {{ $t("plog") }}</a>
            </li>
            <li>
              <NuxtLink to="/contact_us" class="mainLink">{{ $t("contact_us") }}</NuxtLink>
            </li>
          </ul>
          <div class="d-flex align-items-center icons_gap">
            <NuxtLink @click="checkLogin('/notifications')" class="position-relative">
              <img src="@/assets/images/Bell.webp" alt="bell" title="bell"  class="notificationIcon" />
              <div v-if="Count > 0">
                <Badge :value="Count" severity="danger" class="icon_count"></Badge>
              </div>
            </NuxtLink>
            <shared_lang></shared_lang>
            <NuxtLink class="call_us " to="/contact_us" v-tooltip="$t('contact_us')">

              <font-awesome-icon :icon="['fas', 'phone']" />
            </NuxtLink>
            <shared_ui_btn mode="btn main_btn btn_mobile" link to="/auth/login/acc_type" v-if="!loggedIn">
              <!-- {{ $t("logIn") }} -->
              <p class="desktop">
                {{ $t("logIn") }}</p>
              <p  class="mobile" v-tooltip="$t('logIn')" ><font-awesome-icon :icon="['fas', 'user']" /></p>

            </shared_ui_btn>
            <layout_site_profile_dropdown v-else-if="loggedIn"></layout_site_profile_dropdown>
            <div class="main_menu burger-icon wh-color" @click="toggleActive">
              <span></span><span></span><span></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  </transition>
</template>

<script setup>
// Imports
import { useAuthStore } from "~/stores/auth";
import { useRoute, useRouter } from "vue-router";
import { useToast } from "primevue/usetoast";
import { computed, watch, onMounted } from "vue";
import { useI18n } from 'vue-i18n';

// Data
const { currentRoute } = useRouter();
const toast = useToast();
const { t } = useI18n();
const route = useRoute();

const loggedIn = computed(() => {
  if (process.client) {
    return useAuthStore().isLoggedIn;
  }
  return false;
});

const Count = computed(() => {
  if (process.client) {
    return useAuthStore().isCount;
  }
});

// Methods
const checkLogin = (route) => {
  if (!loggedIn.value) {
    toast.add({
      severity: "error",
      detail: t('login_first'),
      life: 3000,
    });
    navigateTo("/auth/login/acc_type");
  } else {
    navigateTo(`${route}`);
  }
}

const isActive = (route) => {
  return currentRoute.value.path.startsWith(route);
};

const toggleActive = (e) => {
  const nav = document.querySelector(".headerNav");
  const burgerIcon = document.querySelector(".burger-icon");
  if (nav && burgerIcon) {
    nav.classList.toggle("active");
    burgerIcon.classList.toggle("active");
  }
  e.stopPropagation();
};

const stopPropagation = (e) => {
  e.stopPropagation();
};

watch(() => route.path, (newPath, oldPath) => {
  useAuthStore().GetCount();
  console.log('Route changed from', oldPath, 'to', newPath, useAuthStore().isCount);
});



onMounted(() => {
  useAuthStore().GetCount();

  if (process.client) {
    // Create and inject the GTM script dynamically in the <head>
    const script = document.createElement('script')
    script.innerHTML = `
      (function(w,d,s,l,i){
        w[l]=w[l]||[];
        w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
        var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),
            dl=l!='dataLayer'?'&l='+l:'';
        j.async=true;
        j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
        f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-NVDS9L9Z');
    `
    script.async = true
    document.head.appendChild(script)
  }
});

</script>

<style lang="scss">
.call_us {
  width: 30px;
  height: 30px;
  border-radius: 5px;
  text-align: center;
  line-height: 30px;
  /* color: white ; */
  font-size: 15px;

  @media(min-width: 768px) {
    display: none;
  }
}

.icons_gap {
  gap: 15px;

  @media (max-width:425px) {}
}
</style>
