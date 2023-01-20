<template>
  <div class="bg-white dp-shadow px-5">
    <div class="flex flex-col">
      <div class="flex gap-5">
        <RouterLink to="/teams">
          <button class="button-top-menu">Members</button>
        </RouterLink>
        <RouterLink to="/groups">
          <button class="button-top-menu">Groups</button>
        </RouterLink>
        <RouterLink to="/roles">
          <button
            class="font-medium text-[15px] pb-1 border-b-2 border-b-[#91c959]"
          >
            Roles
          </button>
        </RouterLink>
      </div>
    </div>
  </div>
  <div id="content" class="p-5">
    <div class="table-filter">
      <div class="flex gap-2">
        <div class="button-default" @click="toggleModal('add-role')">
          <img src="@/assets/images/icon-add-role.svg" class="w-5" />
          <span>Add Role</span>
        </div>
      </div>
      <div class="flex">
        <select class="form-filter w-44">
          <option selected>Role</option>
          <option value="US">United States</option>
          <option value="CA">Canada</option>
          <option value="FR">France</option>
          <option value="DE">Germany</option>
        </select>
      </div>
    </div>
    <div class="table-main">
      <div class="table-row-head">
        <div class="flex">
          <div class="flex items-end p-2 w-60">
            <span class="text-small">Role Name</span>
          </div>
          <div class="hidden p-2 w-48 md:flex md:items-end">
            <span class="text-small">Members</span>
          </div>
        </div>
        <div class="flex items-end justify-end p-2 w-20">
          <span class="text-small">Actions</span>
        </div>
      </div>
      <LoadingShimmer v-for="i in 3" v-if="loading" />
      <div
        class="table-row-body items-center"
        v-for="(role, index) in roleMembers"
        :key="role.id"
        v-else
      >
        <div class="flex" id="table-left">
          <div class="flex flex-row items-center p-2 w-60">
            <div class="flex flex-col">
              <span class="text-default-semibold">{{ role.name }}</span>
              <span class="text-small"
                >{{ role.members?.length | 0 }} Members</span
              >
            </div>
          </div>
          <div class="flex-wrap hidden items-center md:flex p-2 w-48">
            <div class="flex -space-x-1 overflow-hidden">
              <div
                class="avatar-small bg-DPRED-500"
                v-if="role.members"
                v-for="member in role.members"
              >
                {{ useDataStore().getInitials(member.name) }}
              </div>
              <div
                class="avatar-small bg-DPGREY-50"
                v-if="role.members?.length > 5"
              >
                +{{ roleMembers?.length - 5 }}&nbsp;
              </div>
            </div>
          </div>
        </div>
        <Modify
          @toggleEdit="toggleModal('edit-role', role)"
          @toggleDelete="fetchRoles"
          @click="selectedRole = role"
          modal-id="delete-role"
          v-if="role.name !== 'Admin'"
        />
        <p class="text-gray-400" v-else>
          This Role Can Not Be Modified Or Deleted
        </p>
      </div>
    </div>
  </div>
  <transition name="slide-fade" appear>
    <AddRole
      :openModal="showAddRole"
      :team-id="teamId"
      @fetch-roles="fetchRoles"
      @closeModal="toggleModal('add-role')"
    />
  </transition>
  <div>
    <EditRole
      v-if="showEditRole"
      :role="selectedRole"
      :openModal="showEditRole"
      @fetch-roles="fetchRoles"
      @closeModal="toggleModal('edit-role')"
    />
  </div>
  <div>
    <Modal
      button-msg="Delete"
      msg="This action is irreversible!"
      modal-id="delete-role"
      :title="`Are you sure you want to delete role ${selectedRole}?`"
      @confirm="deleteRole"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import AddRole from "@/components/teams/AddRole.vue";
import EditRole from "@/components/teams/EditRole.vue";
import { useDataStore } from "@/stores/dataStore";
import { createToast } from "mosha-vue-toastify";
import Modify from "@/components/util/Modify.vue";
import Modal from "@/components/util/Modal.vue";
import LoadingShimmer from "@/components/util/LoadingShimmer.vue";
import type { Roles, IUser } from "@/api/types";
import { deleteRoleById } from "@/api/teamApi";

const roles = ref([] as Roles[]);
const teamId = ref();
const selectedRole = ref({} as Roles);
const loading = ref<boolean>(false);

const showAddRole = ref<boolean>(false);
const showEditRole = ref<boolean>(false);

const toggleModal = (modalName: string, selected?: any) => {
  if (modalName === "add-role") {
    showAddRole.value = !showAddRole.value;
  } else if (modalName === "edit-role") {
    selectedRole.value = selected;
    console.log("Selected role ", selectedRole.value);
    showEditRole.value = !showEditRole.value;
  }
};

const fetchRoles = async () => {
  loading.value = true;
  roles.value = await useDataStore().fetchRoles();
  console.log(roles.value);
  await getRoleParticipants();
  teamId.value = useDataStore().teamId;
  loading.value = false;
};

const roleMembers = ref([] as any[]);
const fetchMembersInRole = () => {
  console.log("Fetch members in role");
};

const getRoleParticipants = async () => {
  const teamMembers = await useDataStore().fetchMembers();
  const users = await useDataStore().fetchAllUsers();
  console.log("Team members: ", teamMembers);
  console.log("roles ", roles.value);
  roleMembers.value = [];
  let count = -1;
  roles.value.forEach((role) => {
    count += 1;
    teamMembers.forEach((member: any) => {
      if (member.role.name === role.name) {
        const memberInfo = users.find(
          (user: IUser) => user.id === member.userId
        );
        console.log("Member info", memberInfo);
        roleMembers.value.push({
          ...role,
          count,
          members: [
            {
              id: memberInfo.id,
              name: memberInfo.firstName + " " + memberInfo.lastName,
              email: memberInfo.email,
              avatar: memberInfo.image,
            },
          ],
        });
      } else {
        roleMembers.value.push({ ...role });
      }
    });
  });
  console.log("Role members: ", roleMembers.value);
};

const deleteRole = async () => {
  console.log("Delete role, ", selectedRole.value._id);
  const response = await deleteRoleById(selectedRole.value._id);
  console.log(response);
  if (response.status === 200) {
    createToast(response.data.message, {
      position: "bottom-right",
      type: "success",
    });
  } else {
    createToast("response.data.error", {
      position: "bottom-right",
      type: "danger",
    });
  }

  fetchRoles();
};

onMounted(async () => {
  fetchRoles();
});
</script>
