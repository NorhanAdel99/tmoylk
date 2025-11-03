<template>
    <form @submit.prevent="update_profile" ref="registerForm">
        <site-views-title>
            <slot></slot>
        </site-views-title>
        <!-- v-bind="image_sent === true ? { key: image } :{} " -->
        <shared-inputs-uploadImg upload :modelValue="image" :key="imageKey" @removeImage="removeImage" name="image"
            @updateMyImgs="handleMyImgsUpdate" id="image">
            {{imageKey}}
        </shared-inputs-uploadImg>


        <!-- <div  class="containUserImg mx-auto mb-3 " class="containpreview_edit">
            <img :src="image" alt="" />
        </div> -->

        <div v-if="imageValid" class="error-message mb-2">
            {{ $t("Require_image") }}
        </div>
        <shared-inputs-main type="text" :disabled="disabled" v-model="name" name="name" key="name"
            :placeholder="$t('enterFullName')">
            {{ $t("fullName") }}</shared-inputs-main>
        <shared-inputs-main v-if="edit = false" :disabled="disabled" type="text" v-model="name" name="name" key="name"
            :placeholder="$t('enterFullName')">
            {{ $t("fullName") }}</shared-inputs-main>
        <div v-if="nameValid" class="error-message mb-2">
            {{ $t("enterValidName") }}
        </div>

        <shared-inputs-main type="email" name="email" key="email" :placeholder="$t('enter_email')" v-model="email">
            {{ $t("email") }}</shared-inputs-main>
        <div v-if="emailValid" class="error-message mb-2">
            {{ $t("isEmailValid") }}
        </div>

        <div class="form-group">
            <label class="form-label">
                {{ $t("city") }}
                <span class="text-danger">*</span>
            </label>
            <Dropdown v-model="selectedCity" variant="filled" :options="cities" optionLabel="name"
                :placeholder="$t('select_city')" class="w-100 mb-2" />

        </div>
        <div v-if="cityValid" class="error-message mb-2">
            {{ $t("cityValid") }}
        </div>
        <shared-inputs-main type="number" name="id" key="id" :placeholder="$t('enter_id')" v-model="identity_id">
            {{ $t("id") }} </shared-inputs-main>
        <div v-if="identity_valid" class="error-message mb-2">
            {{ $t("identity_valid") }}
        </div>

        <shared-inputs-uploadImg identifier v-if="identity_image != null"  upload :key="identity_key" :modelValue="identity_image" @removeImage="removeImage"
            name="identity_image" identifierId="identity_image_valid" @updateMyImgs="handleMyImgsUpdate2">
            <template v-slot:title>{{ $t("idintify_id") }}</template>
            <template v-slot:sub_title>{{ $t("select_id") }}</template>
        </shared-inputs-uploadImg>
    

        <div v-if="identity_image_valid" class="error-message mb-2">
            {{ $t("identity_image_valid") }}
        </div>
        <div class="d-flex gap-2 align-items-center mb-3" v-if="edit = false">
            <label for="checkBox" class="congtainCheck">
                <input id="checkBox" type="checkbox" class="checkInput" checked hidden />
                <div class="checkShape">
                    <font-awesome-icon :icon="['fas', 'check']" />
                </div>
            </label>
            <NuxtLink to="/terms_and_conditions" class="underline-text font-bold">
                <span>{{ $t("accept") }} </span>
                <span class="main_color text-decoration-underline"> {{
                    $t("termConditions")
                }}</span>
            </NuxtLink>
        </div>
        <div v-if="checkValid" class="error-message mb-2">
            {{ $t("Please agree to the terms") }}
        </div>

        <div class="flex-center">
            <shared-ui-btn mode="btn main_btn rounded-2 xlg mb-3">
                {{ $t("certain") }}</shared-ui-btn>
        </div>
        <NuxtLink to="/auth/login" class="text-center d-block font-bold" v-if="edit = false">
            <span class="m-end-5">
                {{ $t("You_have_an_account") }}</span>
            <span class="main_color ">
                {{ $t("login") }}</span>
        </NuxtLink>
    </form>
