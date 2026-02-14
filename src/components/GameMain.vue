<script setup>
import { useGameStore } from '@/stores/game';

import ActionButton from './interface/ActionButton.vue';
import MenuButton from './interface/MenuButton.vue';

import EnemyStandart from './enemies/enemyStandart.vue';

import SvgPlus from '../assets/svg/plus.svg?raw'
import SvgMinus from '../assets/svg/minus.svg?raw'

</script>

<template>
    <div class="game-main">
        <div class="location">
            <img :src="currentLocation.image" alt="forest">
        </div>

        <div class="interface">

            <div class="character">
                <div class="avatar">
                    <img :src="'/images/avatars/avatar-1.png'" alt="avatar">

                    <div class="level">
                        {{ character.level }}
                    </div>

                    <div class="level-up" v-if="character.level_points" @click="dialogStatPanel = true">
                        <img :src="'/icons/up-round_orange-green.svg'" alt="levelup">
                    </div>
                </div>

                <div v-if="state === 'combat'" class="status">
                    <el-progress
                        :text-inside="true"
                        :stroke-width="20"
                        :percentage="character.hp / character.max_hp * 100 "
                        :color="customColorsHp"
                    >
                        <span>{{character.hp}}</span>
                    </el-progress>

                    <el-progress
                        :text-inside="true"
                        :stroke-width="20"
                        :percentage="character.mana / character.max_mana * 100 "
                        :color="customColorsMp"
                    >
                        <span v-if="character.mana">{{character.mana}}</span>
                        <span style="color: black" v-else>no mana</span>
                    </el-progress>

                    <!-- 
                    <div class="hp">100%</div>
                    <div class="mp">100%</div> 
                    -->
                </div>
            </div>

            <div class="actions" v-if="state === 'combat'">
                <ActionButton v-for="actionId, index in actions" 
                    :key="index" 
                    :actionId="actionId"
                    @activation="startCastSpell(actionId)"
                />
            </div>

            <div class="turn-count" v-if="state === 'combat'">
                {{ turn }}
            </div>

            <div  class="turn-next" :class="!didAction ? 'passive' : null" v-if="state === 'combat'">
                <el-button @click="doNextTurn">Next turn</el-button>
            </div>

            <div class="menu">
                <div class="buttons">
                    <MenuButton v-for="item, index in menu_items" 
                    :key="index" 
                    :menuItemId="item"
                    />
                </div>
            </div>

            <div class="answer" v-if="state === 'dialog'">              
                <div class="item" @click="onAnswer(2)">
                    Пойти дальше
                </div>

                <div class="item" @click="onAnswer(3)">
                    Подождать
                </div>
            </div>

            <div class="subtitle" v-if="state === 'dialog'">
                <div class="text">
                    Вы решаете какое действие предпринять дальше
                </div>
            </div>

            <el-dialog v-model="dialogStatPanel" 
                class="stats-dialog"
                title="Character stats"
                width="300" 
                append-to-body>

                <el-form :model="character.stats">
                    <!-- label-position="left" -->
                    <el-form-item :label-width="labelWidth" label="Strength">
                        <el-input-number class="stats-input"
                        @change="onStatChange($event, 'strength')" 
                        v-model="character.stats.strength" 
                        :min="1" 
                        :max="character.level_points ? character.stats.strength + 1 : character.stats.strength" 
                        :disabled="!isLevelPointsLeft"
                        >
                            <template #decrease-icon>
                                <div class="el-input-number__icon" v-html="SvgMinus"></div>
                            </template>

                            <template #increase-icon>
                                <div class="el-input-number__icon" v-html="SvgPlus"></div>
                            </template>
                        </el-input-number>
                    </el-form-item>

                    <el-form-item :label-width="labelWidth" label="Agility">
                        <el-input-number @change="onStatChange($event, 'agility')" class="stats-input" v-model="character.stats.agility" :min="1" :max="100"  >
                            <template #decrease-icon>
                                <div class="el-input-number__icon" v-html="SvgMinus"></div>
                            </template>

                            <template #increase-icon>
                                <div class="el-input-number__icon" v-html="SvgPlus"></div>
                            </template>
                        </el-input-number>
                    </el-form-item>

                    <el-form-item :label-width="labelWidth" label="Intellect">
                        <el-input-number @change="onStatChange($event, 'intellect')" class="stats-input" v-model="character.stats.intellect" :min="1" :max="100"  >
                            <template #decrease-icon>
                                <div class="el-input-number__icon" v-html="SvgMinus"></div>
                            </template>

                            <template #increase-icon>
                                <div class="el-input-number__icon" v-html="SvgPlus"></div>
                            </template>
                        </el-input-number>
                    </el-form-item>

                    <el-form-item :label-width="labelWidth" label="Vitality">
                        <el-input-number @change="onStatChange($event, 'vitality')" class="stats-input" v-model="character.stats.vitality" :min="1" :max="100"  >
                            <template #decrease-icon>
                                <div class="el-input-number__icon" v-html="SvgMinus"></div>
                            </template>

                            <template #increase-icon>
                                <div class="el-input-number__icon" v-html="SvgPlus"></div>
                            </template>
                        </el-input-number>
                    </el-form-item>
                </el-form>
                
            </el-dialog>
        </div>
        <div class="enemies" v-if="state === 'combat'">
            <EnemyStandart 
                ref="enemy_1" 
                :enemy="enemy_1" 
                :targeting="targeting"
                :position="locationEnemyPosition"
                @selected="onTargetSelection"
                @die="onEnemyDie"
            />
        </div>     
    </div>
