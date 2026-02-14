<script setup>

import { useGameStore } from '@/stores/game';

const props = defineProps({
    actionId: Number,
})

const gameStore = useGameStore()

const action = gameStore.getSpell(props.actionId)
</script>

<template>
    <div class="action">
        <el-tooltip
            class="box-item"
            effect="dark"
            placement="top"
        >
            <el-button class="action-button" @click="$emit('activation', action)">
                <img :src="action.icon" alt="icon">
                
            </el-button>

            <template #content>
                <div class="action-button__name">{{ action.name }}</div>
                <div class="action-button__description">{{ action.description }}</div>
            </template>
        </el-tooltip>
    </div>
</template>

<style scoped lang="scss">
.action-button {
    padding: 0;
    border: none;
    position: relative;
    height: 56px;
    width: 56px;

    &__name {
        font-size: 1rem;
        // color: #fff;
        // position: absolute;
        // bottom: 7px;
        // text-align: center;
        // width: 100%;
    }
}
</style>