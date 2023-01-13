<template>
  <div>
    <div
      class="bg-DPGREY-50 bg-opacity-20 flex flex-1 flex-col"
      id="main"
      src="images/icon-modify.svg"
    >
      <div class="bg-white dp-shadow px-5">
        <div class="flex flex-col">
          <div class="flex gap-5">
            <RouterLink to="/teams"
              ><button
                class="font-medium text-[15px] pb-1 border-b-2 border-b-[#91c959]"
              >
                Members
              </button>
            </RouterLink>
            <RouterLink to="/groups"
              ><button class="button-top-menu">Groups</button></RouterLink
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
            <div class="button-default" @click="toggleModal('add-member')">
              <img src="@/assets/images/icon-add-member.svg" class="w-5" />
              <span>Add Member</span>
            </div>
          </div>
          <div class="hidden xl:flex flex-row gap-2 max-w-lg">
            <Dropdown id_label="Groups" :options="groupOptions" />
            <Dropdown id_label="Roles" :options="roleOptions" />
            <Dropdown id_label="Status" :options="statusOptions" />
          </div>
          <div>
            <button @click="viewFilters = true" class="flex xl:hidden">
              <img src="@/assets/images/icon-settings.svg" alt="" />
            </button>
          </div>
        </div>
        <div class="table-main">
          <div class="table-row-head">
            <div class="flex">
              <div class="flex p-2 w-60">
                <span class="text-small">Name</span>
              </div>
              <div class="hidden p-2 w-48 md:flex">
                <span class="text-small">Groups</span>
              </div>
              <div class="hidden p-2 w-48 md:flex">
                <span class="text-small">Role</span>
              </div>
              <div class="hidden p-2 w-28 md:flex">
                <span class="text-small">Status</span>
              </div>
            </div>
            <div class="flex items-end justify-end p-2 w-20">
              <span class="text-small">Actions</span>
            </div>
          </div>
          <Member />
        </div>
      </div>
      <transition name="slide-fade">
        <div
          class="bg-white fixed flex flex-col h-screen xl:hidden justify-between modal overflow-y-auto pb-20 pt-4 px-5 right-0 shadow-md top-0 w-72 z-30 md:pb-4"
          id="filters-settings"
          v-if="viewFilters"
        >
          <div id="top" class="flex flex-col">
            <div class="flex justify-between mb-5" id="title">
              <p class="font-bold">Filters</p>
              <button class="focus:outline-none" @click="viewFilters = false">
                <img src="@/assets/images/icon-close.svg" />
              </button>
            </div>
            <label class="relative block border-b border-gray-200 mt-4">
              <span class="text-xs">Group</span>
              <Dropdown id_label="groups" :options="groupOptions" />
            </label>
            <label class="relative block border-b border-gray-200 mt-4">
              <span class="text-xs">Role</span>
              <Dropdown id_label="roles" :options="roleOptions" />
            </label>
            <label class="relative block border-b border-gray-200 mt-4">
              <span class="text-xs">Status</span>
              <Dropdown id_label="status" :options="statusOptions" />
            </label>
          </div>
          <div class="flex justify-between mt-5" id="bottom">
            <button
              class="bg-white border border-DPGREEN-500 border-dplgreen-400 border-solid flex focus:outline-none items-center justify-center px-3 py-2 rounded-lg text-xs"
              style="min-width: 110px"
              @click="viewFilters = false"
            >
              Cancel
            </button>
            <button
              class="bg-DPGREEN-500 border border-DPGREEN-500 border-dplgreen-400 border-solid flex focus:outline-none items-center justify-center px-3 py-2 rounded-lg text-white text-xs"
              style="min-width: 110px"
            >
              Done
            </button>
          </div>
        </div>
      </transition>
      <transition-group name="slide-fade">
        <!-- <NewMember /> -->
        <AddMember
          :openModal="addMemberModalShow"
          @closeModal="toggleModal('add-member')"
        />
        <EditMember
          :openModal="editMemberModalShow"
          @closeModal="toggleModal('edit-member')"
        />
      </transition-group>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import AddMember from "@/components/teams/AddMember.vue";
import Dropdown from "@/components/util/Dropdown.vue";
import Member from "@/components/teams/Member.vue";
import { useDataStore } from "@/stores/dataStore";
import { getTeams, getRoles, getGroups } from "@/api/teamApi";
import EditMember from "@/components/teams/EditMember.vue";

const viewFilters = ref(
  localStorage.getItem("viewFilters") === "true" ? true : false
);

const addMemberModalShow = ref<boolean>(false);
const editMemberModalShow = ref<boolean>(false);

const teams = useDataStore().teams;

const roleOptions = ref([
  { name: "Owner", value: "owner" },
  { name: "Developer", value: "developer" },
  { name: "Manager", value: "manager" },
  { name: "Finance", value: "finance" },
]);

const groupOptions = ref([
  { name: "Design", value: "design" },
  { name: "Web", value: "web" },
  { name: "Finance", value: "finance" },
  { name: "Manage", value: "manage" },
]);

const statusOptions = ref([
  { name: "Active", value: "active" },
  { name: "Disabled", value: "disabled" },
]);

const toggleModal = (modalName: string) => {
  if (modalName === "add-member") {
    addMemberModalShow.value = !addMemberModalShow.value;
    console.log(addMemberModalShow.value);
  } else if (modalName === "edit-member") {
    editMemberModalShow.value = !editMemberModalShow.value;
    console.log(editMemberModalShow.value);
  }
};

const getWorkSpace = () => {
  getTeams("63c131cc0ace121673ad7f84").then((res) => {
    console.log(res);
    useDataStore().setTeams(res);
    getRoles(res._id).then((res) => {
      console.log(res);
      useDataStore().setGroups(res);
    });
    getGroups(res._id).then((res) => {
      console.log(res.data);
      useDataStore().setRoles(res.data);
    });
  });
  console.log("get workspace");
};

onMounted(async () => {
  getWorkSpace();
  console.log(teams);
});
</script>
