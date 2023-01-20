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
          <!-- <button class="btn" @click="accept">Accept</button> -->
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
          <LoadingShimmer v-for="i in 5" v-if="loading" />
          <div v-for="member in teamMembers" v-else>
            <TeamMember
              :name="member.firstName + ' ' + member.lastName"
              :email="member.email"
              :status="member.status"
              :role="member.role"
              :id="member.memberId"
              @fetchMembers="async () => await fetchMembers()"
              @modify-member="
                (selected) => toggleModal('edit-member', selected)
              "
            />
          </div>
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
      <transition name="slide-fade">
        <AddMember
          :openModal="addMemberModalShow"
          @fetch-members="async () => await fetchMembers()"
          @closeModal="toggleModal('add-member')"
        />
      </transition>
      <transition name="slide-fade" appear>
        <EditMember
          v-if="editMemberModalShow"
          :openModal="editMemberModalShow"
          @closeModal="toggleModal('edit-member')"
          @fetchMembers="async () => await fetchMembers()"
          :member="selectedMember"
          :user="user"
        />
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import AddMember from "@/components/teams/AddMember.vue";
import Dropdown from "@/components/util/Dropdown.vue";
import TeamMember from "@/components/teams/TeamMember.vue";
import { useDataStore } from "@/stores/dataStore";
import EditMember from "@/components/teams/EditMember.vue";
import LoadingShimmer from "@/components/util/LoadingShimmer.vue";
import type { Group, IUser, Member, Roles } from "@/api/types";

const viewFilters = ref(
  localStorage.getItem("viewFilters") === "true" ? true : false
);

const addMemberModalShow = ref<boolean>(false);
const editMemberModalShow = ref<boolean>(false);
const selectedMember = ref({} as Member);

const teamMembers = ref([] as any[]);
const loading = ref<boolean>(false);

const roleOptions = ref([] as Roles[]);

const groupOptions = ref([] as Group[]);

const statusOptions = ref([
  { name: "Active", value: "active" },
  { name: "Disabled", value: "disabled" },
]);

const toggleModal = (modalName: string, selected?: any) => {
  if (modalName === "add-member") {
    addMemberModalShow.value = !addMemberModalShow.value;
    console.log(addMemberModalShow.value);
  } else if (modalName === "edit-member") {
    editMemberModalShow.value = !editMemberModalShow.value;
    console.log("Selected member: ", selected);
    selectedMember.value = selected;
    console.log(editMemberModalShow.value);
  }
};

const user = teamMembers.value.find((member: IUser) => {
  return member.id === useDataStore().user.id;
});

const fetchMembers = async () => {
  loading.value = true;
  const members = ref([]);
  members.value = await useDataStore().fetchMembers();
  console.log("Members: ", members.value);
  const users = ref([]);
  users.value = await useDataStore().fetchAllUsers();
  console.log("Users: ", users.value);
  // check each member and find user in users array
  members.value.map((member: any) => {
    console.log("Member: ", member);
    const teamMember = ref({} as any);
    teamMember.value = users.value.find(
      (user: IUser) => user.id === member.userId
    );
    teamMember.value.status =
      member.requestStatus === "pending" ? "pending" : member.status;
    teamMember.value.role = member.role;
    teamMember.value.isAdmin = member.isAdmin;
    teamMember.value.userId = member.userId;
    teamMember.value.memberId = member._id;
    console.log("Team member: ", teamMember.value);
    // teamMember.value.groups =
    teamMembers.value.push(teamMember.value);
  });

  console.log("Members: ", teamMembers.value);
  loading.value = false;
};

onMounted(async () => {
  await fetchMembers();
});
</script>
