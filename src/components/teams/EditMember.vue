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
          <span class="text-big">Edit member</span>
          <div class="button-close" @click="toggleModal">
            <img
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMTMiIHZpZXdCb3g9IjAgMCAxMyAxMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTExLjU5NTggMS41OTcxN0wxLjYwNjIgMTEuNTg2NyIgc3Ryb2tlPSIjNTE1MTUxIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTEuNTk5IDExLjU5MjhMMS42MDEwNyAxLjU5Mjc3IiBzdHJva2U9IiM1MTUxNTEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo="
            />
          </div>
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-row gap-4 items-center w-1/2">
            <div class="avatar">
              <span>{{ useDataStore().getInitials(member.name) }}</span>
              <div class="avatar-status-online"></div>
            </div>
            <div class="flex flex-col">
              <span class="text-default-semibold">{{ member.name }}</span>
              <span class="text-small">{{ member.email }}</span>
            </div>
          </div>
          <div class="flex items-center justify-end w-1/2">
            <div class="button-small-remove"><a href="">Remove</a></div>
          </div>
        </div>
        <div class="flex flex-col">
          <span class="text-small">Group</span>
          <Dropdown
            @select-option="(option) => editedMemberInfo.groups.push(option)"
            id_label="Select Group"
            :options="groupOptions"
          />
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-col w-1/2">
            <span class="text-small">Role</span>
            <Dropdown
              @select-option="
                (option) => {
                  editedMemberInfo.role = option._id;
                  editedMemberInfo.teamId = option.teamId;
                }
              "
              id_label="Select Role"
              :options="roleOptions"
            />
          </div>
          <div class="flex flex-col w-1/2">
            <span class="text-small">Status</span>
            <Dropdown
              @select-option="(option) => (editedMemberInfo.status = option)"
              :id_label="statusOptions[0].name"
              :options="statusOptions"
            />
          </div>
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-row gap-2 items-center w-full">
            <input
              type="checkbox"
              class="checkbox checkbox-success checkbox-xs rounded-none"
              required="true"
              v-model="addAttendance"
            />
            <span class="text-default-light">Add Member to Attendance</span>
          </div>
        </div>
        <transition name="slide-up" appear>
          <AttendanceForm v-if="addAttendance" />
        </transition>
      </div>
      <div class="flex flex-row justify-between">
        <div class="button-cancel" @click="toggleModal">
          <span>Cancel</span>
        </div>
        <div class="button-done" @click="editMember">
          <span>Done</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
import { useDataStore } from "@/stores/dataStore";
import Dropdown from "@/components/util/Dropdown.vue";
import AttendanceForm from "@/components/teams/AttendanceForm.vue";

const addAttendance = ref<boolean>(false);
const roleOptions = ref([] as any);
const groupOptions = ref([] as any);
const initials = ref("");

const props = defineProps({
  openModal: {
    type: Boolean,
    default: false,
  },
  member: {
    type: Object,
    default: {},
  },
  user: {
    type: Object,
    default: {},
  },
});

const editedMemberInfo = ref({
  email: "",
  groups: [] as any,
  role: "" as any,
  status: "",
  teamId: "" as any,
});

const emit = defineEmits(["closeModal", "editMember"]);
const toggleModal = () => {
  emit("closeModal");
};

const editMember = async () => {
  console.log("Edit member: ", editedMemberInfo.value);
  // const response = await authApi.post("/team/add-member/", editedMemberInfo.value);
  // console.log(response);
  emit("editMember", editedMemberInfo.value);
};

const statusOptions = ref([
  { name: "Active", value: "active" },
  { name: "Disabled", value: "disabled" },
]);

onMounted(async () => {
  console.log("Fetching users...");
  groupOptions.value = await useDataStore().fetchGroups();
  roleOptions.value = await useDataStore().fetchRoles();
  console.log("member to be edited", props.member);
  editedMemberInfo.value = {
    email: props.member.email,
    groups: props.member.groups,
    role: props.member.role,
    status: props.member.status,
    teamId: props.member.teamId,
  };
  initials.value = useDataStore().getInitials(props.member.name);
  console.log(initials.value);
});
</script>

<style scoped>
#add-new-role {
  @apply bg-white fixed justify-between overflow-y-auto right-0 top-0 z-30 duration-500 ease-in-out transform transition;
}
</style>
