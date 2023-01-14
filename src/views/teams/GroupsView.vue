<template>
  <div class="bg-white dp-shadow px-5">
    <div class="flex flex-col">
      <div class="flex gap-5">
        <RouterLink to="/teams"
          ><button class="button-top-menu">Members</button>
        </RouterLink>
        <RouterLink to="/groups"
          ><button
            class="font-medium text-[15px] pb-1 border-b-2 border-b-[#91c959]"
          >
            Groups
          </button></RouterLink
        >
        <RouterLink to="/roles"
          ><button class="button-top-menu">Roles</button></RouterLink
        >
      </div>
    </div>
  </div>
  <div class="p-5">
    <div class="table-filter">
      <div class="flex gap-2">
        <div class="button-default" @click="toggleModal('add-group')">
          <img src="@/assets/images/icon-add-group.svg" class="w-5" /><span
            >Add Group</span
          >
        </div>
      </div>
      <div class="flex">
        <select class="form-filter w-44">
          <option selected>Group</option>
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
            <span class="text-small">Group Name</span>
          </div>
          <div class="hidden p-2 w-48 md:flex md:items-end">
            <span class="text-small">Members</span>
          </div>
        </div>
        <div class="flex items-end justify-end p-2 w-20">
          <span class="text-small">Actions</span>
        </div>
      </div>

      <LoadingShimmer v-for="i in 5" v-if="loading" />
      <div
        class="table-row-body"
        v-else
        v-for="group in groups"
        :key="group.id"
      >
        <div class="flex" id="table-left">
          <div class="flex flex-row items-center p-2 w-60">
            <div class="flex flex-col">
              <span class="text-default-semibold">{{ group.name }}</span>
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

        <Edit />
      </div>
    </div>
  </div>
  <transition-group name="slide-fade">
    <!-- <NewMember /> -->
    <AddGroup
      :openModal="addGroupModalShow"
      @closeModal="toggleModal('add-group')"
    />
    <EditGroup
      :openModal="editGroupModalShow"
      @closeModal="toggleModal('edit-group')"
    />
  </transition-group>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import AddGroup from "@/components/teams/AddGroup.vue";
import EditGroup from "@/components/teams/EditGroup.vue";
import { useDataStore } from "@/stores/dataStore";
import Edit from "@/components/util/Modify.vue";
import LoadingShimmer from "@/components/util/LoadingShimmer.vue";
import type { Group } from "@/api/types";

const addGroupModalShow = ref<boolean>(false);
const editGroupModalShow = ref<boolean>(false);
const groups = ref([] as Group[]);
const loading = ref<boolean>(false);

const toggleModal = (modalName: string) => {
  if (modalName === "add-group") {
    addGroupModalShow.value = !addGroupModalShow.value;
  } else if (modalName === "edit-group") {
    editGroupModalShow.value = !editGroupModalShow.value;
  }
};

onMounted(async () => {
  loading.value = true;
  groups.value = await useDataStore().fetchGroups();
  loading.value = false;
});
</script>
