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

onMounted(async () => {
  const user = await getMeFn();
  console.log(user);
  const userId = user.data.id;
  const response = await authApi.get(
    `/notifications/getNotifications/${userId}`
  );
  console.log(response);
});
</script>
