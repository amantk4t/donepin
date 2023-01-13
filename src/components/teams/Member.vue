<template>
  <div class="table-row-body">
    <div class="flex" id="table-left">
      <div class="flex flex-row gap-4 items-center p-2 w-60">
        <div class="avatar">
          <span>{{ getInitials() }}</span>
          <div class="avatar-status-online"></div>
        </div>
        <div class="flex flex-col">
          <span class="text-default-semibold">{{ name }}</span>
          <span class="text-small">{{ email }}</span>
        </div>
      </div>
      <div class="flex-wrap gap-1 hidden items-center p-2 w-48 md:flex">
        <div class="button-member" v-for="group in groups">
          <span>{{ group.name }}</span>
        </div>
      </div>
      <div class="hidden items-center p-2 w-48 md:flex">
        <span class="text-default-light truncate">{{ role }}</span>
      </div>
      <div class="hidden items-center p-2 w-28 md:flex">
        <div
          :class="
            { 'button-status-active': status == 'Active' } || {
              'button-status-pending': status == 'Pending',
            } || { 'button-status-disabled': status == 'Disabled' }
          "
        >
          <span>{{ status }}</span>
        </div>
      </div>
    </div>
    <Modify />
  </div>
</template>

<script setup lang="ts">
import Modify from "@/components/util/Modify.vue";

const props = defineProps({
  name: {
    type: String,
    default: "Clirim Uskana",
  },
  email: {
    type: String,
    default: "clirimuskana@gmail.com",
  },
  role: {
    type: String,
    default: "Admin",
  },
  status: {
    type: String,
    default: "Active",
  },
  groups: {
    type: Array(Object),
    default: [
      {
        name: "Manager",
      },
    ],
  },
});

const getInitials = () => {
  const names = props.name.split(" ");
  let initials = names[0].substring(0, 1).toUpperCase();
  if (names.length > 1) {
    initials += names[names.length - 1].substring(0, 1).toUpperCase();
  }
  return initials;
};
</script>
