<template>
    <Suspense>
        <template #default>
            <ProductList />
        </template>

        <template #fallback>
            Loading...
        </template>
    </Suspense>

</template>

<script async setup lang="ts">
import { defineAsyncComponent } from 'vue'

const ProductList = defineAsyncComponent(() =>
    import('./ProductList.vue')
)

</script>

<style lang="css" scoped></style>