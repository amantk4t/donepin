<template>
    <div class="flex items-center justify-center min-h-screen">
        <div class="dp-shadow flex flex-col gap-4 p-9 rounded-2xl w-auto">
            <div class="flex justify-center">
                <img src="@/assets/images/donepin-logo-dark.svg" />
            </div>
            <div>
                <p class="text-center text-default">Password changed sucessfully</p>
            </div>
            <div>
                <p class="text-center text-default-light">Now you can login with your new password.</p>
            </div>
            <div class="flex justify-center">
                <router-link :to="{ name: 'login' }">
                    <div class="button-default"><span>Click here to login!</span>
                    </div>
                </router-link>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import LoadingButton from '@/components/LoadingButton.vue';


</script>