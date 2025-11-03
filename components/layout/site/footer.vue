<template>
  <transition>
    <footer>
      <div class="footer-content py-4">
        <div class="container">
          <div class="row align-items-baseline justify-content-between">
            <div class="col-lg-2">
              <img src="../../../assets/images/logo2.webp" alt="logo" title="logo"  class="footer_logo mb-3" />
            </div>
            <div class="col-lg-2">
              <ul>
                <li>
                  <NuxtLink to="/" class="footer_link mb-3">
                    {{ $t("main_page") }}</NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/about_us" class="footer_link mb-3">
                    {{ $t("about_us") }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
            <div class="col-lg-2">
              <ul>
                <li>
                  <NuxtLink  class="footer_link mb-3" @click="request">
                    {{ $t("my_requsets") }}</NuxtLink>
                </li>
                <li>
                  <NuxtLink class="footer_link mb-3" @click="profile">
                    {{ $t("profile") }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
            <div class="col-lg-2">
              <ul>
                <li>
                  <NuxtLink to="/terms_and_conditions" class="footer_link mb-3">
                    {{ $t("terms_and_conditions") }}</NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/privacy_policy" class="footer_link mb-3">
                    {{ $t("privacy_policy") }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
            <div class="col-lg-2">
              <ul>
                <li>
                  <NuxtLink to="/contact_us" class="footer_link mb-3">
                    {{ $t("contact_us") }}</NuxtLink>
                </li>
             

              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="copyright py-2">
        <div class="container">
          <div
            class=" text-light flex-wrap d-flex align-items-center justify-content-between justify-content-sm-center gap-20">
            <div>{{ $t("rights") }}</div>
            <div class="flex-between gap-3" v-if="socials">
              <NuxtLink v-for="link in socials" :key="link.id" :to="link.link" target="_blank">
                {{ link.key }}
              <img :src="link.icon" :alt="link.key" class="socialImg"  :title="link.key" >
              </NuxtLink>
            </div>
            <div>{{ $t("awamer") }}</div>
          </div>
        </div>
      </div>
    </footer>
  </transition>
</template>

<script setup>
const socials = ref([]);
const toast = useToast();
const { t } = useI18n();
/*************** DATA **************** */

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const profile = () => {
  const store = useAuthStore();
  if(store.isLoggedIn === false){
    toast.add({ severity: "error",detail: t("Please_login_to_access_this_page") , life: 3000 });
  }
  else{
    navigateTo('/profile')

  }
}

const request = () => {
  const store = useAuthStore();
  if(store.isLoggedIn === false){
    toast.add({ severity: "error",detail: t("Please_login_to_access_this_page") , life: 3000 });
  }
  else{
    navigateTo('/orders')

  }
}
/*************** Mounted **************** */
onMounted(() => {
  // const store = useGlobalStore();
  // store.getHome();

  // setTimeout(() => {
  //   socials.value = useGlobalStore().home.socials
  // }, 3000)

})
watch(() => useGlobalStore().home , (newValue) => {
  if(newValue){
    socials.value = useGlobalStore().home.socials
  }
})
</script>
<style></style>