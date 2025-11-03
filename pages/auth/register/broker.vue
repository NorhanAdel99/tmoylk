<template>
    <transition name="fade" appear>
        <shared-ui-space mode="auth_space fixed-body-height">
            <shared-ui-container>
                <shared-ui-auth_container>
                    <shared-ui-authTitle>
                        <template v-slot:main_title>{{ $t("new_logIn") }}</template>
                        <template v-slot:sub_title>{{ $t("newLoginsubTitle") }}</template>
                    </shared-ui-authTitle>
                    <!-- Replace the placeholder text with meaningful content or remove this div if not needed -->

                    <form @submit.prevent="client_sign_up" ref="registerForm">
                        <shared-inputs-uploadImg upload :modelValue="image" @removeImage="removeImage" name="image"
                            @updateMyImgs="handleMyImgsUpdate" id="image">
                        </shared-inputs-uploadImg>

                        <!-- <div v-if="imageValid" class="error-message mb-2">
                            {{ $t("Require_image") }}
                        </div> -->
                        <shared-inputs-main type="text" v-model="name" name="name" key="name"
                            :placeholder="$t('enterFullName')">
                            {{ $t("fullName") }}</shared-inputs-main>
                        <div v-if="nameValid" class="error-message mb-2">
                            {{ $t("enterValidName") }}
                        </div>
                        <div class="form-group mb-3">
                            <label class="form-label" id="phone">
                                {{ $t("phone_number") }}
                                <span class="text-danger"> * </span>
                            </label>
                            <div class="with_cun_select">
                                <input type="number" id="phone" class="main_input form-control" v-model="phone"
                                    :placeholder="$t('enter_phone')" />
                                <div class="card d-flex justify-content-center dropdown_card">
                                    <Dropdown v-model="selectedCountry" :options="countries" optionLabel="name">
                                        <template #value="slotProps">
                                            <div v-if="slotProps.value" class="flex-group-me gap-1">
                                                <img :alt="slotProps.value.label"  :title="slotProps.value.label" :src="slotProps.value.image"
                                                    style="width: 20px; height:20px; object-fit:contain" />
                                                <div class="f-10">
                                                    {{ slotProps.value.key }}
                                                </div>
                                            </div>
                                            <span v-else>
                                                {{ slotProps.placeholder }}
                                            </span>
                                        </template>
                                        <template #option="slotProps">
                                            <div class="flex-group-me gap-1">
                                                <img :alt="slotProps.option.key" :src="slotProps.option.image"
                                                    width="20rem" :title="slotProps.option.key" >
                                                <div>{{ slotProps.option.key }}</div>
                                            </div>
                                        </template>
                                    </Dropdown>
                                </div>
                            </div>
                        </div>

                        <div v-if="phoneValidNum" class="error-message mb-2">
                            {{ $t("phoneValide") }}
                        </div>
                        <shared-inputs-main type="email" name="email" key="email" :placeholder="$t('enter_email')"
                            v-model="email">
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
                        <shared-inputs-main type="text" v-model="Previous_experiences" name="Previous_experiences"
                            key="Previous_experiences" :placeholder="$t('enter_Previous_experiences')">
                            {{ $t("Previous_experiences") }}</shared-inputs-main>
                        <div v-if="Previous_experiences_valid" class="error-message mb-2">
                            {{ $t("enterValidPrevious_experiences") }}
                        </div>
                        <shared-inputs-main type="number" name="id" key="id" :placeholder="$t('enter_id')"
                            v-model="identity_id">
                            {{ $t("id") }} </shared-inputs-main>
                        <div v-if="identity_valid" class="error-message mb-2">
                            {{ $t("identity_valid") }}
                        </div>
                        <div class="mb-3">
                            <shared-inputs-uploadImg identifier upload :modelValue="identity_image"
                                @removeImage="removeImage" name="identity_image" identifierId="identity_image_valid" class="image_id"
                                @updateMyImgs="handleMyImgsUpdate2">
                                <template v-slot:title>{{ $t("idintify_id") }}</template>
                                <template v-slot:sub_title>{{ $t("select_id") }}</template>
                            </shared-inputs-uploadImg>

                            <!-- <div v-if="identity_image_valid" class="error-message mb-2">
                                {{ $t("identity_image_valid") }}
                            </div> -->
                        </div>


                        <div class="mb-3">
                            <shared-inputs-upload_multi_imgs :onRemove="handleImageRemove" :modelValue="images"
                                @updateMyImgs="handleImageUpdate" :images="images" identifierId="certificates" 
                                class="base-image-inputSm">
                                <template v-slot:title>{{ $t("Previous_experiences_images") }}</template>
                                <template v-slot:sub_title>{{ $t("Previous_experiences_images_desc") }}</template>
                            </shared-inputs-upload_multi_imgs>

                            <!-- <div v-if="Previous_experiences_images_valid" class="error-message mb-2">
                                {{ $t("Previous_experiences_images_valid") }}
                            </div> -->
                        </div>

                        <div class="d-flex gap-2 align-items-center mb-3">
                            <label for="checkBox" class="congtainCheck">
                                <input id="checkBox" type="checkbox" class="checkInput" hidden />
                                <div class="checkShape">
                                    <font-awesome-icon :icon="['fas', 'check']" />
                                </div>
                            </label>
                            <div class="underline-text font-bold" type="button">
                                <span>{{ $t("accept") }} </span>
                                <span class="main_color text-decoration-underline" @click="visible = true"> {{
                                    $t("termConditions")
                                }}</span>
                            </div>
                        </div>
                        <div v-if="checkValid" class="error-message mb-2">
                            {{ $t("Please agree to the terms") }}
                        </div>

                        <div class="flex-center">
                            <shared-ui-btn mode="btn main_btn rounded-2 xlg mb-3">
                                {{ $t("register") }}</shared-ui-btn>
                        </div>
                        <NuxtLink to="/auth/login/acc_type" class="text-center d-block font-bold">
                            <span class="m-end-5">
                                {{ $t("You_have_an_account") }}</span>
                            <span class="main_color ">
                                {{ $t("login") }}</span>
                        </NuxtLink>
                    </form>
                </shared-ui-auth_container>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
    <Dialog v-model:visible="visible" modal :header="title" :style="{ width: '50vw' }"
        :breakpoints="{ '1199px': '75vw', '575px': '90vw' }">
        <p> {{ terms }}</p>

    </Dialog>
