<template>
    <div v-for="(data, parentIndex) in checkboxData" :key="data.id">
        <label> 
            <input 
              :type="data.type"
              :name="data.label" 
              :id="data.id" 
              v-model="data.isChecked"
              @change="handleParentCheckobx($event, parentIndex)">
            {{ data.label }} </label>
        <div v-for="childCheckbox in data?.children" :key="childCheckbox.id" class="children-m-20">
            <label> 
              <input 
                :type="childCheckbox.type" 
                :name="childCheckbox.label"
                :id="childCheckbox.id" 
                v-model="childCheckbox.isChecked"
                @change="updateParentCheckbox(parentIndex)" >
                  {{ childCheckbox.label }} 
            </label>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
const checkboxData = ref([]);
const inputType = ref('checkbox');

const parents = [
  { label: 'Parent', id: 'parent1', type: inputType.value },
  { label: 'Parent', id: 'parent2', type: inputType.value }
];

checkboxData.value = parents.map(parent => ({
  ...parent,
  isChecked: false,
  children: [
    { label: 'children 1', isChecked: false, id: `${parent.id}-children1`, type: inputType.value },
    { label: 'children 2', isChecked: false, id: `${parent.id}-children2`, type: inputType.value },
    { label: 'children 3', isChecked: false, id: `${parent.id}-children3`, type: inputType.value },
  ]
}));

const updateParentCheckbox = (parentIndex) => {
  const parentCheckbox = checkboxData.value[parentIndex];
  parentCheckbox.isChecked = parentCheckbox.children?.every((data) => data.isChecked);
};

const handleParentCheckobx = (event, index) => {
  const value = event.target.checked;
  checkboxData.value[index].isChecked = value;
  checkboxData.value[index].children.map(data=> data.isChecked = value);
}

</script>

<style>
  .children-m-20 {
      margin: 10px 0px 0px 20px;
  }
</style>