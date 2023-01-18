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
        <span class="text-default-light truncate">{{
          isAdmin ? "Admin" : roleRef
        }}</span>
      </div>
      <div class="hidden items-center p-2 w-28 md:flex">
        <div
          :class="{
            'button-status-active': status.toUpperCase() == 'ACTIVE',
            'button-status-pending': status.toUpperCase() == 'PENDING',
            'button-status-disabled': status.toUpperCase() == 'DISABLED',
          }"
        >
          <span>{{ status.toUpperCase() }}</span>
        </div>
      </div>
    </div>
    <Modify modalId="teamMember" @toggleEdit="toggleModal" />
  </div>
  <Modal
    msg="Are you sure you want to delete this member?"
    modalId="teamMember"
    buttonMsg="Delete"
    @confirm="deleteMember"
  />
</template>

<script setup lang="ts">
import type { Roles } from "@/api/types";
import Modify from "@/components/util/Modify.vue";
import Modal from "@/components/util/Modal.vue";
import { useDataStore } from "@/stores/dataStore";
import { ref, onMounted } from "vue";
import { removeMember } from "@/api/teamApi";

const props = defineProps({
  name: {
    type: String,
    default: "John Doe",
  },
  email: {
    type: String,
    default: "johndoe@gmail.com",
  },
  status: {
    type: String,
    default: "Active",
  },
  id: {
    type: String,
    default: "",
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
  groups: {
    type: Array(Object),
    default: [
      {
        name: "Manager",
      },
    ],
  },
  roleId: {
    type: String,
    default: "",
  },
});

const roleRef = ref("");
const emit = defineEmits(["modify-member", "toggle-delete"]);
const toggleModal = () => {
  emit("modify-member", {
    name: props.name,
    email: props.email,
    status: props.status,
    isAdmin: props.isAdmin,
    groups: props.groups,
    roleId: props.roleId,
  });
};

const deleteMember = async () => {
  console.log("Delete member: ");
  const response = await removeMember(props.id, useDataStore().teamId);
  console.log(response);
};

const getInitials = () => {
  const names = props.name.split(" ");
  let initials = names[0].substring(0, 1).toUpperCase();
  if (names.length > 1) {
    initials += names[names.length - 1].substring(0, 1).toUpperCase();
  }
  return initials;
};

const getRole = async () => {
  console.log(props.roleId);
  const roles = await useDataStore().fetchRoles();
  const role = roles.find((role: Roles) => role.id == props.roleId);
  if (role?.name) {
    roleRef.value = role.name;
  }
  console.log(props.name, " role ", role);
  console.log(roleRef.value);
  // return props.role.toUpperCase();
};

onMounted(() => {
  getRole();
});
</script>