</template>

<script setup>
definePageMeta({
    middleware: "site",
});
/*************** import **************** */
import img from "~/assets/imgs/saudi.svg"

/*************** DATA **************** */
const countries = ref([]);
const code = ref("");
const phone = ref("");
const axios = useApi();
const visible = ref(false);
const selectedCountry = ref({ key: "+966", image: img });
const identity_image = ref(null);
const selectedCity = ref(null);
const cities = ref([]);
const name = ref("");
const email = ref("");
const Previous_experiences = ref("");
const image = ref(null);
const identity_id = ref("");
const registerForm = ref(null);
const images = ref([]);
// const identity_image_valid = ref(false);
const identity_id_valid = ref(false);
const identity_valid = ref(false);
const phoneValidNum = ref(false);
const cityValid = ref(false);
const checkValid = ref(false);
const nameValid = ref(false);
const emailValid = ref(false);
// const imageValid = ref(false);
const Previous_experiences_images_valid = ref(false);
const Previous_experiences_valid = ref(false);
const selectedImages = ref([]);
const allValid = ref();
const toast = useToast();
const terms = ref('');
const title = ref('')

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const handleMyImgsUpdate = (newImageUrl) => {
    image.value = newImageUrl;
};

const handleMyImgsUpdate2 = (newImageUrl) => {
    identity_image.value = newImageUrl;
};

const validateForm = () => {
    const checkBox = document.getElementById("checkBox");
    checkValid.value = !checkBox.checked;
    nameValid.value = !name.value.trim();
    Previous_experiences_valid.value = !Previous_experiences.value;
    emailValid.value = !email.value.trim() || !/\S+@\S+\.\S+/.test(email.value);
    // imageValid.value = !image.value;
    // identity_image_valid.value = !identity_image.value;

    identity_id_valid.value = !identity_id.value;
    const phoneNumber = phone.value.toString();
    phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber) || !phone.value;
    const identityNum = identity_id.value.toString();
    identity_valid.value = !/^\d{10,16}$/.test(identityNum) || !identity_id.value;
    cityValid.value =
        selectedCity.value == null ||
        selectedCity.value == undefined ||
        selectedCity.value == "";
    // Determine overall form validity
    allValid.value = !(
        //  imageValid.value ||
        nameValid.value ||
        emailValid.value ||
        phoneValidNum.value ||
        cityValid.value ||
        identity_id_valid.value ||
        identity_id_valid.value 
    );
    return allValid.value;
};
const handleImageUpdate = (updatedImages) => {
    selectedImages.value = updatedImages;
};
const handleImageRemove = (index) => {
    selectedImages.value.splice(index, 1);
    this.$emit("updateMyImgs", selectedImages.value);
};
const getCountries = () => {
    axios.get("countries").then((res) => {
        countries.value = res.data.data;
    });
};

const client_sign_up = () => {
    code.value = selectedCountry?.value?.key?.replace(/\+/g, "");
    if (!validateForm()) {
        return;
    }
    const formData = new FormData(registerForm.value);
    formData.append("name", name.value);
    formData.append("phone", phone.value);
    formData.append("country_code", code.value);
    formData.append("email", email.value);
    formData.append("lang", localStorage.getItem("lang") || "ar");
    formData.append("city_id", selectedCity.value.id);
    formData.append("identity_id", identity_id.value);
    formData.append("experiences", Previous_experiences.value);
    for (let i = 0; i < selectedImages.value.length; i++) {
        const sIm = selectedImages.value;
        sIm[i].file ? formData.append("experiences_files[]", sIm[i].file) : "";
    }
    axios
        .post("broker/sign-up", formData)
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
                navigateTo("/auth/register/otp");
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
/*************** Mounted **************** */
onMounted(() => {
    getCountries();
    useGlobalStore().getCities();
    useGlobalStore().get_terms();

    setTimeout(() => {
        cities.value = useGlobalStore().cities;
        terms.value = useGlobalStore().terms;
        title.value = useGlobalStore().title;
    }, 2000)
})

</script>
