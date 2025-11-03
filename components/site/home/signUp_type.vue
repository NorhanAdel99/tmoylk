<template>
    <div class="bg_main py-2">
        <shared-ui-container>
            <div class="row justify-content-center">
                <div class="col-8">
                    <h6 class="text-light mb-3 font-bolder text-center">{{ $t("type_title") }}</h6>
                    <h6 class="text-light  font-bolder text-center">{{ $t("sub_type_title") }}</h6>
                    <div class="flex-between responsive ">
                        <div class="flex-center flex-column ">
                            <img src="@/assets/images/cc2.webp" alt="login" title="login"   class="type_img">
                            <NuxtLink class="btn  linear  mb-3" to="/auth/register/client">{{ $t("client") }}
                            </NuxtLink>
                        </div>
                        <hr />
                        
                        <div class="flex-center flex-column">
                            <img src="@/assets/images/cc1.webp" alt="login" title="login"  class="type_img ">
                            <NuxtLink class="btn  linear  mb-3" to="/auth/register/broker">{{ $t("broker") }}
                            </NuxtLink>
                        </div>

                    </div>
                </div>
            </div>
        </shared-ui-container>
    </div>
</template>
<script></script>
<style scoped lang="scss">
@media (max-width: 991px) {
    .flex-between.responsive {
        flex-wrap: wrap !important;
        justify-content: center;

        hr {
            display: none;
        }
    }

}
</style>
