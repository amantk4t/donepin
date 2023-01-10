<template>
    <div class="bg-white dp-shadow px-5">
        <div class="flex flex-col">
            <div class="flex gap-5">
                <RouterLink to="/teams">
                    <button class="button-top-menu">Members</button>
                </RouterLink>
                <RouterLink to="/groups">
                    <button class="button-top-menu">Groups</button>
                </RouterLink>
                <RouterLink to="/roles">
                    <button class="font-medium text-[15px] pb-1 border-b-2 border-b-[#91c959]">Roles</button>
                </RouterLink>
            </div>
        </div>
    </div>
    <div id="content" class="p-5">
        <div class="table-filter">
            <div class="flex gap-2">
                <div class="button-default">
                    <img src="@/assets/images/icon-add-role.svg" class="w-5" />
                    <span>Add Role</span>
                </div>
            </div>
            <div class="flex">
                <select class="form-filter w-44">
                    <option selected>Role</option>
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
                        <span class="text-small">Role Name</span>
                    </div>
                    <div class="hidden p-2 w-48 md:flex md:items-end">
                        <span class="text-small">Members</span>
                    </div>
                </div>
                <div class="flex items-end justify-end p-2 w-20">
                    <span class="text-small">Actions</span>
                </div>
            </div>
            <div class="table-row-body">
                <div class="flex" id="table-left">
                    <div class="flex flex-row items-center p-2 w-60">
                        <div class="flex flex-col">
                            <span class="text-default-semibold">Admin</span>
                            <span class="text-small">1 Member</span>
                        </div>
                    </div>
                    <div class="flex-wrap hidden items-center p-2 w-48 md:flex">
                        <div class="avatar-small bg-DPRED-500"> QW
                        </div>
                    </div>
                </div>
                <div class="flex items-start justify-end p-2 w-20" id="table-right">
                    <div x-data="{ dropdownOpen: false }" class="relative">
                        <div class="button-edit" @click="dropdownOpen = !dropdownOpen">
                            <img src="@/assets/images/icon-modify.svg" />
                        </div>
                        <div x-show="dropdownOpen" @click="dropdownOpen = false" class=" inset-0 h-full w-full z-10">
                        </div>
                        <div v-if="dropdownOpen" class="button-edit-dropdown dp-shadow">
                            <div class="button-edit-dropdown-links">
                                <img src="@/assets/images/icon-edit.svg"
                                    class="button-edit-dropdown-icon" /><span>Edit</span>
                            </div>
                            <div class="divider"></div>
                            <div class="button-edit-dropdown-links">
                                <img src="@/assets/images/icon-delete.svg"
                                    style="width: 12px; height: 20px;" /><span>Delete</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="table-row-body">
                <div class="flex" id="table-left">
                    <div class="flex flex-row items-center p-2 w-60">
                        <div class="flex flex-col">
                            <span class="text-default-semibold">Employee</span>
                            <span class="text-small">2 Members</span>
                        </div>
                    </div>
                    <div class="flex-wrap hidden items-center p-2 w-48 md:flex">
                        <div class="flex -space-x-1 overflow-hidden">
                            <div class="avatar-small bg-DPRED-500"> QW
                            </div>
                            <div class="avatar-small bg-DPRED-500"> QW
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flex items-start justify-end p-2 w-20" id="table-right">
                    <div x-data="{ dropdownOpen: false }" class="relative">
                        <div class="button-edit" @click="dropdownOpen = !dropdownOpen">
                            <img src="@/assets/images/icon-modify.svg" />
                        </div>
                        <div x-show="dropdownOpen" @click="dropdownOpen = false" class=" inset-0 h-full w-full z-10">
                        </div>
                        <div v-if="dropdownOpen" class="button-edit-dropdown dp-shadow">
                            <div class="button-edit-dropdown-links">
                                <img src="@/assets/images/icon-edit.svg"
                                    class="button-edit-dropdown-icon" /><span>Edit</span>
                            </div>
                            <div class="divider"></div>
                            <div class="button-edit-dropdown-links">
                                <img src="@/assets/images/icon-delete.svg"
                                    style="width: 12px; height: 20px;" /><span>Delete</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="table-row-body">
                <div class="flex" id="table-left">
                    <div class="flex flex-row items-center p-2 w-60">
                        <div class="flex flex-col">
                            <span class="text-default-semibold">Client</span>
                            <span class="text-small">9 Members</span>
                        </div>
                    </div>
                    <div class="flex-wrap hidden items-center md:flex p-2 w-48">
                        <div class="flex -space-x-1 overflow-hidden">
                            <div class="avatar-small bg-DPRED-500"> QW
                            </div>
                            <div class="avatar-small bg-DPRED-500"> QW
                            </div>
                            <div class="avatar-small bg-DPRED-500"> QW
                            </div>
                            <div class="avatar-small bg-DPRED-500"> QW
                            </div>
                            <div class="avatar-small bg-DPRED-500"> QW
                            </div>
                            <div class="avatar-small bg-DPGREY-50">+4&nbsp;</div>
                        </div>
                    </div>
                </div>
                <div class="flex items-start justify-end p-2 w-20" id="table-right">
                    <div x-data="{ dropdownOpen: false }" class="relative">
                        <div class="button-edit" @click="dropdownOpen = !dropdownOpen">
                            <img src="@/assets/images/icon-modify.svg" />
                        </div>
                        <div x-show="dropdownOpen" @click="dropdownOpen = false" class=" inset-0 h-full w-full z-10">
                        </div>
                        <div v-if="dropdownOpen" class="button-edit-dropdown dp-shadow">
                            <div class="button-edit-dropdown-links">
                                <img src="@/assets/images/icon-edit.svg"
                                    class="button-edit-dropdown-icon" /><span>Edit</span>
                            </div>
                            <div class="divider"></div>
                            <div class="button-edit-dropdown-links">
                                <img src="@/assets/images/icon-delete.svg"
                                    style="width: 12px; height: 20px;" /><span>Delete</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const dropdownOpen = ref(false)
</script>