<template>
    <transition>
        <shared-ui-space class="fixed-body-height">
            <shared-ui-container>
                <site-views-title> {{ $t("settings") }}</site-views-title>
                <div class="row justify-content-center">
                    <div class="col-lg-8">
                        <NuxtLink to="/profile/edit" class="settingLink mb-3">
                            <p class="font-bold">{{ $t("edit_persola_profils") }}</p>
                        </NuxtLink>
                        <NuxtLink to="/change_phone/otp" class="settingLink  mb-3">
                            <p class="font-bold">{{ $t("edit_phone") }}</p>
                        </NuxtLink>
                        <div class="settingLink background-danger text-light" @click="deleteAcc">
                            <p class="font-bold">{{ $t("delete_acc") }}</p>
                        </div>
                    </div>
                </div>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
    <Dialog v-model:visible="deleteAccDialog" modal :style="{ width: '30rem' }" class="deleteAcc">
        <div class="inner_dialog text-center">
            <h6 class="mb-3 text-center font-bolder ">
                {{ $t("sure_delete") }}
            </h6>
            <p class="text-muted mb-3"> {{ $t("sure_delete_text") }}</p>

        </div>
        <div class="d-flex justify-content-center gap-2">
            <button type="button" class="btn btn-danger f-50 " @click="confirmDelete">{{ $t("yes") }}</button>
            <shared-ui-btn type="button" @click="deleteAccDialog = false" class="btn main_btn f-50 rounded-2">
                {{ $t("no") }}</shared-ui-btn>

        </div>
    </Dialog>
</template>

<script setup>
definePageMeta({
  middleware: "site",
});

/*************** data **************** */
const deleteAccDialog = ref(false);

/*************** Methods **************** */
const deleteAcc = () => {
    deleteAccDialog.value = true;
}
const confirmDelete = () => {
    deleteAccDialog.value = false;
    const store = useAuthStore();
    store.deleteAccountHandler();
}
/*************** Mounted **************** */
</script>
<style >
.deleteAcc .p-dialog-header{
    display: none !important;
}
.deleteAcc .p-dialog-content{
    background: #ffffff;
    color: #4b5563;
    padding: 30px;
    border-radius: 6px;
}
</style>
