<template>
  <div class="table-row-body">
    <div class="flex" id="table-left">
      <div class="flex flex-row gap-4 items-center p-2 w-60">
        <div class="avatar">
          <span>{{ useDataStore().getInitials(name) }}</span>
          <div class="avatar-status-online"></div>
        </div>
        <div class="flex flex-col">
          <span class="text-default-semibold">{{ name }}</span>
          <span class="text-small">{{ email }}</span>
        </div>
      </div>
      <div class="flex-wrap gap-1 hidden items-center p-2 w-48 md:flex">
        <div class="button-member" v-for="group in myGroups">
          <span>{{ group }}</span>
        </div>
      </div>
      <div class="hidden items-center p-2 w-48 md:flex">
        <span class="text-default-light truncate">{{ role?.name }}</span>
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
import type { Roles, Group } from "@/api/types";
import Modify from "@/components/util/Modify.vue";
import Modal from "@/components/util/Modal.vue";
import { useDataStore } from "@/stores/dataStore";
import { ref, onMounted } from "vue";
import { removeMember } from "@/api/teamApi";
import { createToast } from "mosha-vue-toastify";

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
  role: {
    type: Object,
    default: {},
  },
});

const roleRef = ref("");
const emit = defineEmits(["modify-member", "toggle-delete", "fetch-members"]);
const toggleModal = () => {
  emit("modify-member", {
    name: props.name,
    email: props.email,
    status: props.status,
    isAdmin: props.isAdmin,
    groups: props.groups,
    roleId: props.role?.id || null,
  });
};

const myGroups = ref([] as string[]);

const deleteMember = async () => {
  console.log("Delete member: ", props.id, " teamID ", useDataStore().teamId);
  const response = await removeMember(props.id, useDataStore().teamId);
  console.log(response);
  if (response.status == 200) {
    createToast(response.message, {
      type: "success",
      position: "top-right",
      timeout: 3000,
    });
  } else {
    createToast(response.message, {
      type: "danger",
      position: "top-right",
      timeout: 3000,
    });
  }
  emit("fetch-members");
};

const getGroups = async () => {
  const groups = await useDataStore().fetchGroups();
  console.log("Grps: ", groups);
  // check each teamMember and find groupMembers
  groups.find((group: Group) => {
    group.groupMemberId.forEach((memberID: any) => {
      if (props.id === memberID) {
        myGroups.value.push(group.name);
      }
    });
  });
  console.log("my groups", myGroups.value);
  console.log("groups", groups);
};

const getRole = async () => {
  console.log(props.role);
  const roles = await useDataStore().fetchRoles();
  // // const role = roles.find((role: Roles) => role.id == props.role.id);
  // if (role?.name) {
  //   roleRef.value = role.name;
  // }
  console.log(props.name, " role ", props.role);
  console.log(roleRef.value);
  // return props.role.toUpperCase();
};

onMounted(() => {
  getRole();
  getGroups();
});
</script>
