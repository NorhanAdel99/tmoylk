<template>
  <transition name="fade" appear>
    <shared-ui-space mode="auth_space fixed-body-height">
      <shared-ui-container>
        <shared-ui-auth_container>
          <shared-ui-authTitle>
            <template v-slot:main_title>{{ $t("change_phone_num") }}</template>
            <template v-slot:sub_title>{{ $t("change_phone_num_msg") }}</template>
          </shared-ui-authTitle>
          <!-- Replace the placeholder text with meaningful content or remove this div if not needed -->

          <form @submit.prevent="sign_in">
            <div class="form-group mb-3">
              <label class="form-label" id="phone">
                {{ $t("phone_number") }}
                <span class="text-danger"> * </span>
              </label>
              <div class="with_cun_select">
                <input type="number" id="phone" class="main_input form-control text-start" v-model="phone"
                  :placeholder="$t('enter_new_phone')" />
                <div class="card d-flex justify-content-center dropdown_card">
                  <Dropdown v-model="selectedCountry" :options="countries" optionLabel="name">
                    <template #value="slotProps">
                      <div v-if="slotProps.value" class="flex-group-me gap-1">
                        <img :alt="slotProps.value.label" :title="slotProps.value.label"  :src="slotProps.value.image" style="width: 20px; height:20px; object-fit:contain" />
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
                        <div class="f-10">{{ slotProps.option.key }}</div>
                      </div>
                    </template>
                  </Dropdown>
                </div>
              </div>
            </div>
            <div class="flex-center">
              <shared-ui-btn :type="'submit'" mode="btn main_btn xlg mb-3">{{ $t("certain") }}</shared-ui-btn>
            </div>
          </form>
        </shared-ui-auth_container>
      </shared-ui-container>
    </shared-ui-space>
  </transition>
</template>

<script setup>
 definePageMeta({
  middleware: "site",
});
/*************** import **************** */
import img from "@/assets/imgs/saudi.png";
/*************** DATA **************** */
const countries = ref([]);
const code = ref("");
const phone = ref("");
const axios = useApi();
const selectedCountry = ref({ key: "+966", image: img });
const country_code = ref("+966");
const toast = useToast();
/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const sign_in = () => {
  // validation();
  code.value = selectedCountry.value.key.replace(/\+/g, "");
  const store = useAuthStore();
  const type = localStorage.getItem("type");
  axios.post(`${type}/change-phone-send-code`, { country_code: code.value, phone: phone.value }, {
    headers: {
      Authorization: `Bearer ${store.token}`
    }
  }).then((res) => {
    if (res.data.key == "success") {
      toast.add({
        severity: "success",
        detail: `${res.data.msg}`,
        life: 3000,
      })
      localStorage.setItem("newPhone", phone.value);

      localStorage.setItem("NewCountrycode", code.value);
      useRouter().push('/change_phone/confirmation_otp')
    }
    else {
      toast.add({
        severity: "error",
        detail: `${res.data.msg}`,
        life: 3000,
      })
    }
  })
};
const getCountries = () => {
  axios.get("countries").then((res) => {
    countries.value = res.data.data;
  });
};
/*************** Mounted **************** */
onMounted(() => {
  // country_code.value = useAuthStore().authUser.country_code;
  // phone.value = useAuthStore().authUser.phone;
  getCountries();
});
</script>
<style>
/* Example transition styles */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter,
.fade-leave-to

/* .fade-leave-active in <2.1.8 */
  {
  opacity: 0;
}
</style>