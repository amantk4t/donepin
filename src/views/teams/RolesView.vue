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
      <div class="table-row-body" v-for="role in roles" :key="role.id">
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
        <Modify @toggleEdit="editRoleModalShow = true" />
      </div>
    </div>
  </div>
  <transition-group name="slide-fade">
    <!-- <NewMember /> -->
    <AddRole
      :openModal="addRoleModalShow"
      @closeModal="toggleModal('add-role')"
    />
    <EditRole
      :openModal="editRoleModalShow"
      @closeModal="toggleModal('edit-role')"
    />
  </transition-group>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import AddRole from "@/components/teams/AddRole.vue";
import EditRole from "@/components/teams/EditRole.vue";
import { useDataStore } from "@/stores/dataStore";
import Modify from "@/components/util/Modify.vue";

const roles = useDataStore().roles;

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
const dropdownOpen = ref(false);

onMounted(() => {
  console.log(roles);
});
</script>
