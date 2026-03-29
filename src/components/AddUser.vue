<template>
    <div class="wrapper">
        <h4>User Details Form</h4>
        <form id="add-user-details"  class="add-user">
            <div class="input-field" v-for="field in formFields">
                <label :for="field.name">{{ field.label }}</label>
                <input 
                    :type="field.text" 
                    :name="field.name" 
                    :id="field.name"
                    v-model="formFieldValues[field.name as keyof formField]">
            </div>
            <!-- <div class="input-field">
                <label for="username">User Name</label>
                <input type="text" name="username" id="username">
            </div>
            <div class="input-field">
                <label for="email">Email</label>
                <input type="email" name="email" id="email">
            </div>
            <div class="input-field">
                <label for="phone">Phone Number</label>
                <input type="number" name="phone-number" id="phone-number">
            </div> -->
            <div class="input-field-button">
            <button type="submit">Submit</button>
            </div>
        </form>
        <pre> {{  formFieldValues }}</pre>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { FormFields } from "../models/common";
// import { FormFields, FormField } from "./"
const formFields = ref<FormFields>([
    { name: 'username', label: 'User Name', text: 'text' },
    { name: 'email', label: 'Email', text: 'email' },
    { name: 'phoneNumber', label: 'Phone Number', text: 'number' },
]);
type formField = {
    username: string;
    email: string;
    phoneNumber: string;
}
const formFieldValues = ref<formField>({
    username: '',
    email: '',
    phoneNumber: ''
})
</script>

<style lang="css" scoped>
.wrapper {
    background-color: whitesmoke;
    border-radius: 3px;
    margin: 2rem 0px;
    h4 {
        display: flex;
        justify-content: center;
    }
    .add-user {
        display: flex;
        flex-direction: column;
        row-gap: 1rem;
        .input-field {
            display: flex;
            justify-content: flex-start;
            padding: 0px 4rem;
            label {
                flex: 1;
                padding: 0 .5rem;
            }
            input {
                flex: 2;
                padding: 0 .2rem;
            }
        }
        .input-field-button {
            display: flex;
            justify-content: center;
            button {
                padding: .4rem 1.4rem;
                background-color: #bbbbbb;
            }
        }
    }
}

</style>