</template>
<script setup>
/*************** import **************** */
import img from "../../../assets/imgs/saudi.svg";
/*************** DATA **************** */
const user = ref()
const countries = ref([]);
const code = ref("");
const phone = ref("");
const axios = useApi();
const token = ref("")
const identity_image = ref(null);
const selectedCity = ref(null);
const cities = ref([]);
const name = ref("");
const email = ref("");
const image = ref(null);
const identity_id = ref("");
const registerForm = ref(null);
const identity_image_valid = ref(false);
const identity_id_valid = ref(false);
const identity_valid = ref(false);
const cityValid = ref(false);
const checkValid = ref(false);
const nameValid = ref(false);
const emailValid = ref(false);
const imageValid = ref(false);
const allValid = ref();
const toast = useToast();
const imageKey = ref('image');
const identity_key = ref('identity_image');
// const image_sent = ref(true);
const image_sent = computed(() => {
    return true
})
/*************** Computed **************** */

/*************** Props **************** */
defineProps({
    edit: {
        type: Boolean,
        required: false,
        default: false
    }
})
/*************** Methods **************** */
const handleMyImgsUpdate = (newImageUrl) => {
   
    image.value = newImageUrl;
};

const handleMyImgsUpdate2 = (newImageUrl) => {
    identity_image.value = newImageUrl;
};

const validateForm = () => {

    // Validate name
    nameValid.value = !name.value.trim();

    // Validate email
    emailValid.value = !email.value.trim() || !/\S+@\S+\.\S+/.test(email.value);

    // Validate image
    imageValid.value = !image.value;
    // Validate image
    identity_image_valid.value = !identity_image.value;

    // Validate identity ID
    identity_id_valid.value = !identity_id.value;

    // Validate phone number
    const phoneNumber = phone.value.toString();
    // Validate phone number
    const identityNum = identity_id.value.toString();
    identity_valid.value = !/^\d{10,16}$/.test(identityNum) || !identity_id.value;

    // Validate city
    cityValid.value =
        selectedCity.value == null ||
        selectedCity.value == undefined ||
        selectedCity.value == "";

    // Determine overall form validity
    allValid.value = !(
        nameValid.value ||
        emailValid.value ||
        cityValid.value ||
        imageValid.value ||
        identity_id_valid.value ||
        identity_id_valid.value
    );
    return allValid.value; // Return whether the form is valid
};
const getImageKey = () => {
    return image_sent.value ? image.value : null;
};
const update_profile = () => {
    imageKey.value = ''; // Reset key on image removal
    identity_key.value = '';
    if (!validateForm()) {
        return;
    }
    const formData = new FormData(registerForm.value);
    // image_sent.value = false;

    formData.append("name", name.value);
    formData.append("email", email.value);
    formData.append("lang", localStorage.getItem("lang") || "ar");
    formData.append("city_id", selectedCity.value.id);
    formData.append("identity_id", identity_id.value);
    const type = localStorage.getItem('type')
    axios
        .post(`${type}/update-profile?_method=put`, formData, {
            headers: { Authorization: `Bearer ${token.value}` }
        })
        .then((res) => {

            if (res.data.key == "success") {
                useAuthStore().setUser(res.data.data);
                localStorage.setItem("phone", phone.value);
                localStorage.setItem("country_code", code.value);

                toast.add({
                    severity: "success",
                    detail: `${res.data.msg}`,
                    life: 3000,
                });

                navigateTo("/settings");
            } else {
                toast.add({
                    detail: `${res.data.msg}`,
                    life: 3000,
                    severity: "error",
                });
            }
        })
        .catch((err) => {
            toast.add({
                detail: `${err}`,
                life: 3000,
                severity: "error",
            });
        });
};
const resetKey = () => {
    imageKey.value = image.value; // Set the key back to default
    identity_key.value = identity_image.value;
};
/*************** Mounted **************** */
onMounted(() => {
    const store = useAuthStore();
    token.value = store.token
    user.value = store.authUser
    name.value = user.value.name
    phone.value = user.value.phone
    email.value = user.value.email
    image.value = user.value.image
    selectedCity.value = user.value.city
    identity_id.value = user.value.identity_id
    identity_image.value = user.value.identity_image
    useGlobalStore().getCities();
    setTimeout(() => {
        cities.value = useGlobalStore().cities;

    }, 2000)
    resetKey()
})
</script>
