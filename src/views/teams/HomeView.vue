<template>
 <div class="dp-shadow flex flex-col gap-4 p-9 rounded-2xl w-auto">
            <div class="flex justify-center">
                <img src="@/assets/images/donepin-logo-dark.svg" />
            </div>
            <div>
                <p class="text-center text-default">Congratulation!</p>
            </div>
            <div>
                <p class="text-center text-default-light">Now you are logedin.
                </p>
            </div>
           
        </div>
</template>

<script setup lang="ts">
import LoadingProgress from '@/components/LoadingProgress.vue';
import { useQuery } from 'vue-query';


</script>
