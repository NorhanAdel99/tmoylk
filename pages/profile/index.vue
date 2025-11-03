<template>
    <transition>
        <shared-ui-space class="fixed-body-height">
            <shared-ui-container>
                <site-views-authContainer>
                    <!-- {{ $t("personal_profile") }} -->
                    <!-- <site-views-profile class="apear"></site-views-profile> -->

                    <site-views-title>{{ $t("personal_profile") }}</site-views-title>

                    <div class="containUserImg mx-auto mb-3 ">
                        <img :src="image" alt="profile"  title="profile" />
                    </div>
                    <div class="form-group">
                        <div class="form-label "> {{ $t("fullName") }}</div>
                        <div class="form-control">
                            {{ name }}</div>
                    </div>
                    <div class="form-group mb-3">
                        <div class="form-label " >{{ $t("phone_number") }}</div>
                        <div class="with_cun_select">
                            <input type="number" readonly  class="main_input form-control" v-model="phone"
                                :placeholder="$t('enter_phone')" />
                            <div class="card d-flex justify-content-center dropdown_card">
                                <Dropdown v-model="selectedCountry" :options="countries" optiondiv="name" disabled>
                                    <template #value="slotProps">
                                        <div v-if="slotProps.value" class="flex-group-me gap-1">
                                            <img :alt="slotProps.value.div" :src="slotProps.value.image"
                                                style="width: 20px; height:20px; object-fit:contain"  :title="slotProps.value.div"  />
                                            <div class="f-10">{{ slotProps.value.key }}</div>
                                        </div>
                                        <span v-else>{{ slotProps.placeholder }}</span>
                                    </template>
                                    <template #option="slotProps">
                                        <div class="flex-group-me gap-1">
                                            <img :alt="slotProps.option.key" :src="slotProps.option.image"
                                                width="20rem"  :title="slotProps.option.key"  />
                                            <div>{{ slotProps.option.key }}</div>
                                        </div>
                                    </template>
                                </Dropdown>
                            </div>
                        </div>
                    </div>
                    <div class="form-group mb-3">
                        <div class="form-label " >
                            {{ $t("email") }}
                        </div>
                        <div class="form-control">
                            {{ email }}
                        </div>
                    </div>
                    <div class="form-group mb-3">
                        <div class="form-label " >
                            {{ $t("city") }}
                        </div>
                        <div class="form-control">
                            {{ selectedCity?.name }}
                        </div>
                    </div>
                    <div class="form-group mb-3">
                        <div class="form-label " >
                            {{ $t("id") }}
                            <span class="text-danger"> * </span>
                        </div>
                        <div class="form-control">
                            {{ identity_id }}
                        </div>
                    </div>
                    <div class="form-label " >
                            {{ $t("idintify_id") }}
                            <span class="text-danger"> * </span>
                        </div>
                    <div class="contain_identity_image mb-3">
                        <img :src="identity_image" class="identity_image" alt="id_img" title="id_img"  />
                    </div>
                    <div class="form-label "  v-if="type == 'broker'">
                            {{ $t("Previous_experiences_images") }}
                            <span class="text-danger"> * </span>
                        </div>
                    <div v-for="file in experiences_files" :key="file.id" class="d-flex gap-2 flex-wrap align-items-center">
                        <div class="contain_identity_image mb-3">
                            <img :src="experiences_files.file" class="identity_image" title="identity_image" alt="identity_image"  />
                        </div>
                    </div>

                </site-views-authContainer>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
</template>
<style lang="scss">
.apear .text-danger {
    display: none !important;
}

input[name=username] {
    pointer-events: none;
    disabled: true;
}
</style>
<script setup>
definePageMeta({
    middleware: "site",
});
import img from "@/assets/imgs/saudi.png";
const token = ref(null)
const user = ref(null)
const name = ref(null)
const phone = ref(null)
const email = ref(null)
const image = ref(null)
const selectedCity = ref(null)
const identity_id = ref(null)
const identity_image = ref(null)
const selectedCountry = ref({ key: "+966", image: img });
const axios = useApi();
const experiences_files = ref([])
const type = ref("")
const personal_profile = () => {
    const type = localStorage.getItem('type')
    axios.get(`${type}/profile`, {
        headers: { Authorization: `Bearer ${token.value}` }
    }).then((res) => {
        if (res.data.key == "success") {
            user.value = res.data.data
            name.value = user.value.name
            phone.value = user.value.phone
            email.value = user.value.email
            image.value = user.value.image
            selectedCity.value = user.value.city
            identity_id.value = user.value.identity_id
            selectedCountry.value.key = user.value.country_code
            identity_image.value = user.value.identity_image
            if (type == 'broker') {
                experiences_files.value = user.value.experiences_files
            }
        }

    })
}
onMounted(() => {
    const store = useAuthStore();
    type.value =  localStorage.getItem('type')
    token.value = store.token
    personal_profile()
    // user.value = store.authUser
    // name.value = user.value.name
    // phone.value = user.value.phone
    // email.value = user.value.email
    // image.value = user.value.image
    // selectedCity.value = user.value.city
    // identity_id.value = user.value.identity_id

    // identity_image.value = user.value.identity_image

})
</script>
