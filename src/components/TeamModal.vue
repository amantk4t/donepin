<template>
    <!-- Modal Add Members in -->
    <div :class="openModal ? ' -translate-x-0' : 'translate-x-full'" class="
      bg-white
      w-full
      sm:w-96
      fixed
      flex flex-col
      h-screen
      justify-between
      modal
      overflow-y-auto
      pb-20
      pt-4
      px-5
      right-0
      shadow-md
      top-0
      z-30
      md:pb-4
      duration-500
      ease-in-out
      transform
      transition
    " id="add-new-members">
        <div id="top" class="flex flex-col">
            <div class="flex items-center justify-between mb-3" id="title">
                <p class="font-bold mb-0 pb-0">Invite a New Member</p>
                <button @click="toggleModal" class="focus:outline-none">
                    <img src="@/assets/images/icon-close.svg" />
                </button>
            </div>

            <div class="flex justify-between mt-5" id="bottom">
                <button
                    class="bg-white border border-DPGREEN-500 border-dplgreen-400 border-solid flex focus:outline-none items-center justify-center px-3 py-2 rounded-lg text-xs"
                    style="min-width: 110px" @click="toggleModal">
                    Cancel
                </button>
                <button
                    class="bg-DPGREEN-500 border border-DPGREEN-500 border-dplgreen-400 border-solid flex focus:outline-none items-center justify-center px-3 py-2 rounded-lg text-white text-xs"
                    style="min-width: 110px" @click="checkValidation">
                    Done
                </button>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from "vue";

defineProps({
    openModal: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['closeModal'])
const toggleModal = () => {
    emit('closeModal')
}
const checkValidation = () => { }
</script>

<style scoped>
input {
    border-style: inset;
}
</style>
