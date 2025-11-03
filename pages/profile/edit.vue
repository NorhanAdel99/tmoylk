<template>
    <transition>
        <shared-ui-space class="fixed-body-height">
            <shared-ui-container>
                <shared-ui-auth_container>
                    <site-views-profile>
                        {{ $t("edit_profile") }}
                    </site-views-profile>
                </shared-ui-auth_container>
                </shared-ui-container>
            </shared-ui-space>
    </transition>
</template>
<script setup>
definePageMeta({
  middleware: "site",
});
</script>