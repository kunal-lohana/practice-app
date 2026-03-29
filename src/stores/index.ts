import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { User } from "../models/common";

export const useUserStore = defineStore('user', () => {
    const userData = ref<User[]>([]);

    //getters
    const sortUserData = computed(() => {
        return userData.value?.sort((a: User, b: User) => (a.id - b.id));
    })

    // actions
    const addUserData = (payload: User) => {
        userData.value.push(payload);
        sortUserData
    }

    const removeUserData = (userId: string|number) => {
        userData.value = userData.value.filter(({id}) => userId != id);
        sortUserData
    }

    return { userData, sortUserData, addUserData, removeUserData }
})