<template>
    <Transition>
        <div class="financing-requests-panner">
            <img src="../../../assets/images/financing_requests_panner.webp" title="panner" alt="panner"  />
            <div class="container">
                <h4 class="mb-3 financing_text">
             {{  $t('financing_text') }}

                </h4>
                <div class="flex-center">
                    <!-- <shared-ui-btn mode="btn main_btn" @click="$router.push('/orders/create')"> {{
                        $t("start_now") }} </shared-ui-btn> -->
                           <shared-ui-btn link class="btn main_btn white_btn m-end-5 font-bold" to="/orders/create"> {{
                  $t("start_now") }}</shared-ui-btn>
                </div>
            </div>
        </div>
    </Transition>
</template>