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
        v-for="(group, index) in groups"
        :key="group.id"
      >
        <div class="flex" id="table-left">
          <div class="flex flex-row items-center p-2 w-60">
            <div class="flex flex-col">
              <span class="text-default-semibold">{{ group.name }}</span>
              <span class="text-small"
                >{{ group.groupMemberId.length }} Members</span
              >
            </div>
          </div>
          <div class="flex-wrap hidden items-center md:flex p-2 w-48">
            <div class="flex -space-x-1 overflow-hidden">
              <div
                class="avatar-small bg-DPRED-500"
                v-for="member in groupMembersInfo[index]"
              >
                {{
                  useDataStore().getInitial(member.firstName, member.lastName)
                }}
              </div>
              <div
                class="avatar-small bg-DPGREY-50"
                v-if="groupMembersInfo[index].length > 5"
              >
                +{{ groupMembersInfo[index].length - 5 }}&nbsp;
              </div>
            </div>
          </div>
        </div>
        <Modify
          modal-id="deleteGroup"
          @click="(selectedGroup = group), (selectedGroupIndex = index)"
          @toggle-edit="toggleModal('edit-group')"
        />
      </div>
    </div>
  </div>
  <transition-group name="slide-fade">
    <AddGroup
      v-if="addGroupModalShow"
      :openModal="addGroupModalShow"
      :members="teamMembers"
      @closeModal="toggleModal('add-group')"
      @fetch-groups="fetchGroups"
    />
    <EditGroup
      v-if="editGroupModalShow"
      :openModal="editGroupModalShow"
      :group="selectedGroup"
      :members="teamMembers"
      :group-members-prop="groupMembersInfo[selectedGroupIndex]"
      @fetch-groups="fetchGroups"
      @closeModal="toggleModal('edit-group')"
    />
  </transition-group>
  <Modal
    button-msg="Delete"
    msg="This action is irreversible!"
    modal-id="deleteGroup"
    :title="`Are you sure you want to delete role ${selectedGroup.name}?`"
    @confirm="deleteGroup(selectedGroup.id)"
  />
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import AddGroup from "@/components/teams/AddGroup.vue";
import EditGroup from "@/components/teams/EditGroup.vue";
import { useDataStore } from "@/stores/dataStore";
import Modify from "@/components/util/Modify.vue";
import Modal from "@/components/util/Modal.vue";
import LoadingShimmer from "@/components/util/LoadingShimmer.vue";
import type { Group, IUser } from "@/api/types";
import { deleteGroupById } from "@/api/teamApi";

const addGroupModalShow = ref<boolean>(false);
const editGroupModalShow = ref<boolean>(false);
const groups = ref([] as Group[]);
const loading = ref<boolean>(false);
const selectedGroupIndex = ref<number>(0);
const selectedGroup = ref({} as Group);
const teamMembers = ref([] as IUser[]);
const groupMembersInfo = ref([] as any[]);

const toggleModal = (modalName: string) => {
  if (modalName === "add-group") {
    addGroupModalShow.value = !addGroupModalShow.value;
  } else if (modalName === "edit-group") {
    editGroupModalShow.value = !editGroupModalShow.value;
  }
};

const deleteGroup = (groupId: string) => {
  console.log("delete group", groupId);
  deleteGroupById(groupId);
};

const fetchGroups = async () => {
  loading.value = true;
  groups.value = await useDataStore().fetchGroups();
  console.log(groups.value);
  const members = await useDataStore().fetchMembers();
  console.log("Members: ", members);
  const users = await useDataStore().fetchAllUsers();
  console.log("Users: ", users);
  // check each member and find user in users array
  await members.map((member: any) => {
    console.log("Member: ", member);
    let teamMember = users.find((user: IUser) => user.id === member.userId);
    console.log("Team member: ", teamMember);
    teamMember.status =
      member.requestStatus === "pending" ? "pending" : member.status;
    teamMember.role = member.role;
    teamMember.isAdmin = member.isAdmin;
    teamMember.memberId = member._id;
    teamMembers.value.push(teamMember);
  });

  // check each teamMember and find groupMembers
  groups.value.find((group: Group) => {
    let groupMemberIds = [] as any[];
    group.groupMemberId.forEach((memberID: any) => {
      console.log(memberID);
      teamMembers.value.map((teamMember: any) => {
        if (memberID === teamMember.memberId) {
          console.log("teamMember: ", teamMember.firstName);
          console.log("groupname: ", group.name);
          console.log("groupMemberId: ", memberID);
          console.log("memberId: ", teamMember.memberId);
          groupMemberIds.push({
            groupId: group._id,
            status: group.status,
            firstName: teamMember.firstName,
            lastName: teamMember.lastName,
            group: group.name,
            memberId: teamMember.memberId,
            teamId: group.teamId,
            email: teamMember.email,
          });
        }
      });
    });
    console.log(groupMemberIds);
    groupMembersInfo.value.push(groupMemberIds);
  });
  console.log("original groupMembers ", groups.value);
  console.log("Group members info", groupMembersInfo.value);
  loading.value = false;
};

onMounted(async () => {
  fetchGroups();
});
</script>
