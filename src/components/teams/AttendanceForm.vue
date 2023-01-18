<script setup lang="ts">
import { ref } from "vue";
import Dropdown from "../util/Dropdown.vue";

const workingTime = ref([
  { name: "Full Time", value: "fulltime" },
  { name: "Part Time", value: "parttime" },
  { name: "Freelancer", value: "freelancer" },
]);

const workingDays = ref([
  { name: "Monday", value: "monday" },
  { name: "Tuesday", value: "tuesday" },
  { name: "Wednesday", value: "wednesday" },
  { name: "Thursday", value: "thursday" },
  { name: "Friday", value: "friday" },
  { name: "Saturday", value: "saturday" },
  { name: "Sunday", value: "sunday" },
]);

const vacationResetMonth = ref([
  { name: "Jan", value: "january" },
  { name: "Feb", value: "february" },
  { name: "Mar", value: "march" },
  { name: "Apr", value: "april" },
  { name: "May", value: "may" },
  { name: "Jun", value: "june" },
  { name: "Jul", value: "july" },
  { name: "Aug", value: "august" },
  { name: "Sep", value: "september" },
  { name: "Oct", value: "october" },
  { name: "Nov", value: "november" },
  { name: "Dec", value: "december" },
]);

const attendaceInfo = ref({
  workingTime: "",
  hoursPerWeek: 0,
  workingDays: [] as string[],
  vacationDaysPerYear: 0,
  vacationResetMonth: "",
});
</script>

<template>
  <div>
    <div class="flex flex-row gap-4">
      <div class="flex flex-col w-1/2">
        <span class="text-small">Working Time</span>
        <Dropdown
          @select-option="(option) => (attendaceInfo.workingTime = option)"
          :id_label="workingTime[0].name"
          :options="workingTime"
        />
      </div>
      <div class="flex flex-col w-1/2">
        <span class="text-small">Hours per Week</span>
        <input
          type="number"
          required="true"
          class="form-default w-full"
          v-model="attendaceInfo.hoursPerWeek"
        />
      </div>
    </div>
    <div class="flex flex-col">
      <span class="text-small">Working Days</span>
      <Dropdown
        @select-option="(option) => attendaceInfo.workingDays.push(option)"
        :id_label="workingDays[0].name"
        :options="workingDays"
      />
    </div>
    <div class="flex flex-row gap-4">
      <div class="flex flex-col w-1/2">
        <span class="text-small">Vacation days per Year</span>
        <input
          type="number"
          required="true"
          class="form-default w-full"
          v-model="attendaceInfo.vacationDaysPerYear"
        />
        <div class="flex flex-row gap-4 mt-4">
          <div class="flex flex-row gap-2 items-center w-full">
            <input
              type="checkbox"
              aria-label="Email"
              name="Email"
              required="true"
              class="focus:ring-DPGREEN-500 focus:ring-inset ring-white"
              style="width: 15px; height: 15px"
            /><span class="text-default-light">Add Vacation Reset Month</span>
          </div>
        </div>
      </div>
      <div class="flex flex-col w-1/2">
        <span class="text-small">Vacation Reset Month</span>
        <Dropdown
          @select-option="
            (option) => (attendaceInfo.vacationResetMonth = option)
          "
          :id_label="vacationResetMonth[0].name"
          :options="vacationResetMonth"
        />
        <p class="mt-1 text-mini">
          The vacations left from last year will be lost automatically to the
          chosen month.
        </p>
      </div>
    </div>
  </div>
</template>
