<template>
  <div class="relative min-w-[150px]">
    <div
      v-show="viewOptions"
      class="fixed inset-0 h-full w-full"
      @click="viewOptions = false"
    ></div>
    <div class="h-10 bg-white flex shadow rounded items-center">
      <input
        name="select"
        id="select"
        :placeholder="selected"
        :value="typedSelection"
        class="normalcase px-4 appearance-none outline-none text-gray-800 w-full"
        checked
      />
      <button
        :class="{ invisible: typedSelection.length === 0 }"
        class="cursor-pointer outline-none focus:outline-none transition-all text-gray-300 hover:text-gray-600"
        @click="
          selected = '';
          typedSelection = '';
        "
      >
        <svg
          class="w-4 h-4 mx-2 fill-current"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <label
        @click="toggleOptions"
        class="cursor-pointer outline-none focus:outline-none transition-all text-gray-300 hover:text-gray-600"
      >
        <svg
          :class="{ 'rotate-180': !viewOptions }"
          class="w-4 h-4 mx-2 fill-current transition transform duration-300"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </label>
    </div>

    <div
      v-if="viewOptions"
      class="absolute rounded-br rounded-bl shadow top-9 bg-white overflow-hidden peer-checked:flex flex-col w-full mt-1 z-50 max-h-48 overflow-y-auto"
    >
      <ul class="cursor-pointer group" v-for="option in options">
        <li
          @click="
            selected = option.value;
            typedSelection = option.name;
            viewOptions = false;
          "
          class="block p-2 border-transparent border-l-4 group-hover:bg-gray-100"
        >
          {{ option.name }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";

const props = defineProps({
  options: {
    type: Array(Object),
    default: [{ name: "N/A", value: "not available" }],
  },
  id_label: {
    type: String,
    default: "show_more",
  },
});

const typedSelection = ref(""); // typed selection
const selected = ref(props.id_label); // selected option
const viewOptions = ref(false);

const toggleOptions = () => {
  viewOptions.value = !viewOptions.value;
  console.log(viewOptions.value);
};
</script>

<style scoped>
input::placeholder {
  @apply text-gray-400;
}

div::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
  background-color: #f5f5f5;
}

div::-webkit-scrollbar {
  width: 5px;
  height: 5px;
  background-color: #f5f5f5;
}

div::-webkit-scrollbar-thumb {
  background-color: #ff0000;
  border: 1px solid #555555aa;
  border-radius: 8px;
}
</style>
