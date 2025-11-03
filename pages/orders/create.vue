<template>
  <transition name="fade" appear>
    <shared-ui-space mode="fixed-body-height">
      <shared-ui-container>
        <shared-ui-auth_container>
          <shared-ui-authTitle>
            <template v-slot:main_title>{{
              $t("Request_financing_service")
            }}</template>
            <template v-slot:sub_title>{{ $t("enter_data") }}</template>
          </shared-ui-authTitle>
          <form @submit.prevent="create_order" ref="createOrder">
            <shared-inputs-main
              type="number"
              v-model="amount"
              name="amount"
              key="amount"
              :placeholder="$t('enter_the_amount')"
              @keyup="calculate_amount"
            >
              {{ $t("the_amount_required_for_financing") }}</shared-inputs-main
            >
            <div v-if="amountValid" class="error-message mb-2">
              {{ $t("enterValidAmount") }}
            </div>
            <div v-if="registerType === 'broker'" class="error-message mb-2">
              {{ $t("broker_commission") }} {{ commission }} {{ $t("rial") }}
            </div>

            <shared-inputs-main
              type="number"
              v-model="salary"
              name="monthlyIncome"
              key="monthlyIncome"
              :placeholder="$t('enter_monthly_Income')"
            >
              {{ $t("monthly_Income") }}</shared-inputs-main
            >
            <div v-if="monthlyIncomeValid" class="error-message mb-2">
              {{ $t("enterValidMonthlyIncome") }}
            </div>
            <shared-inputs-main
              type="text"
              v-model="work_location"
              name="workplace"
              key="workplace"
              :placeholder="$t('enter_workplace')"
            >
              {{ $t("workplace") }}</shared-inputs-main
            >
            <div v-if="workplaceValid" class="error-message mb-2">
              {{ $t("enterValidWorkplace") }}
            </div>
            <!-- Radio inputs for employment status -->
            <label class="form-label">
              <span class="m-end-5"> {{ $t("current_job") }}</span>
              <span class="text-danger">*</span>
            </label>
            <div class="d-flex gap-3 mb-3">
              <label for="radioOne" class="d-flex align-items-center gap-1">
                <input
                  id="radioOne"
                  class="radioInput"
                  type="radio"
                  hidden
                  checked
                  value="1"
                  v-model="has_work"
                  name=""
                />
                <div class="radioShape">
                  <div></div>
                </div>
                <span>{{ $t("yes") }}</span>
              </label>
              <label for="radioTwo" class="d-flex align-items-center gap-1">
                <input
                  id="radioTwo"
                  type="radio"
                  hidden
                  class="radioInput"
                  value="0"
                  v-model="has_work"
                  name=""
                />
                <div class="radioShape">
                  <div></div>
                </div>
                <span>{{ $t("no") }}</span>
              </label>
            </div>
            <div v-if="has_work_validation" class="error-message mb-2">
              {{ $t("enter_has_work_validation") }}
            </div>

            <shared-inputs-main
              type="text"
              v-model="work_name"
              name="employerName"
              key="employerName"
              :placeholder="$t('enter_name_of_employer')"
            >
              {{ $t("Name_of_employer") }}</shared-inputs-main
            >
            <div v-if="employerNameValid" class="error-message mb-2">
              {{ $t("enterValidEmployerName") }}
            </div>
            <shared-inputs-main
              type="text"
              v-model="details"
              name="governmentSupportPrograms"
              key="governmentSupportPrograms"
              :placeholder="$t('enter_text_details')"
              textarea
              :required="false"
            >
              {{ $t("Text_details") }}</shared-inputs-main
            >
            <!-- <div v-if="detailsValid" class="error-message mb-2">
                            {{ $t("entervalidDetails") }}
                        </div> -->

            <!-- <shared-inputs-main type="number" v-if="other_commitments == 1"
                            v-model="other_commitments_amount" name="liabilitiesAmount" key="liabilitiesAmount"
                            :placeholder="$t('enter_Amount_of_liabilities')">
                            {{ $t("Amount_of_liabilities") }} </shared-inputs-main>
                        <div v-if="financeValid && other_commitments == 1" class="error-message mb-2">
                            {{ $t("financeValid") }}
                        </div> -->

            <div class="d-flex align-items-center gap-3 mb-3">
              <label for="pdf" class="base-file-input mb-0">
                <a :href="pdfLink" target="_blank" v-if="selectedFile">
                  <font-awesome-icon :icon="['fas', 'file-pdf']" class="f-20" />
                  <!-- <span class="f-10 text-center"> {{ fileName }}</span> -->
                </a>
                <span v-if="!selectedFile" class="select">
                  <font-awesome-icon :icon="['fas', 'file-circle-plus']" />
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  @change="uploadPdf"
                  ref="pdfInput"
                  id="pdf"
                  hidden
                  name="salary_file"
                />
              </label>

              <!-- Additional Info -->
              <label for="pdf">
                <div class="mb-2 main_color font-bold">
                  <span class="m-end-5">
                    {{ $t("Salary_profile") }}
                  </span>
                  <span class="text-danger">{{ $t("salary_dist") }}</span>
                </div>
                <div class="btn choose_btn mb-2">{{ $t("choose") }}</div>
                <!-- <p>
                  {{ $t("Salary_profile_desc") }}
                </p> -->
              </label>
            </div>
            <div v-if="pdfValid" class="error-message mb-2">
              {{ $t("uploadValidPdf") }}
            </div>
            <!-- Second PDF Upload Component -->
            <div class="d-flex align-items-center gap-3 mb-3">
              <label for="pdf_acc" class="base-file-input mb-0">
                <a :href="pdfLink_acc" target="_blank" v-if="selectedFile_acc">
                  <font-awesome-icon :icon="['fas', 'file-pdf']" class="f-20" />
                </a>
                <span v-if="!selectedFile_acc" class="select">
                  <font-awesome-icon :icon="['fas', 'file-circle-plus']" />
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  @change="uploadPdf_acc"
                  ref="pdfInput"
                  id="pdf_acc"
                  hidden
                  name="account_statement"
                />
              </label>

              <!-- Additional Info -->
              <label for="pdf_acc">
                <div class="mb-2 main_color font-bold">
                  <span class="m-end-5">
                    {{ $t("Account_statement_file") }}
                  </span>
                  <span class="text-danger">
                    {{ $t("Account_statement_file_dist") }}
                  </span>
                </div>
                <div class="btn choose_btn mb-2">{{ $t("choose") }}</div>
              </label>
            </div>
            <!-- Second PDF Upload file  -->
            <div class="d-flex align-items-center gap-3 mb-3">
              <label for="credit_file" class="base-file-input mb-0">
                <a
                  :href="pdfLink_acc"
                  target="_blank"
                  v-if="selectedCredit_file"
                >
                  <font-awesome-icon :icon="['fas', 'file-pdf']" class="f-20" />
                  <!-- <span class="f-10 text-center"> {{ fileName }}</span> -->
                </a>
                <span v-if="!selectedCredit_file" class="select">
                  <font-awesome-icon :icon="['fas', 'file-circle-plus']" />
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  @change="uploadCredit_file"
                  ref="pdfInput"
                  id="credit_file"
                  hidden
                  name="credit_file"
                />
              </label>

              <!-- Additional Info -->
              <div>
                <div
                  class="mb-2 main_color font-bold d-flex align-items-center gap-2"
                >
                  <span class="m-end-5">
                    {{ $t("credit_file") }}
                  </span>

                  <div class="relative">
                    <div @click="show = !show" class="cursor-pointer">
                      <font-awesome-icon :icon="['fas', 'circle-question']" />
                    </div>
                    <div
                      v-if="show"
                      class="absolute z-50  text-white text-xs px-2 py-1 rounded shadow-lg transition duration-300 bg_main"
                      style="top: -40px; left: 0"
                    >
                      {{ tooltip_data }}
                    </div>
                  </div>
                  <span class="text-danger m-end-5">
                    {{ $t("for_credit_file") }}
                  </span>
                  <span class="text-muted">
                    {{ $t("optional") }}
                  </span>
                </div>
                <label for="credit_file" class="btn choose_btn mb-2">{{
                  $t("choose")
                }}</label>
                <!-- <p>
                  {{ $t("append_credit_file") }}
                </p> -->
              </div>
            </div>
            <div v-if="accPdfValid" class="error-message mb-2">
              {{ $t("accPdfValid") }}
            </div>

            <!-- ////////////////////--user--///////////////////// -->
            <div v-if="registerType === 'broker'" class="unrequired">
              <shared-ui-authTitle>
                <template v-slot:main_title>{{ $t("client_data") }}</template>
              </shared-ui-authTitle>
              <shared-inputs-main
                type="text"
                v-model="user_name"
                name="name"
                key="name"
                :placeholder="$t('enterFullName')"
              >
                {{ $t("fullName") }}</shared-inputs-main
              >
              <div v-if="nameValid" class="error-message mb-2">
                {{ $t("enterValidName") }}
              </div>
              <div class="form-group mb-3">
                <label class="form-label" id="phone">
                  {{ $t("phone_number") }}
                  <span class="text-danger"> * </span>
                </label>
                <div class="with_cun_select">
                  <input
                    type="number"
                    id="phone"
                    class="main_input form-control"
                    v-model="user_phone"
                    :placeholder="$t('enter_phone')"
                  />
                  <div class="card d-flex justify-content-center dropdown_card">
                    <Dropdown
                      v-model="selectedCountry"
                      :options="countries"
                      optionLabel="name"
                    >
                      <template #value="slotProps">
                        <div v-if="slotProps.value" class="flex-group-me gap-1">
                          <img
                            :alt="slotProps.value.label"
                            :title="slotProps.value.label"
                            :src="slotProps.value.image"
                            style="
                              width: 20px;
                              height: 20px;
                              object-fit: contain;
                            "
                          />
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
                          <img
                            :alt="slotProps.option.key"
                            :title="slotProps.option.key"
                            :src="slotProps.option.image"
                            width="20rem"
                            height="20px"
                          />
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
              <div class="form-group">
                <label class="form-label">
                  {{ $t("city") }}
                  <span class="text-danger">*</span>
                </label>
                <Dropdown
                  v-model="selectedCity"
                  variant="filled"
                  :options="cities"
                  optionLabel="name"
                  :placeholder="$t('select_city')"
                  class="w-100 mb-2"
                />
              </div>
              <div v-if="cityValid" class="error-message mb-2">
                {{ $t("cityValid") }}
              </div>
              <shared-inputs-main
                type="number"
                name="user_identity_id"
                key="id"
                :placeholder="$t('enter_id')"
                v-model="user_identity_id"
              >
                {{ $t("id") }}
              </shared-inputs-main>
              <div v-if="identity_valid" class="error-message mb-2">
                {{ $t("identity_valid") }}
              </div>
              <shared-inputs-uploadImg
                identifier
                upload
                :modelValue="user_identity_image"
                @removeImage="removeImage"
                name="identity_image"
                identifierId="identity_user_image_valid"
                @updateMyImgs="handleMyImgsUpdate3"
              >
                <template v-slot:title>{{ $t("idintify_id") }}</template>
                <template v-slot:sub_title>{{ $t("select_id") }}</template>
              </shared-inputs-uploadImg>

              <div v-if="identity_image_valid" class="error-message mb-2">
                {{ $t("identity_image_valid") }}
              </div>
            </div>
            <div class="flex-center">
              <shared-ui-btn
                type="submit"
                class="btn main_btn xlg"
                v-if="!loading"
              >
                {{ $t("send") }}
              </shared-ui-btn>
              <shared-ui-btn
                type="submit"
                class="btn main_btn disabled xlg"
                v-if="loading"
              >
                <font-awesome-icon :icon="['fas', 'spinner']" class="spin" />
              </shared-ui-btn>
            </div>
          </form>
        </shared-ui-auth_container>
      </shared-ui-container>
      <Dialog
        v-model:visible="done_dialog"
        modal
        :style="{ width: '30rem' }"
        class="create_modal"
      >
        <div class="flex-center flex-column">
          <img
            src="../../assets/images/modal_img.svg"
            alt="done"
            title="done"
            class="mb-5 dialog_img"
          />
          <h5 class="mb-5 font-bold text-dark">{{ msg }}</h5>
          <shared-ui-btn mode="btn main_btn " link to="/">
            {{ $t("home") }}
          </shared-ui-btn>
        </div>
      </Dialog>
    </shared-ui-space>
  </transition>
