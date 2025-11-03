<template>
    <transition>
        <div>
            <shared-ui-space class="fixed-body-height"
                :class="[{ 'auth_space': orders.length == 0 }, 'fixed-body-height']">
                <site-views-title v-if="orders.length != 0 && !loading"> {{ $t("financing_orders") }}</site-views-title>
                <shared-ui-container>
                    <div class="row">
                        <div class="col-md-6 mb-3" v-for="order in orders" :key="order.id">
                            <NuxtLink :to="`/orders/${order.id}`" class="financing_orders_box " :class="[{ 'yellow': order.statusText === 'قيد المراجعة من الادارة' },
                            { 'green': order.statusText === 'تم التمويل' },
                            { 'dangerous': order.statusText === ' رفض التمويل من الادارة' },

                            ]">
                                <div class="font-bolder f-14"> <span> {{ $t("order_number") }} {{ order.order_num
                                        }}</span></div>
                                <div class="contain-details ">
                                    <p class="content">

                                        <font-awesome-icon :icon="['fas', 'sack-dollar']" class="m-end-5" />
                                        <span class="main_color"> {{ order.amount }}</span>
                                        <span class="main_color"> ريال سعودي</span>
                                    </p>
                                    <p class="content">
                                        <font-awesome-icon :icon="['fas', 'calendar-days']" class="m-end-5" />
                                        <span class="main_color"> {{ order.duration }}</span>
                                    </p>
                                    <p class="content">
                                        <font-awesome-icon :icon="['fas', 'calendar-days']" class="m-end-5" />

                                        <span class="main_color"> {{ order.pay_type }} </span>
                                    </p>
                                    <p class="content">
                                        <font-awesome-icon :icon="['fas', 'clipboard-list']" class="m-end-5" />
                                        <!-- <div v-if='order.statusText === "قيد المراجعة من الممول"'>
                                            yes
                                        </div> -->
                                        <span :class='[{
                                            "yellow_status": order.statusText === "قيد المراجعة من الادارة"
                                        }, {
                                            "green-status": order.statusText === "تم التمويل"
                                        }, {
                                            "main_color": order.statusText === "قيد المراجعة من الممول "
                                        },
                                        { "dangerous-status": order.statusText === " رفض التمويل من الادارة" }]'> {{
                                            order.statusText }}</span>
                                    </p>
                                </div>
                            </NuxtLink>
                        </div>
                    </div>
                    <div v-if="orders.length == 0 && !loading">
                        <div class="contain_gif lg m-auto border-0">
                            <img src="../../assets/imgs/no_data.gif" alt="no_data" title="no_data" >

                        </div>
                        <h6 class="text-main_color text-center mb-3">{{ $t("noOrders") }}</h6>
                        <div class="flex-center">
                            <shared-ui-btn link to="/orders/create" mode="btn main_btn xlg ">{{ $t("financing_request")
                                }}</shared-ui-btn>
                        </div>
                    </div>
                </shared-ui-container>
            </shared-ui-space>
        </div>
    </transition>
</template>
<script setup>
definePageMeta({
    middleware: "site",
});
/*************** DATA **************** */
const orders = ref([]);
const axios = useApi();
const token = ref("");
const loading = ref(true);
/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const getOrders = () => {
    const type = localStorage.getItem('type') ? localStorage.getItem('type') : "user"
    axios.get(`${type}/orders`, {
        headers: {
            Authorization: `Bearer ${token.value}`,
        }
    }).then((res) => {
        if (res.data.key == "success") {
            loading.value = false;
            orders.value = res.data.data.data
        }
    })
}
/*************** Mounted **************** */
onMounted(() => {
    token.value = useAuthStore().token
    getOrders()
})
</script>
