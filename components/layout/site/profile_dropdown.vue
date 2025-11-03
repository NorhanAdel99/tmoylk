<template>
  <div class="dropdown profile_dropdown">
    <button class="btn main_btn btn_mobile"  type="button" data-bs-toggle="dropdown" aria-expanded="false">
      <div class="desktop"><span> {{ $t("profile") }}</span><span> {{ $t("profile") }}</span></div>
      <div class="mobile" v-tooltip="$t('profile')" ><span>
          <font-awesome-icon :icon="['fas', 'user']" />
        </span><span><font-awesome-icon :icon="['fas', 'user']" /></span></div>
    </button>

    <ul class="dropdown-menu">
      <li>
        <NuxtLink class="dropdown-item" to="/profile">
          <img src="@/assets/images/userIcon.webp" title="user"  alt="user" class="dropdownIcon" />

          <span>{{ $t("personal_profile") }}</span>
        </NuxtLink>
      </li>

      <li>
        <NuxtLink class="dropdown-item" to="/settings">
          <img src="@/assets/images/settings.webp" tilte="user" alt="user"  class="dropdownIcon" />
          <span>{{ $t("settings") }}</span>
        </NuxtLink>
      </li>
      <li>
        <div class="dropdown-item text-danger" @click="logout">
          <img src="@/assets/images/LogoutIcon.webp"  alt="user" class="dropdownIcon"   title="title" />
          <span>{{ $t("logout") }}</span>

        </div>
      </li>
    </ul>
  </div>
</template>
<script setup>
/*************** DATA **************** */

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const logout = () => {
  useAuthStore().handelLogout()
};
/*************** Mounted **************** */
</script>
