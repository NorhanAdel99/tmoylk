<template>
    <transition>
        <shared-ui-space class="fixed-body-height">
            <shared-ui-container>
                <shared-privacy_policy provider></shared-privacy_policy>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
</template>
<script setup>
/*************** DATA **************** */
const loading = ref(true);
const title = ref("")
</script>
