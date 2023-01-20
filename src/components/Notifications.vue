<template>
  <div>
    <div
      class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
    >
      <span href="#" class="text-default">Sara Salah added a new comment.</span>
      <div class="flex justify-between w-full">
        <span href="#" class="text-small">Magica School Project</span
        ><span href="#" class="text-small">3m ago</span>
      </div>
    </div>
    <div
      class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
    >
      <span href="#" class="text-default"
        >You have been added to a project.</span
      >
      <div class="flex justify-between w-full">
        <span href="#" class="text-small">Magica School Project</span
        ><span href="#" class="text-small">3m ago</span>
      </div>
    </div>
    <div
      class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
    >
      <span href="#" class="text-default-light"
        >You have been added to a new team.</span
      >
      <div class="flex justify-between w-full">
        <span href="#" class="text-small">Magica School Project</span
        ><span href="#" class="text-small">3m ago</span>
      </div>
    </div>
    <div
      class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
    >
      <span href="#" class="text-default-light"
        >Mark Boss replied to your comment.</span
      >
      <div class="flex justify-between w-full">
        <span href="#" class="text-small">Magica School Project</span
        ><span href="#" class="text-small">3m ago</span>
      </div>
    </div>
    <div
      class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
    >
      <span href="#" class="text-default-light"
        >Your absence request has been approved.</span
      >
      <div class="flex justify-between w-full">
        <span href="#" class="text-small">Absence</span
        ><span href="#" class="text-small">3m ago</span>
      </div>
    </div>
    <div
      class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
    >
      <span href="#" class="text-default-light"
        >Your attendance change has been declined.</span
      >
      <div class="flex justify-between w-full">
        <span href="#" class="text-small">Attendance</span
        ><span href="#" class="text-small">3m ago</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useDataStore } from "@/stores/dataStore";
import authApi, { getMeFn } from "@/api/authApi";
import { createToast } from "mosha-vue-toastify";
import Invitation from "@/components/util/Invitation.vue";

onMounted(async () => {
  const user = await getMeFn();
  console.log(user);
  const userId = user.data.id;
  const response = await authApi.post(`/messages/getMessages/`, {
    userId: userId,
  });
  const messages = response.data?.data[0];
  console.log(messages);
  if (messages) {
    const { close } = createToast(Invitation, {
      timeout: -1,
      type: "default",
      position: "bottom-right",
      hideProgressBar: true,
    });
  }

  //   {
  //     "_id": "63c913a0dba253119c452a40",
  //     "teamId": {
  //         "_id": "63c2c1b1777302f4978d9aa7",
  //         "id": "63c2c1b1777302f4978d9aa7"
  //     },
  //     "userId": "63c2daf1277433372107553a",
  //     "to": "elbethelmebrahtom7@gmail.com",
  //     "from": "amantk4t@gmail.com",
  //     "message": "message",
  //     "createdAt": "2023-01-19T09:55:44.264Z",
  //     "updatedAt": "2023-01-19T09:55:44.264Z",
  //     "__v": 0
  // }
});
</script>
