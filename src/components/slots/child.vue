<template>
    <div> Child Component</div>
    <slot name="header" :title="title"></slot>
</template>
<script setup lang="ts">
import { ref } from 'vue';

const title=ref("passing data from child to parent")
</script>