</template>

<script setup>
import Tooltip from "primevue/tooltip";
import img from "../../../assets/imgs/saudi.svg";

definePageMeta({
  middleware: "site",
});
/*************** import **************** */
/*************** DATA **************** */
const show = ref(false);
const file = ref(null);
const fileName = ref("");
const fileUrl = ref("");
const countries = ref([]);
const code = ref("");
const phone = ref("");
const axios = useApi();
const amount = ref("");
const toast = useToast();
const selectedCountry = ref({ key: "+966", image: img });
const cities = ref([]);
const salary = ref("");
const other_commitments_amount = ref("");
const other_commitments = ref("");
const has_work = ref("1");
const work_name = ref("");
const work_location = ref("");
const home_status = ref("");
const user_name = ref("");
const commission = ref(0);
const details = ref("");
const user_identity_id = ref("");
const user_phone = ref("");
const registerType = ref("");
//##################### validatio keys #################### //
const identity_valid = ref(false);
const workplaceValid = ref(false);
const pdf = ref(null);
const token = ref(null);
const guarantor_identity_image = ref(null);
const selectedCity = ref(null);
const has_work_validation = ref(false);
const identity_image_valid = ref(false);
const amountValid = ref(false);
const monthlyIncomeValid = ref(false);
const familyMembersValid = ref(false);
const accPdfValid = ref(false);
const pdfValid = ref(false);
const detailsValid = ref(false);
const employerNameValid = ref(false);
const nameValid = ref(false);
const phoneValidNum = ref(false);
const financeValid = ref(false);
const allValid = ref();
const selectedFile = ref(null);
const selectedFile_acc = ref(null);
const selectedCredit_file = ref(null);
const tooltip_data = ref("");
const createOrder = ref();
const validationMessage = ref("");
const loading = ref(false);
const user_identity_image = ref(null);
const cityValid = ref(false);
const done_dialog = ref(false);
const msg = ref();
/*************** Computed **************** */
/*************** Props **************** */

