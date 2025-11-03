<template>
  <transition name="fade" appear>
    <shared-ui-space mode="auth_space fixed-body-height">
      <shared-ui-container>
        <shared-ui-auth_container>
          <shared-ui-authTitle>
            <template v-slot:main_title>{{ $t("Choose_account_type") }}</template>
            <template v-slot:sub_title>{{ $t("acc_type_desc") }}</template>
          </shared-ui-authTitle>
          <div class="flex-center gap-3 flex-wrap">
            <div class="mb-3">
              <div @click="selectType('broker')" :class="[{ active: isSelected('broker') }, 'contain_gif', 'mb-3']">
                <img src="@/assets/gifs/presentation.gif" alt="gif" title="gif" >
              </div>
              <h6 class="text-center">{{ $t("broker") }}</h6>
            </div>
            <div class="mb-3">
              <div @click="selectType('user')" :class="[{ active: isSelected('user') }, 'contain_gif', 'mb-3']">
                <img src="@/assets/gifs/goal.gif" alt="gif" title="gif"  >
              </div>
              <h6 class="text-center">{{ $t("client") }}</h6>
            </div>
          </div>
          <div class="flex-center">
            <shared-ui-btn  :mode="[{ disabled: disabled == true },'font-bold' , 'lg' , 'btn' , 'main_btn' ]" @click="signUp">
              {{ $t("certain") }}
            </shared-ui-btn>
          </div>
        </shared-ui-auth_container>
      </shared-ui-container>
    </shared-ui-space>
  </transition>
</template>

<script setup>
definePageMeta({
  middleware: "site",
});
import { ref } from 'vue'
import { useRouter } from 'vue-router'

/*************** DATA **************** */
const type = ref("client")
const disabled = ref(true)

/*************** Methods **************** */
const selectType = (selectedType) => {
  disabled.value = false

  type.value = selectedType
  localStorage.setItem('type', selectedType)
}

const isSelected = (checkType) => {
  return type.value === checkType
}
const signUp = () => {
  
  navigateTo("/auth/login")
  // useRouter().push()
}
onMounted(() => {
  localStorage.setItem('type', "user")
})
</script>