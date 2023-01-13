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
          <span class="text-big">Edit member</span>
          <div class="button-close" @click="toggleModal">
            <img
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMTMiIHZpZXdCb3g9IjAgMCAxMyAxMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTExLjU5NTggMS41OTcxN0wxLjYwNjIgMTEuNTg2NyIgc3Ryb2tlPSIjNTE1MTUxIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTEuNTk5IDExLjU5MjhMMS42MDEwNyAxLjU5Mjc3IiBzdHJva2U9IiM1MTUxNTEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo="
            />
          </div>
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-row gap-4 items-center w-1/2">
            <div class="avatar">
              <span>JC</span>
              <div class="avatar-status-online"></div>
            </div>
            <div class="flex flex-col">
              <span class="text-default-semibold">Kirby Mini</span>
              <span class="text-small">kirby@tailand.com</span>
            </div>
          </div>
          <div class="flex items-center justify-end w-1/2">
            <div class="button-small-remove"><a href="">Remove</a></div>
          </div>
        </div>
        <div class="flex flex-col">
          <span class="text-small">Group</span>
          <select class="form-default w-full">
            <option selected>Finance</option>
            <option value="US">United States</option>
            <option value="CA">Canada</option>
            <option value="FR">France</option>
            <option value="DE">Germany</option>
          </select>
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-col w-1/2">
            <span class="text-small">Role</span>
            <select class="form-default w-full">
              <option selected>Employee</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
            </select>
          </div>
          <div class="flex flex-col w-1/2">
            <span class="text-small">Status</span>
            <select class="form-default w-full">
              <option selected>Active</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
            </select>
          </div>
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-row gap-2 items-center w-1/2">
            <input
              type="checkbox"
              aria-label="Email"
              name="Email"
              required="true"
              class="focus:ring-DPGREEN-500 focus:ring-inset ring-white"
              style="width: 15px; height: 15px"
            />
            <span class="text-default-light">Add Member to Attendance</span>
          </div>
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-col w-1/2">
            <span class="text-small">Working Time</span>
            <select class="form-default w-full">
              <option selected>Full Time</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
            </select>
          </div>
          <div class="flex flex-col w-1/2">
            <span class="text-small">Hours per Week</span>
            <input
              type="number"
              aria-label="Email"
              name="Email"
              required="true"
              class="form-default w-full"
            />
          </div>
        </div>
        <div class="flex flex-col">
          <span class="text-small">Working Days</span>
          <select class="form-default w-full">
            <option selected>Monday, Tuesday, Wednesday</option>
            <option value="US">United States</option>
            <option value="CA">Canada</option>
            <option value="FR">France</option>
            <option value="DE">Germany</option>
          </select>
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-col w-1/2">
            <span class="text-small">Vacation days per Year</span>
            <input
              type="number"
              aria-label="Email"
              name="Email"
              required="true"
              class="form-default w-full"
            />
            <div class="flex flex-row gap-4 mt-4">
              <div class="flex flex-row gap-2 items-center w-full">
                <input
                  type="checkbox"
                  aria-label="Email"
                  name="Email"
                  required="true"
                  class="focus:ring-DPGREEN-500 focus:ring-inset ring-white"
                  style="width: 15px; height: 15px"
                /><span class="text-default-light"
                  >Add Vacation Reset Month</span
                >
              </div>
            </div>
          </div>
          <div class="flex flex-col w-1/2">
            <span class="text-small">Vacation Reset Month</span>
            <select class="form-default w-full">
              <option selected>January</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
            </select>
            <p class="mt-1 text-mini">
              The vacations left from last year will be lost automaticlly to the
              choosen month.
            </p>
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
</script>

<style scoped>
#add-new-role {
  @apply bg-white fixed justify-between overflow-y-auto right-0 top-0 z-30 duration-500 ease-in-out transform transition;
}
</style>
