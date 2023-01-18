<template>
  <input type="checkbox" :id="modalId" class="modal-toggle" />
  <label :for="modalId" class="modal cursor-pointer text-center">
    <label class="modal-box relative w-fit">
      <h3 class="text-sm font-bold">{{ title }}</h3>
      <p class="py-4">
        {{ msg }}
      </p>
      <div class="w-full flex justify-center gap-16">
        <label
          :for="modalId"
          class="btn btn-error hover:bg-red-500 hover:text-white cursor-pointer"
          @click="confirm"
        >
          <button class="text-xs uppercase">
            {{ buttonMsg }}
          </button>
        </label>
        <label :for="modalId" class="btn btn-ghost">
          <button class="text-xs">CANCEL</button>
        </label>
      </div>
    </label>
  </label>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    default: "Are you sure you want to do this?",
  },
  msg: {
    type: String,
    default: "This action cannot be undone.",
  },
  modalId: {
    type: String,
    default: "modalId",
  },
  buttonMsg: {
    type: String,
    default: "Yes",
  },
});

const emits = defineEmits(["confirm"]);

const confirm = () => {
  emits("confirm");
};
</script>
