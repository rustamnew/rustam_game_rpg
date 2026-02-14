
<script setup>

import { useGameStore } from '@/stores/game';

const props = defineProps({
    menuItemId: Number,
})

const gameStore = useGameStore()

const menuItem = gameStore.getMenuItem(props.menuItemId)
</script>

<template>
    <div class="menu-button">
        <el-button @click="$emit('click', menuItem.name)">
                <img :src="menuItem.icon" alt="icon">
        </el-button>

        <!-- <span class="menu-button__name">{{ menuItem.name }}</span> -->
    </div>
</template>

<style scoped lang="scss">
.menu-button {
    
    .el-button {
        padding: 0;
        border: none;
        position: relative;
        height: 56px;
        width: 56px;
        
        img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            object-position: center center;
        }
    }

    &__name {
        color: #fff;
        position: absolute;
        bottom: 7px;
        text-align: center;
        width: 100%;
    }
}
</style>