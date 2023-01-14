<template>
  <div
    class="flex justify-end sm:w-96"
    :class="openModal ? ' -translate-x-0' : 'translate-x-full'"
    id="add-new-role"
  >
    <div
      class="dp-shadow flex flex-col gap-4 h-screen justify-between p-5 w-full sm:w-[500px]"
    >
      <div class="flex flex-col gap-4">
        <div class="flex justify-between">
          <span class="text-big">Edit group</span>
          <div class="button-close" @click="toggleModal">
            <img
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMTMiIHZpZXdCb3g9IjAgMCAxMyAxMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTExLjU5NTggMS41OTcxN0wxLjYwNjIgMTEuNTg2NyIgc3Ryb2tlPSIjNTE1MTUxIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTEuNTk5IDExLjU5MjhMMS42MDEwNyAxLjU5Mjc3IiBzdHJva2U9IiM1MTUxNTEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo="
            />
          </div>
        </div>
        <div class="flex flex-col">
          <span class="text-small">Group Name</span>
          <input
            type="email"
            aria-label="Email"
            name="Email"
            required="true"
            class="form-default w-full"
          />
        </div>
        <div class="flex flex-col gap-4">
          <span class="-mb-3 text-small">Current Members in this group</span>
          <div class="flex flex-row gap-4">
            <div class="flex flex-row gap-4 items-center w-1/2">
              <div class="avatar">
                <span>JC</span>
                <div class="avatar-status-online"></div>
              </div>
              <div class="flex flex-col">
                <span class="text-default-semibold">Kirby Mini</span
                ><span class="text-small">kirby@tailand.com</span>
              </div>
            </div>
            <div class="flex items-center justify-end w-1/2">
              <div class="button-small-remove"><a href="">Remove</a></div>
            </div>
          </div>
          <div class="flex flex-row gap-4">
            <div class="flex flex-row gap-4 items-center w-1/2">
              <div class="avatar">
                <span>JC</span>
                <div class="avatar-status-online"></div>
              </div>
              <div class="flex flex-col">
                <span class="text-default-semibold">Kirby Mini</span
                ><span class="text-small">kirby@tailand.com</span>
              </div>
            </div>
            <div class="flex items-center justify-end w-1/2">
              <div class="button-small-remove">
                <a href="">Remove</a>
              </div>
            </div>
          </div>
          <div class="flex flex-row gap-4">
            <div class="flex flex-row gap-4 items-center w-1/2">
              <div class="avatar">
                <span>JC</span>
                <div class="avatar-status-online"></div>
              </div>
              <div class="flex flex-col">
                <span class="text-default-semibold">Kirby Mini</span
                ><span class="text-small">kirby@tailand.com</span>
              </div>
            </div>
            <div class="flex items-center justify-end w-1/2">
              <div class="button-small-remove">
                <a href="">Remove</a>
              </div>
            </div>
          </div>
          <div class="flex flex-row gap-4">
            <div class="button-small-add"><a href="">+ Add Member</a></div>
          </div>
          <div class="flex flex-col">
            <span class="text-small">Add Member in this Group</span>
            <select class="form-default w-full">
              <option selected></option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
            </select>
          </div>
        </div>
      </div>
      <div class="flex flex-row justify-between">
        <div class="button-cancel" @click="toggleModal">
          <span>Cancel</span>
        </div>
        <div class="button-done" @click="toggleModal"><span>Done</span></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from "vue";

defineProps({
  openModal: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["closeModal"]);
const toggleModal = () => {
  emit("closeModal");
};
const checkValidation = () => {};

onMounted(() => {
  console.log("mounted edit group");
});
</script>

<style scoped>
#add-new-role {
  @apply bg-white fixed justify-between overflow-y-auto right-0 top-0 z-30 duration-500 ease-in-out transform transition;
}
</style>
