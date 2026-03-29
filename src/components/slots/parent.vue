<template>
    <Transition name="list">
         <p v-if="show">
            <ChildComponent #header="{ title }">
            
                <div>parent Component - {{ title }}</div>
                <div>{{ headerData }}</div>x
            </ChildComponent> 
        </p>
    </Transition>
    <button @click="show = !show"> Show Data</button>
    <table>
        <thead>
            <tr>
                <th v-for="data in tableData?.columns" :key="data"> {{  data }}</th>
                <th></th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="row in tableData?.rows" :key="row.name">
                 <td 
                    v-for="data in tableData?.columns" 
                    :key="row[data as keyof TableRow]"> 
                    {{  row[data as keyof TableRow] }}
                </td>
            </tr>
        </tbody>
    </table>
</template>
<script setup lang="ts">
import { defineAsyncComponent, ref } from 'vue';

interface TableRow {
    name: string;
    age: number;
    gender: string;
}

interface TableData {
    columns: string[];
    rows: TableRow[];
}
const ChildComponent = defineAsyncComponent(() => (import("./child.vue")));
const headerData = ref("I am back");
const show = ref(false);
const tableData =  ref<TableData>({
    columns: ['name', 'age', 'gender'],
    rows: [
        { name: 'kunal', age: 21, gender: 'male' },
        { name: 'rajat', age: 31, gender: 'male' },
        { name: 'chinky', age: 34, gender: 'female' }
    ]
})

</script>

<style scoped>
list-move,
list-enter-active,
list-leave-active {
    transition: all #a72d2d;
}

list-enter-from,
list-leave-to {
    opacity: 0;
    transform: translateX(30px);

}
</style>