</template>

<script>
import { ElMessage } from 'element-plus'
import { useSound } from '@vueuse/sound'
import soundfile_hit from '../assets/sound/hit.mp3'

export default {
    name: "GameMain", 

    data() {
        const gameStore = useGameStore();
        const sound_hit = useSound(soundfile_hit);

        return {
            gameStore,
            sound_hit,
            dialogStatPanel: false,
            labelWidth: 100,
            state: "combat",
            targeting: false,

            currentLocationId: 1,

            castingSpell: null,
            selectedTarget: null,

            turn: 0,



            didAction: false,

            // Перенести в стор
            character: {
                level: 1,
                level_points: 1,

                hp: 100,
                max_hp: 100,

                mana: 50,
                max_mana: 50,

                stats: {
                    strength: 1,
                    agility: 1,
                    intellect: 1,
                    vitality: 1,
                }
            },
            actions: [1, 2],

            //сеттингс?
            menu_items: [1],

            enemy_1: {
                image: '/images/enemies/enemy-1.png',
                // inventory: [
                //     'sword',
                //     'armor'
                // ],
                hp: 50,
                max_hp: 50,
            },

            // HP and MP colors
            customColorsHp: [
                { color: 'red', percentage: 0 },
            ],
            customColorsMp: [
                { color: '#212ee2', percentage: 0 },
            ]
        }
    },
    watch: {
        turn() {
            this.onTurnBegin()
        }
    },
    computed: {
        // возможно стоит пойти другим путём, либо в диалог кидать копию объекта
        totalSkillPoints() {
            return 4 + this.character.level // 4 - статы по единичке
        },
        isLevelPointsLeft() {
            return this.character.level_points
        },
        currentLocation() {
            return this.gameStore.getLocation(this.currentLocationId)
        },
        locationEnemyPosition() {
            const styleStringStart = `transform: `

            let styleStringBuilded = ''

            if (this.currentLocation.scale) {
                styleStringBuilded += `scale(${this.currentLocation.scale}) `
            }
            if (this.currentLocation.offsetX) {
                styleStringBuilded += `translateX(${this.currentLocation.offsetX}px) `
            }
            if (this.currentLocation.offsetY) {
                styleStringBuilded += `translateY(${this.currentLocation.offsetY}px) `
            }
            if (styleStringBuilded) {
                return styleStringStart + styleStringBuilded
            } else {
                return ""
            }
            
        }
    },
    created() {
        // this.dataMain = dataMain
        // this.dataSettings = dataSettings
        // this.dataSkills = dataSkills
    },
    methods: {
        startCastSpell(spell_id)
        {
            this.castingSpell = spell_id;
            this.targeting = true;
        },
        endCastSpell() {
            
            const target = this.selectedTarget;
            const spell = this.gameStore.getSpell(this.castingSpell);

            console.log(target)
            console.log(spell)

            if (this.character.mana < spell.cost) {
                ElMessage({
                    message: 'No mana',
                    offset: 100,
                    customClass: 'message-no-mana'
                })
                return
            }

            // Потом сделать через копировани объекта и его последующее применение после ВСЕХ вычислений

            // Подсчёт урона
            let totalDamage = spell.damage
            totalDamage += spell.damage + this.character.stats.strength * 2

            // Расчёт крита
            const randomNumber = Number(Math.random().toFixed(2)) // 0.00 <--> 1.00
            const isCrit = randomNumber + this.character.stats.agility * 0.01 > 0.80 

            if (isCrit) {
                totalDamage = totalDamage * 2

                ElMessage({
                    message: 'Crit!',
                    offset: 100,
                    customClass: 'message-crit'
                })
            }

            // Нанесение урона (лечение если отрицательное значение)
            if (Object.prototype.hasOwnProperty.call(spell, 'damage')) {
                target.hp = target.hp - totalDamage
            }

            // Вычитание стоимости маны (если есть стоимость)
            if (Object.prototype.hasOwnProperty.call(spell, 'cost')) {
                this.character.mana = this.character.mana - spell.cost;
            }

            // Дальнейшие вычисления делать тут
            // this.playSound(spell.sound_success)
            this.sound_hit.play()

            this.targeting = false
            this.didAction = true
        },
        selectTarget() {
            this.targeting = true
        },
        onTargetSelection(event) {
            this.selectedTarget = event

            this.endCastSpell()
        },
        onEnemyDie(event) {
            console.log(event)

            setTimeout(() => {
                this.enemy_1.hp = this.enemy_1.max_hp
                this.turn = 0

                if (this.currentLocationId < 4) {
                    this.currentLocationId++
                } else {
                    this.currentLocationId = 1
                }

            this.character.level_points++
            }, 2000)
            
        },
        doNextTurn() {
            this.turn = this.turn + 1;
            this.didAction = false;
            
        },
        onTurnBegin() {
            // Восстановление HP
            if (this.character.hp + this.character.stats.vitality < this.character.max_hp) {
                this.character.hp = this.character.hp + this.character.stats.vitality
            } else {
                this.character.hp = this.character.max_hp
            }

            // Восстановление MP
            if (this.character.mana + this.character.stats.intellect < this.character.max_mana) {
                this.character.mana = this.character.mana + (this.character.stats.intellect * 10)
            } else {
                this.character.mana = this.character.max_mana
            }
        },
        /*playSound(filename) {
            sound_hit()
            console.log(filename)
        }*/
        onStatChange(event, statName) {
            console.log(this.totalSkillPoints)
            console.log(event)
            console.log(statName)
            this.character.level_points = this.character.level_points - 1
        }
    }
}
</script>

