<template>
    <main>
        <section>
            <input type="text" name="user" id="user" v-model="username">
            <button type="button" @click="addUser()">Add</button>
        </section>
        <section>
            <form>
                <ul>
                    <li v-for="user in sortUserData"> {{ user }}
                    <button type='button' @click="removeUser(user.id)"> X</button>
                    </li>
                </ul>
            </form>
        </section>
    </main>
    
</template>
<script lang="ts" setup>
import { ref } from "vue";
import { useUserStore } from "../stores/index";
import { storeToRefs } from "pinia";

const username = ref('');
const store = useUserStore();
const { userData, sortUserData } = storeToRefs(store);
const  { addUserData, removeUserData } = store;
const addUser = () => {
    const id = (userData.value.length > 0) ? userData.value[userData.value.length-1].id++ : 0;
    addUserData({
        name: username.value,
        id: id,
        email: '',
        phone: '',
        username: ''
    });
    username.value = '';
    console.log(userData.value);
}
const removeUser = (userId: number) => {
    removeUserData(userId);
}
</script>