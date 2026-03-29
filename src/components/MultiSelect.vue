<template>
  <div class="multiselect" @click="toggleDropdown">
    
    <!-- Selected Chips -->
    <div class="selected-chips">
      <span v-for="item in modelValue" :key="item" class="chip">
        {{ item }}
        <span class="remove" @click.stop="removeItem(item)">×</span>
      </span>

      <input
        v-model="search"
        @focus="open = true"
        placeholder="Search..."
        class="search-input"
      />
    </div>

    <!-- Dropdown list -->
    <ul v-if="open" class="dropdown">
      <li
        v-for="item in filteredOptions"
        :key="item"
        @click.stop="toggleItem(item)"
        :class="{ selected: modelValue.includes(item) }"
      >
        <input type="checkbox" :checked="modelValue.includes(item)" /> {{ item }}
      </li>

      <li v-if="filteredOptions.length === 0" class="no-data">
        No results found
      </li>
    </ul>

  </div>
</template>

<script setup>
import { ref, computed } from "vue";


const emit = defineEmits(["update:modelValue"]);

const search = ref("");
const modelValue = ref(['Apple', 'Mango']);
const options = ref( ['Apple','Orange','Banana','Mango','Grapes']);
const open = ref(false);

// Filter items based on search
const filteredOptions = computed(() =>
  options.value.filter(
    (o) =>
      o.toLowerCase().includes(search.value.toLowerCase()) &&
      !modelValue.value.includes(o) // hide already selected
  )
);

const toggleDropdown = () => {
  open.value = !open.value;
};

const toggleItem = (item) => {
  const updated = [...modelValue.value];
  if (updated.includes(item)) {
    updated.splice(updated.indexOf(item), 1);
  } else {
    updated.push(item);
  }
  modelValue.value = [...updated];
//   emit("update:modelValue", updated);
};

const removeItem = (item) => {
    // modelValue.value = modelValue.value.filter((i) => i !== item);
    modelValue.value.splice(modelValue.value.indexOf(item), 1);
};

document.addEventListener("click", (e) => {
  if (!e.target.closest(".multiselect")) {
    open.value = false;
  }
});
</script>

<style scoped>
.multiselect {
  width: 260px;
  border: 1px solid #ccc;
  padding: 6px;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  background: white;
}

.selected-chips {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  align-items: center;
}

.chip {
  background: #eef;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  font-size: 13px;
}

.remove {
  margin-left: 6px;
  cursor: pointer;
  font-weight: bold;
}

.search-input {
  border: none;
  outline: none;
  flex: 1;
  min-width: 60px;
  padding: 4px;
}

.dropdown {
  position: absolute;
  top: 40px;
  width: 100%;
  border: 1px solid #ccc;
  background: white;
  max-height: 150px;
  overflow-y: auto;
  z-index: 10;
  border-radius: 4px;
  list-style: none;
  padding: 10px;
}

.dropdown li {
  padding: 8px;
  cursor: pointer;
}

.dropdown li:hover {
  background: #f0f0f0;
}

.dropdown li.selected {
  background: #e6f3ff;
}

.no-data {
  padding: 10px;
  text-align: center;
  color: #666;
}
</style>
