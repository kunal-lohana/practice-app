<template>
    <div>
        <h1>Country → State selection: when you change the country, state dropdown updates automatically.</h1>
        <div class="container">
            <div>
                <label for="Country">Country</label>
                <select name="Country" id="country-data" v-model="selectedCountry">
                    <option value="">Select Country</option>
                    <option v-for="(countryV, countryK) in data" :key="countryK" :value="countryK">
                        {{  countryK }}
                    </option>
                </select>
            </div>
            <div>
                <label for="State">State</label>
                <select name="state" id="state-data" v-model="selectedState">
                    <option v-if="!selectedCountry" value="" disable>Select State</option>
                    <option  
                        v-for = "state in data[selectedCountry]" 
                        :key="state" 
                        :value="state"> 
                        {{ state }}
                    </option>
                </select>
            </div>
        </div>
    </div>
</hr>
    <div>
        <h1>Implement a search box (input) and a category filter (select) that filter the visible products in real time</h1>
        <select name="Category" id="Category" v-model="selectedCategory">
            <option value="" disabled>Select Category</option>
            <option
                v-for="category in categories"
                :key="category"
                :value="category">
                {{  category }}
            </option>
        </select>
        <ul>
            <h4>Product List...</h4>
            <li v-for="data in filteredList"> {{  data }}</li>
        </ul>
    </div>
</hr>
    <div class="">
        <h1>Implement a search box (input) and filter (select) the names in real time</h1>
        <div class="container">
            <input type="text" name="Search-data" id="searchBox" v-model="searchInput" class="select" placeholder="search name...">
                <ul>
                    <li v-for="data in filterData">{{ data }}</li>
                </ul>
            </input>    
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from "vue";
const selectedCountry = ref('');
const selectedState = ref('');
const data  =  {
    India : ['Gujrat', 'Madhya Pradesh', 'Rajasthan', 'Maharastra'],
    USA : ['California', 'Texas', 'Florida']
}


const selectedCategory = ref("");
const products = [
    { label: 'laptop', category: 'Electronics' },
    { label: 'Mobile', category: 'Electronics' },
    { label: 'laptop', category: 'Electronics' },
    { label: 'Freeze', category: 'Electric' },
    { label: 'Television', category: 'Electric' },
]
const categories = [...new Set(products.map(data => data.category))];

const filteredList = computed(() => {
   return selectedCategory.value && 
   (products?.filter(data => data.category === selectedCategory.value)?.map(data => data.label))|| [];
});

const searchInput = ref('');
const dataForSearchDropdown = [ 'kunal', 'rajat', 'kavita', 'rajiv', 'madhu', 'jay', 'ankit'];
const filterData = computed(() => {
    const data = [...dataForSearchDropdown];
    const inputValue = searchInput.value.toLowerCase();
    return data.filter(name => name.includes(inputValue));
})


</script>

<style scoped>
    select {
        padding : 10px;
        font-weight: 200;
        font-size: large;
        min-width: 10%;
    }
    .container {
        display: flex;
        flex-direction: column;
        gap: 50px 50px;

    }
    .container label {
        margin-right: 8px;
    }
    .select{
        padding : 10px;
        font-weight: 200;
        font-size: large;
        min-width: 10%;
        max-width: 50vh;
    }
</style>