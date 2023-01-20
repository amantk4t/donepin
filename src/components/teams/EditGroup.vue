<template>
  <div
    class="flex justify-end sm:w-96"
    :class="openModal ? ' -translate-x-0' : 'translate-x-full'"
    id="add-new-role"
  >
    <div
      class="dp-shadow flex flex-col gap-4 h-screen justify-between p-5 w-full sm:w-[500px]"
    >
      <div class="flex flex-col gap-4">
        <div class="flex justify-between">
          <span class="text-big">Edit group</span>
          <div class="button-close" @click="toggleModal">
            <img
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMTMiIHZpZXdCb3g9IjAgMCAxMyAxMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTExLjU5NTggMS41OTcxN0wxLjYwNjIgMTEuNTg2NyIgc3Ryb2tlPSIjNTE1MTUxIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTEuNTk5IDExLjU5MjhMMS42MDEwNyAxLjU5Mjc3IiBzdHJva2U9IiM1MTUxNTEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo="
            />
          </div>
        </div>
        <div class="flex flex-col">
          <span class="text-small">Group Name</span>
          <input
            type="email"
            aria-label="Email"
            name="Email"
            required="true"
            class="form-default w-full"
            v-model="groupName"
          />
        </div>
        <div class="flex flex-col gap-4">
          <div class="flex flex-col gap-4">
            <div class="flex flex-col">
              <Dropdown
                id_label="Add members"
                :options="members"
                @select-option="(member) => (selectedMember = member)"
              />
              <div
                class="mt-2 button-small-add cursor-pointer w-fit"
                @click="addNewMember"
              >
                <a>+ Add Member</a>
              </div>
            </div>
            <span class="-mb-3 text-small">Current Members in this group</span>
            <div class="flex flex-row gap-4" v-for="member in groupMembersProp">
              <div class="flex flex-row gap-4 items-center w-1/2">
                <div class="avatar">
                  <span>{{
                    useDataStore().getInitial(member.firstName, member.lastName)
                  }}</span>
                  <div class="avatar-status-online"></div>
                </div>
                <div class="flex flex-col">
                  <span class="text-default-semibold"
                    >{{ member.firstName }} {{ member.lastName }}</span
                  ><span class="text-small">{{ member.email }}</span>
                </div>
              </div>
              <div class="flex items-center justify-end w-1/2">
                <button @click="() => removeGpMember(member)">
                  <div class="button-small-remove">Remove</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex flex-row justify-between">
        <div class="button-cancel" @click="toggleModal">
          <span>Cancel</span>
        </div>
        <div class="button-done" @click="updateGroup"><span>Done</span></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Group } from "@/api/types";
import { ref, onMounted } from "vue";
import type { PropType } from "vue";
import { editGroup } from "@/api/group";
import { useDataStore } from "@/stores/dataStore";
import Dropdown from "../util/Dropdown.vue";
import { addGroupMember, removeGroupMember } from "@/api/teamApi";
import { createToast } from "mosha-vue-toastify";

const props = defineProps({
  openModal: {
    type: Boolean,
    default: false,
  },
  group: {
    type: Object as PropType<Group>,
    default: {},
  },
  members: {
    type: Array as PropType<any[]>,
    default: [],
  },
  groupMembersProp: {
    type: Array as PropType<any[]>,
    default: [],
  },
});

const group = ref(props.group || ({} as Group));
const { name, groupMemberId } = group.value;

const groupName = ref(name);
const groupMembers = ref(groupMemberId as any[]);
const selectedMember = ref({} as any);

const addNewMember = async () => {
  if (
    selectedMember.value.memberId &&
    !props.groupMembersProp.includes(selectedMember.value.memberId)
  ) {
    console.log("add new member: ", selectedMember.value);

    console.log("group id", group.value.id);
    console.log("member id", selectedMember.value.id);

    const newMember = await addGroupMember(
      group.value.id,
      selectedMember.value.memberId
    );
    console.log("new member: ", newMember);
    createToast(
      `${selectedMember.value.firstName} ${selectedMember.value.lastName} added to group ${groupName.value}`,
      {
        type: "success",
        position: "top-right",
        timeout: 3000,
      }
    );
    emit("fetchGroups");
  } else {
    createToast(
      `No member selected or is already in group ${groupName.value}`,
      {
        type: "danger",
        position: "top-right",
        timeout: 3000,
      }
    );
  }
};

const removeGpMember = async (member: any) => {
  console.log("remove member: ", selectedMember.value);

  console.log("group id", group.value.id);
  console.log("member id", member.memberId);

  const removedMember = await removeGroupMember(
    group.value.id,
    member.memberId
  );
  console.log("removed member: ", removedMember);
  createToast(
    `${selectedMember.value.firstName} ${selectedMember.value.lastName} removed from group ${groupName.value}`,
    {
      type: "success",
      position: "top-right",
      timeout: 3000,
    }
  );
  emit("fetchGroups");
};

const emit = defineEmits(["closeModal", "fetchGroups"]);
const toggleModal = () => {
  emit("closeModal");
};

const updateGroup = () => {
  editGroup(useDataStore().user, {
    ...group.value,
    name: groupName.value,
    groupMemberId: groupMembers.value,
  }).then((res) => {
    console.log(res);
  });
  emit("fetchGroups");
};

onMounted(() => {
  console.log("mounted edit group");
  console.log(props.group);
  console.log("Team Members ", props.members);
  props.members.forEach((member) => {
    console.log("member id: ", member.memberId);
  });
});
</script>

<style scoped>
#add-new-role {
  @apply bg-white fixed justify-between overflow-y-auto right-0 top-0 z-30 duration-500 ease-in-out transform transition;
}
</style>