/*************** Methods **************** */
// Function to handle file removal
// const removeFile = () => {
//     pdf.value = null;
// };

const handleMyImgsUpdate3 = (newImageUrl) => {
  user_identity_image.value = newImageUrl;
};

////////////////////////////////////////////
const isPDF = computed(() => {
  if (selectedFile.value && selectedFile.value.type === "application/pdf") {
    return true;
  } else {
    return false;
  }
});

const pdfLink = computed(() => {
  if (isPDF.value) {
    return URL.createObjectURL(selectedFile.value);
  } else {
    return "";
  }
});
const uploadPdf = (e) => {
  selectedFile.value = e.target.files[0];
  fileName.value = e.target.files[0].name;
  if (!isPDF.value) {
    // If the selected file is not a PDF, display an error message
    validationMessage.value = "Please select a PDF file.";
    return;
  }
};
// const removePdf = () => {
//   selectedFile.value = "";
//   isPDF.value = false;
// };
const isPDF_acc = computed(() => {
  return (
    selectedFile_acc.value && selectedFile_acc.value.type === "application/pdf"
  );
});

const pdfLink_acc = computed(() => {
  if (isPDF_acc.value) {
    return URL.createObjectURL(selectedFile_acc.value);
  }
  return "";
});

const uploadPdf_acc = (e) => {
  selectedFile_acc.value = e.target.files[0];
  fileName.value = e.target.files[0].name;
  validationMessage.value = isPDF_acc.value
    ? ""
    : "Please select a valid PDF file.";
};

