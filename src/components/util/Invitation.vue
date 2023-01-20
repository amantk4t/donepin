<!-- template with buttons to accept or decline invitation -->
<template>
  <div
    class="duration-200 flex flex-col gap-1 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
  >
    <span class="text-xs">Date: {{ sentOn }}</span>
    <span class="text-default-light font-bolder">
      You have been invited to join
      <b class="font-bold">{{ sender.firstName + " " + sender.lastName }}'s</b>
      workspace!
    </span>
    <div class="flex gap-4 mt-6 items-stretch w-full">
      <button
        class="btn btn-outline rounded-[4px] btn-success btn-sm"
        @click="accept"
      >
        Accept
      </button>
      <button
        class="btn btn-outline rounded-[4px] btn-error btn-sm"
        @click="decline"
      >
        Decline
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import authApi, { getMeFn } from "@/api/authApi";
import type { IUser } from "@/api/types";
import { useDataStore } from "@/stores/dataStore";
import { acceptRequest, declineRequest } from "@/api/teamApi";
import { createToast } from "mosha-vue-toastify";
import { useRoute } from "vue-router";

const route = useRoute();

const messages = ref({} as any);
const sender = ref({} as IUser);
const sentOn = ref("");

const emit = defineEmits(["decline"]);

const accept = async () => {
  const response = await acceptRequest(
    messages.value.teamId._id,
    messages.value.userId,
    messages.value._id
  );
  console.log("Accept ", response);
  if (response.data.status === 200) {
    createToast(response.data.message, {
      type: "success",
      position: "top-right",
      showIcon: true,
    });
  } else {
    createToast(response.data.message, {
      type: "danger",
      position: "top-right",
      showIcon: true,
    });
  }
  console.log("Accept", messages.value._id);
};

const decline = async () => {
  const response = await declineRequest(
    messages.value.teamId._id,
    messages.value.userId,
    messages.value._id
  );
  console.log("Decline", response);
  if (response.data.status === 200) {
    createToast(response.data.message, {
      type: "success",
      position: "top-right",
      showIcon: true,
    });
  } else {
    createToast(response.data.message, {
      type: "danger",
      position: "top-right",
      showIcon: true,
    });
  }
};

onMounted(async () => {
  const user = await getMeFn();
  console.log(user);
  const userId = user.data.id;
  const response = await authApi.post(`/messages/getMessages/`, {
    userId: userId,
  });
  messages.value = response.data?.data[0];
  console.log(messages.value);

  sender.value = await useDataStore().fetchUserByEmail(messages.value.from);
  sentOn.value = new Date(messages.value.createdAt).toString().split("GMT")[0];
});
</script>
