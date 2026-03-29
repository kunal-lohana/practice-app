<template>
    <h2>Product App</h2>
    <div class="search-products">
        <input class="product-input" type="text" v-model="searchText" name="product-search" id="" placeholder="Search title...">
    </div>

    <section class="create-product">
        <form>
            <fieldset>
                <legend><strong>Form Information</strong></legend>
                <div class="form-field">
                    <label for="title">Title</label>
                    <input type="text" class="product-input"  name="title" id="title" placeholder="Enter Title" v-model="productForm.title">
                </div>
                <div class="form-field">
                    <label for="description">Description</label>
                    <input type="textarea" class="product-input" name="description" id="description" placeholder="Enter Descriptiion" v-model="productForm.description">
                </div>
                <button class="button-product" @click="isUpdating ? editProduct() : addProduct()"> 
                    {{ isUpdating ? 'Update' : 'Add' }}
                </button>
            </fieldset>
        </form>
    </section>

    <div class="product-container" v-if="productsData.length > 0">
        <div class="product-card" v-for="product in filteredProductData" :key="product.id">
            <header class="product-title">{{ product.title }}</header>
            <p class="product-details">{{ product.description }}</p>
            <div class="product-button">
                <button class="button-product" @click="deleteProduct(product.id)"> Delete</button>
                <button class="button-product" @click="updateProduct(product)"> Update</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onBeforeMount, ref, computed, reactive, shallowRef } from 'vue';
const productsData = ref([]);
const searchText = ref('');
const productForm = ref({ title: '', description: '', id: null});
const isUpdating = shallowRef(false);


const filteredProductData = computed(() => {
    const filterData = [...productsData.value];
    const mapData = filterData?.flatMap(({title, description, id}) => {
        if(!searchText.value) return { id, title, description };
        if(title.toLowerCase()?.includes(searchText.value.toLowerCase())) {
            return { id, title, description };
        } else {
            return [];
        }
    }) || [];
    return mapData;
});

const resetForm = () => {
    productForm.value = { title: '', description: '', id: null};
    isUpdating.value = false;
}
const editProduct = () => {
    if(productForm.value?.title && productForm.value?.description) {
        const index = productsData.value?.findIndex(data => data.id === productForm.value.id);
        // productForm.value[index] = {...productForm.value};
        productsData.value.splice(index, 1, productForm.value);
    }
    resetForm();
    isUpdating.value = false;
}

const updateProduct = (product) => {
    productForm.value = {...product};
    isUpdating.value = true;
}
const addProduct = () => {
    if(productForm.value?.title && productForm.value?.description) {
        productsData.value.unshift({
            title: productForm.value.title,
            description: productForm.value.description,
            id: Date.now(),
        })
    }
    resetForm();
}

const deleteProduct = (id) => {
    const index = productsData.value?.findIndex(data => data.id === id);
    productsData.value.splice(index, 1);
}

onBeforeMount( async() => {
    try {
        const respone = await fetch('https://fakestoreapi.com/products');
        if(!respone.ok) {
            throw Response;
        }
        productsData.value = await respone.json();
    } catch (error) {
        console.log('Error Occured! Please try again letter');
    }
})

</script>

<style scoped>
    form {
        max-width: 720px;
        margin: 2rem 0rem;
    }
    .form-field {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        margin-bottom: 1rem;
    }
    .product-container {
        display: flex;
        justify-content: center;
        align-items: start;
        flex-direction: column;
        flex-wrap: wrap;
        row-gap: 32px;
    }
    .product-card {
        display: flex;
        flex-direction: column;
        
        /* flex: 1 1 180px;
        border: 1px solid rgb(187, 171, 171); */

    }
    .product-title {
        font-weight: 700;

    }
    .product-description {
        font-weight: 500;
        margin: 4px 0px 4px 0px;

    }
    .product-button {
        display: flex;
        gap: 20px;
    }
    .button-product {
        padding: 0.5rem 2rem;
        font-weight: 700;
        background: #e9e9f1;
        font-size: medium;
        border-radius: 8px;
        color: black;
        border: none;
    }
    .product-input {
        padding: 8px;
        font-size: medium;
        font-weight: 700;
    }
    .create-product {
        margin: 0.5rem 0rem;
    }

</style>