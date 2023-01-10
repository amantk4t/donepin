<template>
    <div class="bg-white dp-shadow px-5">
        <div class="flex flex-col">
            <div class="flex gap-5">
                <RouterLink to="/teams"><button class="button-top-menu">Members</button>
                </RouterLink>
                <RouterLink to="/groups"><button
                        class="font-medium text-[15px] pb-1 border-b-2 border-b-[#91c959]">Groups</button></RouterLink>
                <RouterLink to="/roles"><button class="button-top-menu">Roles</button></RouterLink>
            </div>
        </div>
    </div>
    <div class="p-5">
        <div class="table-filter">
            <div class="flex gap-2">
                <div class="button-default" @click="toggleModal('add-group')">
                    <img src="@/assets/images/icon-add-group.svg" class="w-5" /><span>Add Group</span>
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
            <div class="table-row-body">
                <div class="flex" id="table-left">
                    <div class="flex flex-row items-center p-2 w-60">
                        <div class="flex flex-col">
                            <span class="text-default-semibold">Finance</span>
                            <span class="text-small">0 Members</span>
                        </div>
                    </div>
                    <div class="flex-wrap hidden items-center p-2 w-48 md:flex">
                    </div>
                </div>

                <div class="flex items-center justify-end p-2 w-20" id="table-right">
                    <div class="relative">
                        <button @click="dropdownOpen = !dropdownOpen" class="button-edit focus:outline-none relative">
                            <img src="@/assets/images/icon-modify.svg" />
                        </button>
                        <div v-show="dropdownOpen" @click="dropdownOpen = false"
                            class="fixed inset-0 h-full w-full z-10"></div>
                        <div v-show="dropdownOpen" class="absolute bg-white dp-shadow right-0 rounded-md w-32 z-20">
                            <a href="#"
                                class="border-b border-gray-100 capitalize flex hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row hover:items-center px-4 py-3 text-xs"
                                target="_pg_blank"><img src="@/assets/images/icon-edit.svg" class="mr-2" />Edit</a>
                            <a href="#"
                                class="capitalize flex flex-row hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row items-center px-4 py-3 text-xs"
                                target="_pg_blank"><img src="@/assets/images/icon-delete.svg" class="mr-2"
                                    style="width: 12px; height: 20px;" />Delete</a>
                        </div>
                    </div>
                </div>
            </div>
            <div class="table-row-body">
                <div class="flex" id="table-left">
                    <div class="flex flex-row items-center p-2 w-60">
                        <div class="flex flex-col">
                            <span class="text-default-semibold">Web Development</span>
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

                <div class="flex items-center justify-end p-2 w-20" id="table-right">
                    <div class="relative">
                        <button @click="dropdownOpen = !dropdownOpen" class="button-edit focus:outline-none relative">
                            <img src="@/assets/images/icon-modify.svg" />
                        </button>
                        <div v-show="dropdownOpen" @click="dropdownOpen = false"
                            class="fixed inset-0 h-full w-full z-10"></div>
                        <div v-show="dropdownOpen" class="absolute bg-white dp-shadow right-0 rounded-md w-32 z-20">
                            <a href="#"
                                class="border-b border-gray-100 capitalize flex hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row hover:items-center px-4 py-3 text-xs"
                                target="_pg_blank"><img src="@/assets/images/icon-edit.svg" class="mr-2" />Edit</a>
                            <a href="#"
                                class="capitalize flex flex-row hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row items-center px-4 py-3 text-xs"
                                target="_pg_blank"><img src="@/assets/images/icon-delete.svg" class="mr-2"
                                    style="width: 12px; height: 20px;" />Delete</a>
                        </div>
                    </div>
                </div>
            </div>
            <div class="table-row-body">
                <div class="flex" id="table-left">
                    <div class="flex flex-row items-center p-2 w-60">
                        <div class="flex flex-col">
                            <span class="text-default-semibold">IT</span>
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

                <div class="flex items-center justify-end p-2 w-20" id="table-right">
                    <div class="relative">
                        <button @click="dropdownOpen = !dropdownOpen" class="button-edit focus:outline-none relative">
                            <img src="@/assets/images/icon-modify.svg" />
                        </button>
                        <div v-show="dropdownOpen" @click="dropdownOpen = false"
                            class="fixed inset-0 h-full w-full z-10"></div>
                        <div v-show="dropdownOpen" class="absolute bg-white dp-shadow right-0 rounded-md w-32 z-20">
                            <a href="#"
                                class="border-b border-gray-100 capitalize flex hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row hover:items-center px-4 py-3 text-xs"
                                target="_pg_blank"><img src="@/assets/images/icon-edit.svg" class="mr-2" />Edit</a>
                            <a href="#"
                                class="capitalize flex flex-row hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row items-center px-4 py-3 text-xs"
                                target="_pg_blank"><img src="@/assets/images/icon-delete.svg" class="mr-2"
                                    style="width: 12px; height: 20px;" />Delete</a>
                        </div>
                    </div>
                </div>
            </div>
            <div class="table-row-body">
                <div class="flex" id="table-left">
                    <div class="flex flex-row items-center p-2 w-60">
                        <div class="flex flex-col">
                            <span class="text-default-semibold">Marketing</span>
                            <span class="text-small">12 Members</span>
                        </div>
                    </div>
                    <div class="flex-wrap hidden items-center p-2 w-48 md:flex">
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
                            <div class="avatar-small bg-DPGREY-50">+7&nbsp;</div>
                        </div>
                    </div>
                </div>

                <div class="flex items-center justify-end p-2 w-20" id="table-right">
                    <div class="relative">
                        <button @click="dropdownOpen = !dropdownOpen" class="button-edit focus:outline-none relative">
                            <img src="@/assets/images/icon-modify.svg" />
                        </button>
                        <div v-show="dropdownOpen" @click="dropdownOpen = false"
                            class="fixed inset-0 h-full w-full z-10"></div>
                        <div v-show="dropdownOpen" class="absolute bg-white dp-shadow right-0 rounded-md w-32 z-20">
                            <a href="#"
                                class="border-b border-gray-100 capitalize flex hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row hover:items-center px-4 py-3 text-xs"
                                target="_pg_blank"><img src="@/assets/images/icon-edit.svg" class="mr-2" />Edit</a>
                            <a href="#"
                                class="capitalize flex flex-row hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row items-center px-4 py-3 text-xs"
                                target="_pg_blank"><img src="@/assets/images/icon-delete.svg" class="mr-2"
                                    style="width: 12px; height: 20px;" />Delete</a>
                        </div>
                    </div>
                </div>
            </div>
            <div class="table-row-body">
                <div class="flex" id="table-left">
                    <div class="flex flex-row items-center p-2 w-60">
                        <div class="flex flex-col">
                            <span class="text-default-semibold">Management</span>
                            <span class="text-small">1 Member</span>
                        </div>
                    </div>
                    <div class="flex-wrap hidden items-center p-2 w-48 md:flex">
                        <div class="flex -space-x-1 overflow-hidden">
                            <div class="avatar-small bg-DPRED-500"> QW
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex items-center justify-end p-2 w-20" id="table-right">
                    <div class="relative">
                        <button @click="dropdownOpen = !dropdownOpen" class="button-edit focus:outline-none relative">
                            <img src="@/assets/images/icon-modify.svg" />
                        </button>
                        <div v-show="dropdownOpen" @click="dropdownOpen = false"
                            class="fixed inset-0 h-full w-full z-10"></div>
                        <div v-show="dropdownOpen" class="absolute bg-white dp-shadow right-0 rounded-md w-32 z-20">
                            <a href="#"
                                class="border-b border-gray-100 capitalize flex hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row hover:items-center px-4 py-3 text-xs"
                                target="_pg_blank"><img src="@/assets/images/icon-edit.svg" class="mr-2" />Edit</a>
                            <a href="#"
                                class="capitalize flex flex-row hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row items-center px-4 py-3 text-xs"
                                target="_pg_blank"><img src="@/assets/images/icon-delete.svg" class="mr-2"
                                    style="width: 12px; height: 20px;" />Delete</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <transition name="slide-fade">
        <!-- <NewMember /> -->
        <NewGroup :openModal="addGroupModalShow" @closeModal="toggleModal('add-group')" />
    </transition>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import NewGroup from '@/components/teams/AddGroup.vue';


const addGroupModalShow = ref<boolean>(false);


const toggleModal = (modalName: string) => {
    if (modalName === 'add-group') {
        addGroupModalShow.value = !addGroupModalShow.value
        console.log(addGroupModalShow.value)
    }
}


const dropdownOpen = ref(false)
</script>