const uploadCredit_file = (e) => {
  selectedCredit_file.value = e.target.files[0];
  fileName.value = e.target.files[0].name;
};
///////////////////////////////////////////
const validateForm = () => {
  // Standard field validations
  amountValid.value = !amount.value.trim();
  monthlyIncomeValid.value = !salary.value.trim();
  pdfValid.value = !selectedFile.value;
  accPdfValid.value = !selectedFile_acc.value;
  nameValid.value = !user_name.value.trim();
  const phoneNumber = user_phone.value.toString();
  phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber);
  const identityNum = user_identity_id.value.toString();
  identity_valid.value = !/^\d{10,16}$/.test(identityNum);

  cityValid.value = !selectedCity.value;

  identity_image_valid.value = !user_identity_image.value;

  has_work_validation.value = !has_work.value.trim();
  // detailsValid.value = !details.value.trim();

  employerNameValid.value = !work_name.value.trim();

  workplaceValid.value = !work_location.value.trim();

  // Combine all validations for the final result
  if (localStorage.getItem("type") === "user") {
    allValid.value = !(
      amountValid.value ||
      monthlyIncomeValid.value ||
      pdfValid.value ||
      accPdfValid.value ||
      //    detailsValid.value ||
      employerNameValid.value ||
      workplaceValid.value ||
      has_work_validation.value
    );
    return allValid.value;
  } else {
    allValid.value = !(
      amountValid.value ||
      monthlyIncomeValid.value ||
      pdfValid.value ||
      accPdfValid.value ||
      cityValid.value ||
      employerNameValid.value ||
      workplaceValid.value ||
      has_work_validation.value
    );

    return allValid.value;
  }
  ؤ;
};