<style scoped lang="scss">
    .game-main {
        // width: 1200px;
        // height: 800px;
        width: 100%;
        height: 100%;
        overflow: hidden;

        position: relative;
        padding: 30px;

        .location {
            z-index: 1;

            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            left: 0;

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center center;
            }
        }

        .interface {
            z-index: 5;

            position: relative;
            height: 100%;
            width: 100%;

            .character {
                position: absolute;
                top: 0;
                left: 0;

                display: flex;
                flex-direction: column;

                .avatar {
                    position: relative;

                    .level {
                        position: absolute;
                        top: -15px;
                        left: -15px;
                        border-radius: 50%;
                        border: 3px solid green;
                        background-color: #ffffff;
                        color: #4e341f;
                        width: 30px;
                        height: 30px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                    }

                    .level-up {
                        cursor: pointer;

                        position: absolute;
                        top: -20px;
                        right: -20px;
                        width: 40px;
                        height: 40px;
                        background-color: green;
                        border-radius: 50%;

                        img {
                            width: 100%;
                            height: 100%;
                        }
                    }
                }

                

                .status {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    color: #fff;
                    min-width: 100px;
                }
            }

            .actions {
                position: absolute;
                bottom: 0;
                left: 0;
                right: 0;

                background-color: gray;
                padding: 10px;
                display: flex;
                justify-content: center;
                gap: 24px;
            }

            .menu {
                position: absolute;
                right: 0;
                top: 0;
            }

            .answer {
                position: absolute;
                left: 10%;
                right: 10%;
                top: 30%;

                .item {
                    background-color: rgba($color: #666464, $alpha: 0.7);
                    color: #fff;
                    padding: 5px 10px;
                    margin-bottom: 8px;
                    cursor: pointer;
                    text-align: center
                }
            }

            .subtitle {
                position: absolute;
                left: -30px;
                right: -30px;
                bottom: 0;

                .text {
                    height: 100%;
                    width: 100%;
                    background-color: rgba($color: #4e341f, $alpha: 0.7);
                    color: #fff;
                    padding: 10px 16px;
                    font-size: 20px;
                    
                    min-height: 100px;
                    margin-bottom: -30px;
                    // cursor: pointer;
                }
            }

            .turn-count {
                position: absolute;
                top: 0;
                left: 50%;
                width: 64px;
                height: 64px;
                display: flex;
                justify-content: center;
                align-items: center;
                line-height: 1;
                padding: 10px;
                font-size: 2rem;
                transform: translateX(-50%);
                border-radius: 50%;
                background: gray;
                color: #fff;
            }

            .turn-next {
                position: absolute;
                right: 0;
                top: 50%;

                &.passive {
                    transition: opacity 0.5s;
                    opacity: 0.7;

                    &:hover {
                        opacity: 1;
                    }
                }
            }
        }

        .enemies {
            z-index: 6;
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            bottom: 20%;
    
        }
        
    }
</style>

<style lang="scss"> 
.el-dialog {
    &.stats-dialog {
        background: green;
        color: white;
        border: 5px solid orange;
        border-radius: 10px;

        .el-dialog__title {
            color: #fff;
        }
        .el-form-item__label {
            color: #fff;
            justify-content: center;
            text-align: center;
        }
        .el-dialog__close {
            color: #ffffff;
        }

        .stats-input {
            .el-input__wrapper {
                background: none;
                box-shadow: none;
            }
            .el-input__inner {
                color: #fff;
                font-weight: 600;
                font-size: 20px;
            }
            .el-input-number__icon {
                display: flex;
            }
            .el-input-number__decrease, 
            .el-input-number__increase {
                border: none;
                background: none;
                color: #ffffff;

                svg {
                    width: 30px;
                    height: 30px;
                }
            }
            .el-input-number__decrease:hover ~ .el-input:not(.is-disabled) .el-input__wrapper {
                // box-shadow: 0 0 0 1px var(--el-input-focus-border-color, var(--el-color-primary)) inset;
                box-shadow: none;
            }
            .el-input-number__increase:hover ~ .el-input:not(.is-disabled) .el-input__wrapper {
                box-shadow: none;
            }
            .el-input__wrapper {
                pointer-events: none;
            }
        }
    }
}

.el-button {
    img {
        min-width: 30px;
        min-height: 30px;
    }
    &.target-selection {
        appearance: none;
        background: none;
        border: none;

        &:hover {
            background: none;
        }

        img {
            width: 64px;
        }
    }
}
</style>

