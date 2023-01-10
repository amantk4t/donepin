<template>
    <transition name="slide-fade" appear>
        <div class="text-standard" v-if="showMenu">
            <div
                class="-translate-x-full absolute bg-DPBLUE-500 duration-500 ease-in-out flex flex-col justify-between left-0 md:relative md:translate-x-0 min-h-screen transform transition w-60 z-20">
                <div class="divide-DPBLUE-300 divide-y">
                    <div class="flex items-center justify-between p-4"><a href="index.html"><img
                                src="@/assets/images/donepin-logo-light.svg" class="h-7" /></a>
                        <img class="cursor-pointer h-3" src="@/assets/images/icon-sidebar-burger-menu.svg"
                            @click="closeMenu" />
                    </div>
                    <div class="flex flex-col">
                        <router-link :to="{ path: '/dashboard' }">
                            <div class="sidebar-button">
                                <img src="@/assets/images/icon-sidebar-home.svg" class="p-2 w-7" /><span>Home</span>
                            </div>
                        </router-link>
                        <router-link :to="{ path: '/teams' }">
                            <div class="sidebar-button">
                                <img src="@/assets/images/icon-sidebar-team.svg" class="p-2 w-7" /><span>Team</span>
                            </div>
                        </router-link><a href="attendance-time-clock.html">
                            <div class="sidebar-button">
                                <img src="@/assets/images/icon-sidebar-attendance.svg"
                                    class="p-2 w-7" /><span>Attendance</span>
                            </div>
                        </a><a href="projects.html">
                            <div class="sidebar-button">
                                <img src="@/assets/images/icon-sidebar-work.svg" class="p-2 w-7" /><span>Projects</span>
                            </div>
                        </a>
                        <div class="sidebar-button">
                            <img src="@/assets/images/icon-sidebar-work.svg" class="p-2 w-7" /><span>Finance</span>
                        </div>
                        <div class="sidebar-button">
                            <img src="@/assets/images/icon-sidebar-work.svg" class="p-2 w-7" /><span>My Tasks</span>
                        </div>
                        <div class="sidebar-button">
                            <img src="@/assets/images/icon-header-notification.svg"
                                class="p-2 w-7" /><span>Notifications</span>
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <div class="items-start pb-1 pt-3 px-5"><span
                                class="text-DPBLUE-200 text-gray-500 text-xs uppercase">Favorite Projects</span>
                        </div>
                        <div class="sidebar-button-favorites">
                            <button style="background-color: #f15f5f;"
                                class="sidebar-button-favorites-avatar"></button><a href="" target="_pg_blank"
                                class="text-white">Logo Design</a>
                        </div>
                        <div class="sidebar-button-favorites">
                            <button style="background-color: #70dfe7;"
                                class="sidebar-button-favorites-avatar"></button><a href="" target="_pg_blank"
                                class="text-white">Project Tone</a>
                        </div>
                        <div class="sidebar-button-favorites">
                            <button style="background-color: #7ceebe;"
                                class="sidebar-button-favorites-avatar"></button><a href="" target="_pg_blank"
                                class="text-white">Mala Company</a>
                        </div>
                        <div class="sidebar-button-favorites">
                            <button style="background-color: #e3cf84;"
                                class="sidebar-button-favorites-avatar"></button><a href="" target="_pg_blank"
                                class="text-white">Somsads das sd e Client tu ama nue</a>
                        </div>
                        <div class="sidebar-button-favorites">
                            <button style="background-color: #8c42de;"
                                class="sidebar-button-favorites-avatar"></button><a href="" target="_pg_blank"
                                class="text-white">All In dlop and nope project</a>
                        </div>
                    </div>
                </div>
                <div class="bottom-0 sticky">
                    <button href="#performance" class="sidebar-button-settings">
                        <img src="@/assets/images/icon-sidebar-settings.svg" class="p-2" />Settings
                    </button>
                </div>
            </div>
        </div>
    </transition>
</template>

<script setup lang="ts">
defineProps({
    showMenu: {
        type: Boolean,
        default: true
    }
})

const emit = defineEmits(['close'])

const closeMenu = () => {
    emit('close')
}
</script>

<style scoped>

</style>