<template>
    <div v-bold>Kforever</div>
    <br></br>
    <input type="text" v-model="username"></input> 

</template>

<script setup>
import { ref } from "vue";
const username = ref('');
function vFocus(el, binding) {
    el.focus();
}

function vBold(el, binding) {
    el.style.fontWeight = "bold";
}

</script>