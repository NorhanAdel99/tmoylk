<template>
  <div v-if="showSplash" class="splash">
    <img src="@/assets/imgs/logo.svg" class="logo" alt="مؤكد" />
    <div class="spinner">
      <div class="rect1"></div>
      <div class="rect2"></div>
      <div class="rect3"></div>
      <div class="rect4"></div>
      <div class="rect5"></div>
    </div>
  </div>
  <div v-else>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <Toast />
  </div>
</template>
<script setup>
import { useHead } from "@vueuse/head";

useHead({
  script: [
    {
      hid: "organization-schema", // Unique identifier
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        url: "https://tammk.com",
        logo: "https://tammk.com/logo.png",
      }),
    },
  ],
});
const showSplash = ref(true);
onMounted(() => {
  setTimeout(() => {
    showSplash.value = false;
  }, 1000);
});
</script>

<style lang="scss">
.splash {
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 50000;
  position: absolute;
  height: 100vh;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  .logo {
    height: 250px;
    max-width: 100%;
  }
  .spinner {
    margin: 20px auto;
    width: 100px;
    height: 50px;
    text-align: center;
    font-size: 10px;
    > div {
      background-color: #0b0156;
      height: 100%;
      width: 5px;
      display: inline-block;
      margin-inline: 2px;
      -webkit-animation: stretchdelay 1.2s infinite ease-in-out;
      animation: stretchdelay 1.2s infinite ease-in-out;
    }
    .rect2 {
      -webkit-animation-delay: -1.1s;
      animation-delay: -1.1s;
    }
    .rect3 {
      -webkit-animation-delay: -1s;
      animation-delay: -1s;
    }
    .rect4 {
      -webkit-animation-delay: -0.9s;
      animation-delay: -0.9s;
    }
    .rect5 {
      -webkit-animation-delay: -0.8s;
      animation-delay: -0.8s;
    }
  }

  @-webkit-keyframes stretchdelay {
    0%,
    40%,
    100% {
      -webkit-transform: scaleY(0.4);
    }
    20% {
      -webkit-transform: scaleY(1);
    }
  }

  @keyframes stretchdelay {
    0%,
    40%,
    100% {
      transform: scaleY(0.4);
      -webkit-transform: scaleY(0.4);
    }
    20% {
      transform: scaleY(1);
      -webkit-transform: scaleY(1);
    }
  }
}

@media screen and (max-width: 768px) {
  .splash {
    .logo {
      height: 150px;
    }
  }
}
</style>
