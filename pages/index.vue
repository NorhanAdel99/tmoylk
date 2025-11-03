<template>
  <site-home-slider></site-home-slider>
  <shared-aboutUs home></shared-aboutUs>
  <site-home-financing_requests_panner
    v-if="loggedIn"
  ></site-home-financing_requests_panner>
  <div></div>
  <site-home-SignUpType v-if="!loggedIn"></site-home-SignUpType>
  <site-home-contact></site-home-contact>

</template>
<script setup>

/*************** Computed **************** */
const loggedIn = computed(() => {
  if (process.client) {
    return useAuthStore().isLoggedIn;
  }
  return false;
});
</script>
