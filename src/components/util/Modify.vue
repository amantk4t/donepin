<template>
  <div class="flex items-center justify-end p-2 w-20" id="table-right">
    <div class="relative">
      <button
        @click="toggleDropDown"
        class="button-edit focus:outline-none relative"
      >
        <img src="@/assets/images/icon-modify.svg" />
      </button>

      <div
        v-show="dropdownOpen"
        @click="toggleDropDown"
        class="fixed inset-0 h-full w-full z-10"
      ></div>

      <div
        v-show="dropdownOpen"
        class="absolute bg-white dp-shadow right-0 rounded-md w-32 z-20"
      >
        <button
          class="border-b border-gray-100 capitalize flex hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row hover:items-center px-4 py-3 text-xs w-full"
          target="_pg_blank"
          @click="editProp"
        >
          <img src="@/assets/images/icon-edit.svg" class="mr-2" />Edit
        </button>
        <button class="w-full" target="_pg_blank" @click="deleteProp">
          <label
            class="cursor-pointer capitalize flex flex-row hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row items-center px-4 py-3 text-xs w-full"
            :for="modalId"
          >
            <img
              src="@/assets/images/icon-delete.svg"
              class="mr-2"
              style="width: 12px; height: 20px"
            />
            Delete
          </label>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
const dropdownOpen = ref<boolean>(false);

const props = defineProps({
  modalId: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["toggleEdit", "toggleDelete"]);

const editProp = () => {
  emit("toggleEdit");
};

const deleteProp = () => {
  emit("toggleDelete");
};

const toggleDropDown = () => {
  dropdownOpen.value = !dropdownOpen.value;
};
</script>
