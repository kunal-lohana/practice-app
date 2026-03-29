<template>
    <h1> Infinite scroll concept</h1>
    <div class="scroll-container">
        <div class="yellow-box"></div>
        <div class="orange"></div>

        <div class="box" ref="box_element"></div>
        
    </div>  
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
    const observerOptions = {
        threshold: 1,
        root: null,
        rootMargin: "20px",
        scrollMargin: "0px",
    }

    const box_element = ref<HTMLDivElement | null>(null);
    const handleObserver = (entries: IntersectionObserverEntry[]) => {
        entries.forEach((element: IntersectionObserverEntry) => {
            console.log(element.isIntersecting, observerOptions);
            // here we can call api, it will called only we can see selected element now.
        });
    }
    onMounted(() => {
        if (box_element.value) {
            const observer = new IntersectionObserver(handleObserver);
            observer.observe(box_element.value);
        }
    })
</script>

<style scoped>
.scroll-container {
    margin: auto auto;
    overflow-y: auto;
    max-height: 150px;
    padding: 8px;
    border : 1px solid red;
    width: 50%;
}
.yellow-box {
    height: 200px;
    max-height: 200px;
    border: 1px solid;
    background-color: yellow;

}
.orange {
    margin-top: 10px;
    height: 80px;
    background-color: orange;
    border: 1px solid;
}
.box {
    margin-top: 10px;
    height: 50px;
    background-color: black;
    border: 1px solid;
    /* position: absolute; */

}
</style>