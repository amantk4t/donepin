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
        v-for="role in roles"
        :key="role.id"
        v-else
      >
        <div class="flex" id="table-left">
          <div class="flex flex-row items-center p-2 w-60">
            <div class="flex flex-col">
              <span class="text-default-semibold">{{ role.name }}</span>
              <span class="text-small">9 Members</span>
            </div>
          </div>
          <div class="flex-wrap hidden items-center md:flex p-2 w-48">
            <div class="flex -space-x-1 overflow-hidden">
              <div class="avatar-small bg-DPRED-500">QW</div>
              <div class="avatar-small bg-DPRED-500">QW</div>
              <div class="avatar-small bg-DPRED-500">QW</div>
              <div class="avatar-small bg-DPRED-500">QW</div>
              <div class="avatar-small bg-DPRED-500">QW</div>
              <div class="avatar-small bg-DPGREY-50">+4&nbsp;</div>
            </div>
          </div>
        </div>
        <Modify
          @click="selectedRole = role"
          @toggleEdit="editRoleModalShow = true"
          v-if="role.name !== 'Admin'"
        />
        <p class="text-gray-400" v-else>
          This Role Can Not Be Modified Or Deleted
        </p>
      </div>
    </div>
  </div>
  <transition name="slide-fade" appear>
    <!-- <NewMember /> -->
    <AddRole
      :openModal="addRoleModalShow"
      :team-id="teamId"
      @closeModal="toggleModal('add-role')"
    />
  </transition>
  <div>
    <EditRole
      v-if="editRoleModalShow"
      :role="selectedRole"
      :openModal="editRoleModalShow"
      @closeModal="toggleModal('edit-role')"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import AddRole from "@/components/teams/AddRole.vue";
import EditRole from "@/components/teams/EditRole.vue";
import { useDataStore } from "@/stores/dataStore";
import Modify from "@/components/util/Modify.vue";
import LoadingShimmer from "@/components/util/LoadingShimmer.vue";
import type { Roles } from "@/api/types";

const roles = ref([] as Roles[]);
const teamId = ref();
const selectedRole = ref({} as Roles);
const loading = ref<boolean>(false);

const addRoleModalShow = ref<boolean>(false);
const editRoleModalShow = ref<boolean>(false);

const toggleModal = (modalName: string) => {
  if (modalName === "add-role") {
    addRoleModalShow.value = !addRoleModalShow.value;
    console.log(addRoleModalShow.value);
  } else if (modalName === "edit-role") {
    editRoleModalShow.value = !editRoleModalShow.value;
    console.log(editRoleModalShow.value);
  }
};

onMounted(async () => {
  loading.value = true;
  roles.value = await useDataStore().fetchRoles();
  console.log(roles.value);
  teamId.value = useDataStore().teamId;
  loading.value = false;
});
</script>
