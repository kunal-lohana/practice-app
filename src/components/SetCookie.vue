<template>
    <div class="container">
        <div>
            <label>Email
                <input type="text" name="email" v-model="emailModel">
            </label>
        </div>
        <div>
            <label>Password
                <input type="password" name="password" v-model="passwordModel">
            </label>
        </div>
        <button class="submit-button" @click="handleSubmit()">Submit</button>
    </div>

</template>
<script setup>
import { ref } from 'vue';
const emailModel = ref('');
const passwordModel = ref('');
const baseUrl = ref('http://localhost:4000');

const isValidateInput = () => {
    return (emailModel.value && passwordModel.value);
}

const checkCookieSet = async() => {
 const apiUrl = `${baseUrl.value}/check`;
    const response = await fetch(apiUrl, {
        method: 'GET',
        credentials: "include"
    })
    const data = await response.json();
    if(data?.status === 200 ) {
        console.log(data?.message);
    }
    console.log(console.log('data', data));
    console.log(document.cookie);
}

const handleSubmit = async () => {
    const apiUrl = `${baseUrl.value}/login`;
    const response = await fetch(apiUrl, {
        method: 'POST',
        body: JSON.stringify({ email: emailModel.value, password: passwordModel.value }),
        credentials: "include"
    })
    const data = await response.json();
    if(data?.status ===200) {
        checkCookieSet();
    }
    console.log(console.log('data', data.message));
    console.log(document.cookie);
}

</script>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    row-gap: 20px;
}
.submit-button {
    width: 5%;
    padding: 10px 5px 10px 5px;


}
</style>