<template>
    <transition>
        <div>
            <div v-if="loading" class="s-space">
                <shared-ui-container>
                    <Skeleton width="20rem" height="2rem" class="mb-3 m-auto" />
                    <Skeleton width="100%" height="2rem" class="mb-3" v-for="i in 9" :key="i" />

                </shared-ui-container>
            </div>
            <shared-ui-space v-if="orderDetails">
                <site-views-title> {{ $t("order-details") }}</site-views-title>
                <div class="order_status " :class='[{ "green-status ": orderDetails.statusText == "تم التمويل" },
                { "yellow-status": orderDetails.statusText == "قيد المراجعة من الادارة" },
                { "yellow-status": orderDetails.statusText == "قيد المراجعة من الادارة" },

                { "dangerous-status": orderDetails.statusText == " رفض التمويل من الادارة" } , "text-light"]' v-if="orderDetails">
                 {{ orderDetails.statusText }}</div>
                <div class="order-details mb-3" v-if="orderDetails">
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('order_number') }}
                                </p>
                                <p>
                                    {{ orderDetails.order_num }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('The_amount_required_for_financing') }}
                                </p>
                                <p>
                                    {{ orderDetails.amount }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Financing_term') }}
                                </p>
                                <p>
                                    {{ orderDetails.duration }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Purpose_of_financing') }}
                                </p>
                                <p>
                                    {{ orderDetails.reason }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Payment_method') }}
                                </p>
                                <p>
                                    {{ orderDetails.pay_type }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Monthly_income') }}
                                </p>
                                <p>
                                    {{ orderDetails.salary }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Source_of_income') }}
                                </p>
                                <p>
                                    {{ orderDetails.salary_source }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Name_of_employer') }}
                                </p>
                                <p>
                                    {{ orderDetails.work_location }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Workplace') }}
                                </p>
                                <p>
                                    {{ orderDetails.work_location }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Current_job') }}
                                </p>
                                <p>
                                    {{ orderDetails.current_work }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>


                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Other_financial_obligations') }}
                                </p>
                                <p v-if="orderDetails.other_commitments == '1'">
                                    {{ $t('yes') }}
                                </p>
                                <p v-else> {{ $t('no') }} </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content" v-if="orderDetails.other_commitments == '1'">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('The_amount_of_monthly_obligations') }}
                                </p>
                                <p>
                                    {{ orderDetails.other_commitments_amount }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('House_condition') }}
                                </p>
                                <p v-if="orderDetails.other_commitments == '1'">
                                    {{ $t('ownership') }}
                                </p>
                                <p v-if="orderDetails.other_commitments == '0'">
                                    {{ $t('rent') }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>



                    <!-- <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Text_details') }}
                                </p>
                                <p>
                                    {{ orderDetails.notes}}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div> -->

                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Guarantor_name') }}
                                </p>
                                <p>
                                    {{ orderDetails.guarantor_name }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('ID_number') }}
                                </p>
                                <p>
                                    {{ orderDetails.guarantor_identity_id }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Number_of_family_members') }}
                                </p>
                                <p>
                                    {{ orderDetails.family_count }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                    <div class="content"
                        v-if="orderDetails.has_government_support != 0 && orderDetails.has_government_support != null">
                        <shared-ui-container>
                            <div class="flex-between">
                                <p>
                                    {{ $t('Government_support_programs') }}
                                </p>
                                <p>
                                    {{ orderDetails.government_program }}
                                </p>
                            </div>
                        </shared-ui-container>

                    </div>
                </div>
                <shared-ui-container class="mb-3">
                    <div class="d-flex gap-3 align-items-center">
                        <div class="">
                            <div class="font-bold mb-3">
                                {{ $t('A_copy_of_the_guarantor’s_ID') }}
                            </div>
                            <div class="contain_identity_image sm d-block ">
                                <Image :src="orderDetails.guarantor_identity_image" alt="Image" class="identity_image"
                                    preview />
                            </div>
                        </div>
                        <div class="">
                            <div class="font-bold mb-3">
                                {{ $t('Salary_profile') }}
                            </div>
                            <a :href="orderDetails.salary_file" class="d-block" target="_blank">
                                <img src="@/assets/images/pdf.webp" alt="pdf" title="pdf" class="orderImgs"  />
                            </a>
                        </div>
                        <div class="">
                            <div class="font-bold mb-3">
                                {{ $t('Account_statement_file') }}
                            </div>
                            <a :href="orderDetails.account_statement" class="d-block" target="_blank">
                                <img src="@/assets/images/pdf.webp" alt="pdf" title="pdf" class="orderImgs"  />
                            </a>
                        </div>
                    </div>
                </shared-ui-container>
                <div class="order-details" v-if="orderDetails.statusText == ' رفض التمويل من الادارة'">
                    <div class="content p-3">
                        <shared-ui-container>
                          
                                <h6 class="mb-3 text-danger  font-bolder border-bottom-dashed pb-3 mb-3">
                                    {{ $t('refused_reason') }}
                                </h6>
                                <p class="main_color font-bold">
                                    {{ orderDetails.cancel_reason }}
                                </p>
                        </shared-ui-container>
                    </div>
                </div>

            </shared-ui-space>
            <div v-if="no_data">
                <shared-ui-space div class=" fixed-body-height flex-center">
                    <shared_no_data>
                        {{ $t('no_orders') }}
                    </shared_no_data>
                </shared-ui-space>
            </div>
        </div>
    </transition>
</template>
<script setup>
definePageMeta({
    middleware: "site",
});
/*************** DATA **************** */
const token = ref("");
const route = useRoute();
const axios = useApi();
const orderDetails = ref(null);
const loading = ref(true);
const no_data = ref(false);
/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const order_Details = () => {
    const type = localStorage.getItem('type')
    axios
        .get(`${type}/order-details/${route.params.id}`, {
            headers: {
                Authorization: `Bearer ${token.value}`,
            },
        })
        .then((res) => {
            if (res.data.key == "success") {
                orderDetails.value = res.data.data;
                loading.value = false;
            } else {
                loading.value = false;
                no_data.value = true;
            }
        })
        .catch((err) => {
            console.log(err);
        });
};
/*************** Mounted **************** */
onMounted(() => {
    token.value = useAuthStore().token;
    order_Details();
});
</script>
