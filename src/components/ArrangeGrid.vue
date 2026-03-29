<template>
    <h1>Arrange Grid</h1>
    <div class="container">
        <div class="child"></div>
        <div class="child"></div>
        <div class="child"></div>
        <div class="child"></div>
        <div class="child"></div>
         <div class="child"></div>
        <div class="child"></div>
        <div class="child"></div>
    </div>
</template>


<style lang="css" scoped>
.container {
    /* width: 100%; */
    display: grid;
    /* grid-template-columns: repeat(auto-fit, 300px); */
    grid-template-columns: 1fr 2fr 1fr 2fr;
    grid-template-rows: 1fr 2fr;
    gap: 8px;
    justify-content: center;
}
.child {
    height: 200px;
    /* width: 200px; */
    /* max-width: 200px; */
    border: 1px solid black;
}
</style>