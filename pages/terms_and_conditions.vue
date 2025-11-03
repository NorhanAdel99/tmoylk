<template>
  <transition>
    <shared-ui-space class="fixed-body-height">
      <shared-ui-container>
     <shared-terms_and_conditions></shared-terms_and_conditions>

      </shared-ui-container>
    </shared-ui-space>
  </transition>
</template>
<script setup>
/*************** DATA **************** */
const terms = ref("");
const axios = useApi();
const loading = ref(true);
const title = ref("")
/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const get_terms = () => {
  axios.get("user/terms").then((res) => {
    if (res.data.key == "success") {
      loading.value = false
      terms.value = res.data.data.content
      title.value = res.data.data.title
    }
  })
}
/*************** Mounted **************** */
onMounted(() => {
  get_terms();
})
</script>
