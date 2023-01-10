<template>
    <div class="flex items-center justify-center min-h-screen">
        <div class="dp-shadow flex flex-col gap-4 p-9 rounded-2xl w-auto">
            <div class="flex justify-center">
                <img src="@/assets/images/donepin-logo-dark.svg" />
            </div>
            <div>
                <p class="text-center text-default">Congratulation!</p>
            </div>
            <div>
                <p class="text-center text-default-light">Now you just need to verify your Email and start right away.
                </p>
            </div>
            <div class="flex justify-between">
                <p class="font-light mt-2 text-DPGREY-500 text-center text-sm">Already verified? </p>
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