const create_order = () => {
  if (!validateForm()) {
    return;
  }
  const formData = new FormData(createOrder.value);
  formData.append("amount", amount.value);
  formData.append("salary", salary.value);
  formData.append("has_work", has_work.value);
  formData.append("details", details.value);
  formData.append("work_name", work_name.value);
  formData.append("work_location", work_location.value);

  // Append broker-related details
  if (registerType.value == "broker") {
    formData.append("user_name", user_name.value);
    formData.append("user_phone", user_phone.value);
    formData.append("user_identity_id", user_identity_id.value);
    formData.append("city_id", selectedCity.value.id);
  }

  loading.value = true;

  axios
    .post(`/${registerType.value}/create-order`, formData, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      if (res.data.key == "success") {
        toast.add({
          severity: "success",
          detail: `${res.data.msg}`,
          life: 3000,
        });
        // navigateTo("/orders/thank_u_page");
        done_dialog.value = true;
        msg.value = res.data.msg;
      } else {
        toast.add({
          severity: "error",
          detail: `${res.data.msg}`,
          life: 3000,
        });
      }
      loading.value = false;
    })
    .catch((err) => {
      toast.add({
        severity: "error",
        detail: `${err}`,
        life: 3000,
      });
      loading.value = false;
    });
};

const calculate_amount = () => {
  axios
    .get(`user/get-broker-commission-value?amount=${amount.value}`)
    .then((res) => {
      if (res.data.key == "success") {
        commission.value = res.data.data[0];
      }
    });
};

const getCountries = () => {
  axios.get("countries").then((res) => {
    countries.value = res.data.data;
  });
};
const get_settings = () => {
  axios.get("settings").then((res) => {
    if (res.data.key == "success") {
      tooltip_data.value = res.data.data.credit_text;
    }
  });
};
/*************** Mounted **************** */
onMounted(() => {
  get_settings();
  getCountries();
  token.value = useAuthStore().token;
  registerType.value = localStorage.getItem("type");
  useGlobalStore().getCities();
  setTimeout(() => {
    cities.value = useGlobalStore().cities;
  }, 2000);
});
</script>
<style lang="scss">
.base-file-input {
  width: 80px;
  height: 80px;
  border-radius: 10px;
  border: 1px solid #0b0156;
  padding: 5px;
  margin-bottom: 15px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f6f6f6;
  color: #b3b3b3;
  font-size: 25px;

  &.identifier {
    background: #f6f6f6;
    border: 1px solid #f6f6f6;
  }

  .select img {
    width: 35px;
    height: 35px;
    object-fit: contain;
  }
}

.pdf-preview-link {
  text-decoration: none;
  color: #0b0156;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
}

.choose_btn {
  padding: 2px 25px;
  font-size: 10px !important;
  font-weight: bold;
  color: white;
  background-color: #0b0156;
  border-radius: 5px;
}

.editIcon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 0;
  bottom: 0;
  background-color: #0b0156;
  border-radius: 50%;
  cursor: pointer;

  img {
    width: 70%;
    height: 70%;
  }
}

.spin {
  animation-name: rotate;
  animation-duration: 5s;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
}

@keyframes rotate {
  from {
    transform: rotate(-360deg);
  }

  to {
    transform: rotate(360deg);
  }
}

.unrequired {
  .text-danger {
    display: none;
  }
}

.Guarantor_details .text-danger {
  display: none;
}
.create_modal .p-dialog-content {
  padding: 20px !important;
  padding-top: 0 !important;
}
.create_modal .p-dialog-header {
  padding: 10px !important;
}
.transition {
  transition: all 0.3s ease;
}
.bg_main {
  background-color: #0b0156;
}
</style>
