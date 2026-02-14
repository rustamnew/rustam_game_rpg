<script setup>
defineProps({
    enemy: Object,
    targeting: Boolean,
    turn: Boolean,
    position: String,
})

</script>

<template>
    <div class="enemy-wrap" 
        :class="targeting ? 'targeting' : null" 
        :style="position ? position : null"
        @click="targeting ? selectCurrentTarget() : null" >

        <div v-if="targeting" class="targeting-light"></div>

        <div class="enemy" v-if="enemy">
            <!-- <el-button class="target-selection" v-if="targeting" @click="selectCurrentTarget()">
                <img src="/icons/down_red.svg" alt="icon">
            </el-button> -->

            <template v-if="enemy.inventory">
                <el-tooltip
                    class="box-item"
                    effect="dark"
                    placement="right"
                >
                    <img :src="enemy.image" alt="enemy">

                    <template #content > 
                        <div class="inventory-combat">
                            <div v-for="item,index in enemy.inventory" :key="index">
                                {{ item }}
                            </div>
                        </div>
                    </template>
                </el-tooltip>
            </template>

            <template v-else>
                <img :src="enemy.image" alt="enemy">
            </template>
            

            <div class="enemy__status">
                <el-progress
                        :text-inside="true"
                        :stroke-width="20"
                        :percentage="enemy.hp / enemy.max_hp * 100 "
                        :color="customColorsHp"
                    >
                        <span>{{enemy.hp}}</span>
                </el-progress>

                <!-- <el-progress
                        :text-inside="true"
                        :stroke-width="20"
                        :percentage="enemy.mana / enemy.max_mana * 100 "
                        :color="customColorsMp"
                    >
                        <span>{{enemy.hp}}</span>
                </el-progress> -->
            </div>
        </div>
    </div>
    
</template>
<script>
export default {
    name: "EnemyStandart",

    data() {
        return {
            state: "combat",
            customColorsHp: [
                { color: 'red', percentage: 0 },
            ],
            customColorsMp: [
                { color: '#212ee2', percentage: 0 },
            ]
        }
    },
    watch: {
        turn(value)
        {
            console.log(value)
        },
        currentHp()
        {
            if (this.currentHp <= 0) {
                this.$emit('die')
            }
        }
    },
    computed: {
        currentHp() {
            return this.enemy.hp
        }
    },
    methods: {
        selectCurrentTarget() {
            this.$emit('selected', this.enemy)
        }
    }
}
</script>
<style scoped lang="scss">
.enemy-wrap {
    z-index: 6;
    position: relative;

    &.targeting {
        cursor: pointer;
    }
    .targeting-light {
        z-index: 7;
        position: absolute;
        border-radius: 50%;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 50%);
    }
}
.enemy {
    z-index: 8;
    position: relative; // for z-index


    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 300px;

    &__status {
        width: 100px;

        .hp {
            background-color: red;
            color: #fff;
        }
    }
}


</style>