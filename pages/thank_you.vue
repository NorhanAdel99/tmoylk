<template>
  <transition name="fade" appear>
    <shared-ui-space class="fixed-body-height flex-center"> 
      <shared-ui-container>
        <shared-ui-auth_container>
          <div>
            <div class="flex-center flex-column">
              <img
                src="@/assets/images/modal_img.svg"
                alt="done"
                title="done"
                class="mb-5 dialog_img"
              />
              <h5 class="mb-5 font-bold text-dark">
                {{ $t('thank_you') }}
              </h5>
              <p class="mb-5">
                {{ $t('thank_you_desc') }}
              </p>
              <shared-ui-btn mode="btn main_btn " link to="/">
                {{ $t("home") }}
              </shared-ui-btn>
            </div>
          </div>
        </shared-ui-auth_container>
      </shared-ui-container>
    </shared-ui-space>
  </transition>
</template>
<script setup>
definePageMeta({
  middleware: "site",
});
onMounted(() => {
  useGlobalStore().set_route("");
});
</script>
