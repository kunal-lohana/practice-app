<template>
    <h1 class="form-title">{{ productLabel }}</h1>
    <form @submit.prevent="handleSubmit()">
        <div class="container" v-for="field in formData">
            <div class="form-field">
                <label :for="field.name">{{ field.name }}</label>
            </div>
            <div class="form-field" v-if="field.type !== 'select'">
                <input 
                    :type="field.type" 
                    v-model="formData[field.name]"
                    :required="field.required"
                    @input="handleChange(field.name, formData[field.name])">
            </div>
            <div class="form-field" v-if="field.type === 'select'">
                <select :name="field.name" :id="field.name" v-model="formData[field.name]" :required="field.required">
                    <option value="" disabled>Select Option...</option>
                    <option :value="option" v-for="option in field.options" :key="option">{{ option }}</option>
                </select>
            </div>
             <div class="form-field"></div>
            <div class="form-field">
                <span v-if="errors[field.name]" class="error-product">{{ errors[field.name] }}</span>
            </div>
        </div>
        <div class="submit-button">
            <button type="submit">Submit</button>
        </div>
    </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useValidateFormData } from "../utils/validateFormData";
import type { Field } from "../models/AddProduct";

const productLabel = ref<string>('Add Product');

const fieldSet: Field[] = [{
        name: 'Username', type: 'text',  value : '', required: true
    },{
        name: 'Password', type: 'password',  value : '', required: true
    },{
        name: 'Category', type: 'select', options: ['electronic', 'electric'], required: true
    },{
        name: 'Price', type: 'number', value: '', required: true
    }
];

const { validateForm, handleChange, errors, formData } = useValidateFormData(fieldSet);

const handleSubmit = () => {
    validateForm();
}
// const initializeFormData = () => {
//     productFormValue.value.forEach(element => {
//         element['name'] = "";
//         element['category'] = "";
//         element['price'] = "";//     });
// }

</script>

<style lang="css" scoped>
.wrapper {
    border: 2px solid black;
}
.container {
    display: grid;
    grid-template-columns: 1fr 2fr;
    grid-template-rows: 2.5rem;
    row-gap: 5%;
    column-gap: 3%;
    background-color: rgb(229, 220, 220);
    padding: 10px;
    box-sizing: border-box;
    width: 30rem;
    height: max-content;
}
.form-field {
    padding: 8px;
}
.form-field input, label, select {
    font-weight: bold;
    text-transform: capitalize;
    padding: 8px;
}
.form-field input, select {
    width: 18rem;
}
.error-product {
    color: red;
    padding: 4px;
}
.submit-button {
    align-items: center;
}
button[type="submit"] {
    margin-left: 15%;
    margin-top: 24px;
    font-weight: bold;
    padding: 10px 30px;
    font-size: medium;
}
</style>