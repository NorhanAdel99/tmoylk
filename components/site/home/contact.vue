<template>
    <transition>
        <shared-ui-space>
            <shared-ui-container>
                <div class="row justify-content-center">
                    <div class="col-lg-10 col-md-12 ">
                        <div class="d-flex align-items-center justify-content-sm-between position-relative justify-content-center ">
                            <img src="../../../assets/images/contact2.webp" alt="contact" title="contact"  class="contactImg">
                            <div class="contact_desc">
                                <h6 class="first-title">{{ $t('contact_title') }}</h6>
                                <skeleton v-if="!phone" width="100px" height="20px" class="m-auto"></skeleton>

                                <h6 v-else >
                                    <img src="../../../assets/images/call.webp" alt="icon" title="icon"  class="icon">
                                    <a class="main_color tnd_title" :href="`tel:${phone}`"> {{ phone }}</a>

                                </h6>
                            </div>
                            <img src="../../../assets/images/c1.webp" alt="contact" title="conatct"  class="contactImg">
                        </div>
                    </div>
                </div>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
</template>

<script setup>

const phone = ref("");

// Fetch the phone number when the component is mounted
onMounted(() => {
    const store = useGlobalStore();
    store.getHome();
    
    // Wait for the store to be updated
    setTimeout(() => {
        phone.value = store.home.phone;
    }, 3000); // Consider using async/await or a reactive method if possible for better control
});
</script>
