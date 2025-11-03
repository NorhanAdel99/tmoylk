<template>
    <transition name="fade" appear>
      <shared-ui-space mode="auth_space fixed-body-height">
        <shared-ui-container>
          <shared-ui-auth_container>
            <shared-ui-authTitle>
              <template v-slot:main_title>{{ $t("verficationCode") }}</template>
              <template v-slot:sub_title>{{ $t("please_send_vc") }}</template>
            </shared-ui-authTitle>
            <!-- Replace the placeholder text with meaningful content or remove this div if not needed -->
  
            <form @submit.prevent="activation">
              <shared-inputs-main
                mode="form-control"
                :placeholder="$t('enterVerificationCode')"
                v-model="code"
                type="number"
              >
                {{ $t("verficationCode") }}</shared-inputs-main
              >
              <div class="flex-center">
                <shared-ui-btn
                  :type="'submit'"
                  mode="btn main_btn xlg m-auto mb-3"
                  >{{ $t("certain") }}</shared-ui-btn
                >
              </div>
              <div
                class="d-flex align-items-center justify-content-center gap-2 w-100"
              >
                <div class="text-center d-block main_color dontRecivecode">
                  {{ $t("Didnot_you_receive_a_code") }}
                </div>
  
                <div class="text-center" v-if="timerRunning">
                  {{ timer }} {{ $t("seconds") }}
                </div>
                <button
                  type="button"
                  class="resendCodeBtn"
                  :disabled="disabledBtn"
                  @click="resendCode"
                >
                  {{ $t("Resend") }}
                </button>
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
  /*************** DATA **************** */
  
  // import { useAuthStore } from "~/store/auth";
  
  const timer = ref(60);
  const timerRunning = ref(false);
  const disabledBtn = ref(false);
  const code = ref("");
  const phone = ref("");
  const countryCode = ref("");
  const axios = useApi();
  const toast = useToast();
  const token = ref("")
  /*************** Computed **************** */
  
  /*************** Props **************** */
  
  /*************** Methods **************** */
  const startCounter = () => {
    timerRunning.value = true;
    disabledBtn.value = true;
    const interval = setInterval(() => {
      timer.value--;
      if (timer.value === 0) {
        clearInterval(interval);
        timerRunning.value = false;
        disabledBtn.value = false;
      }
    }, 1000);
  };
  const resendCode = () => {
    disabledBtn.value = false;
    const type = localStorage.getItem("type");
    axios
      .post(
        `${type}/change-phone-resend-code`,{
          phone: phone.value,
          country_code: countryCode.value
        },{
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        }
      )
      .then((res) => {
        if (res.data.key == "success") {
          // clearInput();
          toast.add({
            detail: `${res.data.msg}`,
            life: 3000,
            severity: "success",
          });
          timer.value = 60;
          startCounter();
        } else {
          toast.add({
            severity: "error",
            detail: `${res.data.msg}`,
            life: 3000,
          });
        }
      })
      .catch((err) => {
        toast.add({ severity: "error", detail: `${err}`, life: 3000 });
      });
  };
  

  const  activation = () => {
    const store = useAuthStore() 
    const type = localStorage.getItem("type");
      axios
        .post(`${type}/change-phone-check-code`, { code:code.value} , {
          headers: {
           Authorization: `Bearer ${token.value}`,
          },
        })
        .then((res) => {
          let msg = res.data.msg
          if (res.data.key === "success") {
            toast.add({
            severity: "success",
            detail: `${res.data.msg}`,
            life: 3000,
          });
            useRouter().push('/settings/main/change_phone');
          } else {
            toast.add({
            severity: "error",
            detail: `${res.data.msg}`,
            life: 3000,
          });
          }
        })
        .catch((error) => {
          toast.add({
            severity: "error",
            detail: `${error}`,
            life: 3000,
          });
        });
    }
  /*************** Mounted **************** */
  onMounted(() => {
    token.value = useAuthStore().token;
    countryCode.value = useAuthStore().authUser.country_code;
    phone.value = useAuthStore().authUser.phone;
    const type = localStorage.getItem("type");
    axios.get(`${type}/check-old-phone`, {
      headers: {
        Authorization: `Bearer ${useAuthStore().token}`,
      }
    }).then((res) => {
      if (res.data.key == "success") {  
        toast.add({
          severity: "success",
          detail: `${res.data.msg}`,
          life: 3000,
        })
      } else {
        toast.add({
          severity: "error",
          detail: `${res.data.msg}`,
          life: 3000,
        })
      }
  });

    startCounter();
  });

  </script>
      
     
      <style>
  /* Example transition styles */
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.5s;
  }
  .fade-enter, .fade-leave-to /* .fade-leave-active in <2.1.8 */ {
    opacity: 0;
  }
  </style>
      