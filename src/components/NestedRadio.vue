<template>
  <button @click="callFunction">Automatic Click function</button>
    <div v-for="(data, parentIndex) in radioData" :key="data.id">
        <label> 
            <input 
              :type="data.type"
              :name="data.label" 
              :id="data.id" 
              v-model="data.value"
              @change="handleParentRadio($event, parentIndex)">
            {{ data.label }} </label>
        <div v-for="childradio in data?.children" :key="childradio.id" class="children-m-20">
            <label> 
            <input 
              :type="childradio.type" 
              :name="childradio.label"
              :id="childradio.id" 
              v-model="childradio.value"
              @change="updateParentRadio(parentIndex)" >
            {{ childradio.label }} </label>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
const radioData = ref([]);
const inputType = ref('radio');

const parents = [
  { label: 'Parent', id: 'parent1', type: inputType.value, value: 'Parent 1' },
  { label: 'Parent', id: 'parent2', type: inputType.value, value: 'Parent 2' }
];

radioData.value = parents.map(parent => ({
  ...parent,
  children: [
    { label: 'children 1', id: `${parent.id}-children1`, type: inputType.value, value: `${parent.id}-Children 1` },
    { label: 'children 2', id: `${parent.id}-children2`, type: inputType.value, value: `${parent.id}-Children 2` },
    { label: 'children 3', id: `${parent.id}-children3`, type: inputType.value, value: `${parent.id}-Children 3` },
  ]
}));

const updateParentRadio = (parentIndex) => {
  const parentradio = radioData.value[parentIndex];
  parentradio.value = parentradio.children?.every((data) => data.value);
};

const handleParentRadio = (event, index) => {
  const value = event.target.value;
  radioData.value[index].value = value;
  radioData.value[index].children.map(data=> data.value = value);
}

function callFunction() {
  console.log('Automatic function called');
}

</script>

<style>
  .children-m-20 {
      margin: 10px 0px 0px 20px;
  }
</style>