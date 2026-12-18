let sado_list = [
{"name":"에르핀(왕도)", "id":"erpin_royale", "release":"2026.3.28",
"skills":{
    "fresh":{"name":"마력 난타",
        "summary":`
            SP를 모두 소모할 때까지 왕마력탄을 발사해 무작위 적들에게 범위 마법 피해를 입힌다.
            왕마력탄을 발사할 때마다 SP를 일정량 소모하며, 해당 스킬로 적 처치 시 자신의 SP를 회복한다.
            왕마력탄을 발사하는 동안 받는 피해량이 감소하며, 스킬이 종료되면 자신의 HP를 회복한다.
            `,
        "config": {
            "stats": {
            "damagePerHit": [400, 440, 480, 520, 560, 600, 640, 680, 720, 760, 800, 840, 880],
            "spCostPerShot": 20,
            "spRecoveryOnKill": 10,
            "damageReduction": 60,
            "hpHealMaxHpRatio": 20
            }, "getDesc"(n) {
                const s = this.stats;
                return `
                    타수당 마법 피해: ${s.damagePerHit[n]}%
                    왕마력탄 SP 소모량: ${s.spCostPerShot}
                    SP 회복량: ${s.spRecoveryOnKill}
                    받는 피해량 감소: ${s.damageReduction}%
                    HP 회복: 최대 체력의 ${s.hpHealMaxHpRatio}%
                    `;
            }
        },
        "condition":{
            "before":"",
            "during":"",
            "after":""
        }
    }, "senior":{"name":"에르피엔 펀치", "cooltime":{"pve":60, "pvp":25},
        "summary":`
            스킬 피해량이 증가하고, 에르피엔 펀치로 적들에게 8회 범위 마법 피해를 입힌다. 마지막 타격에 더 높은 피해를 입힌다.
            공격하는 동안 적의 타겟 대상이 되지 않고, <span>무적</span> 상태가 된다.
            <span>무적</span> : 모든 피해 및 디버프에 면역이 된다.
            `,
        "config": {
            "stats": {
            "skillDmgInc": [37.5, 40, 42.5, 45, 47.5, 50, 52.5, 55, 57.5, 60, 62.5, 65, 67.5],
            "skillDmgIncDur": 25,
            "magDmg": [1750, 1925, 2100, 2275, 2450, 2625, 2800, 2975, 3150, 3325, 3500, 3675, 3850],
            "magDmgPvp": [1155, 1274, 1386, 1505, 1617, 1736, 1848, 1967, 2079, 2198, 2310, 2429, 2541],
            "magDmgLast": [645, 690, 735, 780, 825, 870, 915, 960, 1005, 1050, 1095, 1140, 1185],
            "magDmgLastPvp": [426, 455, 485, 515, 545, 574, 604, 634, 663, 693, 723, 752, 782],
            }, "getDesc"(n) {
                const s = this.stats;
                return `
                    스킬 피해량 증가: ${s.skillDmgInc[n]}%
                    스킬 피해량 증가 지속시간: ${s.skillDmgIncDur}초
                    마법 피해: ${s.magDmg[n]}% (PvP: ${s.magDmgPvp[n]}%)
                    마지막 타격 마법 피해: ${s.magDmgLast[n]}% (PvP: ${s.magDmgLastPvp[n]}%)
                    `;
            }
        },
        "condition":{
            "before":"",
            "during":"",
            "after":""
        }
    }, "normal":{
        "ordinary":{"name":"일반",
            "summary":`
                마력탄을 날려 적에게 마법 피해를 입힌다.
                적에게 충돌한 마력탄은 추가로 범위 마법 피해를 입힌다.
                `,
            "config": {
                "stats": {
                "magDmg": 200,
                "magDmgRange": 150,
                }, "getDesc"() {
                    const s = this.stats;
                    return `
                        마법 피해 : ${s.magDmg}%
                        범위 마법 피해 : ${s.magDmgRange}%
                        `;
                }
            },
        }, "enhanced":{}
        }
    }, "aside":{
        "name":"축복의 왕관",
        "tier":{
            "t1":{
                "name":"모두를 위한 무게",
                "summary":`착용자의 최대 HP, 마법 공격력, 치명타, 치명 피해가 증가한다.`,
                "config":{"desc":`
                    최대 HP 증가: 6%
                    마법 공격력 증가: 6%
                    치명타 증가: 6%
                    치명 피해 증가: 6%
                    `
                }
            }, "t2":{
                "name":"모두를 위한 배려",
                "summary":`
                    순수 성격을 1개 더 추가한다.
                    저학년 스킬의 범위가 증가한다.
                    저학년 스킬 왕마력탄을 발사하는 동안 여왕의 의지 상태가 된다.
                    여왕의 의지 상태는 해제할수 없다.
                    여왕의 의지 : 침묵, 도발, 호기심, 놀람에 면역이 되고 행동불가 상태가 되지 않는다.
                    `,
                "config":{"desc":`
                    `
                }
            }, "t3":{
                "name":"모두를 위한 힘",
                "summary":`
                    모든 아군이 적에게 주는 피해량이 증가하고, 모든 아군이 적에게 받는 피해량이 감소한다.
                    `,
                "config":{"desc":`
                    피해량 증가 : 22.5%
                    받는 피해량 감소 : 6%
                    `, "all_stat":{"desc":`전체 마법 공격력 4%`
                    }
                }
            }
        }
    }
},
{"name":"란", "id":"ran", "release":"2025.01.02",
    "skills":{
        "fresh":{"name":"아랑의 여유",
            "summary":`
                요도의 힘으로 칼바람을 일으켜 적들에게 범위 마법 피해를 입히고, 일정 시간 동안 <span>늑대 표식</span>을 부여한다.
                <span>늑대 표식</span>이 아래 조건 중 하나를 만족할 때마다 대상의 마법 피해를 입히고, <span>늑대 표식</span>을 다시 부여한다.
                - 란의 저학년 스킬, 고학년 스킬 적중 시
                - 해제되거나 지속시간이 다할 때, 공격 대상의 남은 HP가 75% 미만일 경우
                <span>늑대 표식</span> : 매초 마법 피해를 입히고 피해량을 감소시킨다.
                `,
            "config": {
                "stats": {
                "magDmg": [460, 568],
                "wolfDur": [10],
                "wolfDmg": [380, 452],
                "wolfMagDot": [128],
                "wolfDmgDec": [20]
                }, "getDesc"(n) {
                    const s = this.stats;
                    return `
                        마법 피해 : ${s.magDmg[n]}%
                        늑대 표식 지속 시간 : ${s.wolfDur}
                        늑대 표식 마법 피해 : ${s.wolfDmg[n]}%
                        늑대 표식 마법 지속 피해 : ${s.wolfMagDot}%
                        늑대 표식 피해량 감소 : ${s.wolfDmgDec}%
                        `;
                }
            },
            "condition":{
                "before":"",
                "during":"",
                "after":""
            }
        }, "senior":{"name":"몰이 사냥", "cooltime":{"pve":40, "pvp":40},
            "summary":`
                약점을 노려 지정된 사거리 내에서 남은 HP 비율이 가장 낮은 적에게 4회 마법 피해를 입힌다. 마지막 타격은 더 큰 피해를 입힌다.
                <span>늑대 표식</span>을 보유한 적을 우선 공격한다.
                스킬 시전 도중 적을 처치했거나 공격 대상이 <span>늑대 표식</span> 상태면 고학년 스킬을 추가로 사용한다. 스킬을 추가로 사용할 경우 공격하지 않은 적을 우선 공격한다.
                <span>늑대 표식</span> : 매초 마법 피해를 입히고 피해량을 감소시킨다.
                `,
            "config": {
                "stats": {
                "magDmg": 579,
                "magDmgPvp": 384,
                "magDmgLast": 288,
                "magDmgLastPvp": 190,
                "plusAct": 190,
                }, "getDesc"() {
                    const s = this.stats;
                    return `
                        마법 피해 : ${s.magDmg}% (PvP: ${s.magDmgPvp}%)
                        마지막 마법 피해 : ${s.magDmgLast}% (PvP: ${s.magDmgLastPvp}%)
                        추가 사용 횟수 : ${s.plusAct}회
                        `;
                }
            },
            "condition":{
                "before":"",
                "during":"",
                "after":""
            }
        }, "normal":{
            "ordinary":{"name":"일반",
                "summary":`
                    요도를 휘둘러 적들에게 범위 마법 피해를 입힌다.
                    `,
                "config": {
                    "stats": {
                    "magDmg": 80,
                    }, "getDesc"() {
                        const s = this.stats;
                        return `
                            마법 피해 : ${s.magDmg}%
                            `;
                    }
                },
            }, "enhanced":{"name":"강화",
                "summary":`
                    네 번째 공격마다 허공을 가르는 참격으로 적들에게 범위 마법 피해를 입힌다. 공격을 받는 대상이 <span>늑대 표식</span> 상태면 확정 치명타 마법 피해로 입힌다.
                    <span>늑대 표식</span> : 매 초 마법 피해를 입히고 피해량을 감소시킨다.
                    `,
                "config": {
                    "stats": {
                    "magDmg": 240,
                    }, "getDesc"() {
                        const s = this.stats;
                        return `
                            마법 피해 : ${s.magDmg}%
                            `;
                    }
                },
            }
        }
    }
},
{"name":"비비", "id":"vivi", "release":"2023.11.30",
    "skills":{
    "fresh":{"name":"소녀에게 오시려구요?",
        "summary":`
            피해를 흡수하는 수은 보호막을 자신에게 생성한다. 보호막이 파괴되거나 지속시간이 다하면, 적들에게 범위 마법 피해를 입히고 모든 방어력을 감소시킨다.
            `,
        "config": {
            "stats": {
            "shield": 27,
            "shieldDur": 6,
            "ShieldBrkDmg": 135,
            "allDefRed": 1500,
            "allDefRedDur": 16,
            }, "getDesc"() {
                const s = this.stats;
                return `
                    보호막 : 최대 HP의 ${s.shield}%
                    보호막 지속시간 : ${s.shieldDur}초
                    보호막 파괴 마법 피해 : ${s.ShieldBrkDmg}%
                    모든 방어력 감소량 : ${s.allDefRed}
                    모든 방어력 감소 지속시간 : ${s.allDefRedDur}
                    `;
                }
        },
        "condition":{
            "before":"",
            "during":"",
            "after":""
        }
    }, "senior":{"name":"퀵실버랜스", "cooltime":{"pve":30, "pvp":20},
        "summary":`
            수은 창을 날려 지정된 사거리 내에서 가장 멀리 있는 적에게 마법 피해를 입힌다. 적중한 적 주변에 수은을 퍼뜨려 적들의 공격력을 감소시키고 <span>도발</span>한다.
            <span>도발</span> : 도발한 대상을 기본 공격으로 공격한다.
            `,
        "config": {
            "stats": {
                "magDmg": 720,
                "magDmgPvp": 720,
                "atkRed": 12.5,
                "atkRedDur": 7,
                "tauntDur": 7,
            }, "getDesc"() {
                const s = this.stats;
                return `
                    마법 피해 : ${s.magDmg}% (PvP : ${s.magDmgPvp}%)
                    공격력 감소 : ${s.atkRed}
                    공격력 감소 지속시간 : ${s.atkRedDur}초
                    도발 지속 시간 : ${s.tauntDur}
                    `;
                }
        },
        "condition":{
            "before":"",
            "during":"",
            "after":""
        }
    }, "normal":{
    "ordinary":{"name":"일반",
        "summary":`
            칼날을 조종해 적에게 2회 마법 피해를 입히고 자신의 HP를 회복한다.
            `,
        "config": {
            "stats": {
                "magDmgTotal": 100,
                "healTotal": 8,
            }, "getDesc"() {
                const s = this.stats;
                return `
                    총 마법 피해 : ${s.magDmgTotal}%
                    총 HP 회복 : 최대 HP의 ${s.healTotal}%
                    `;
                }
        },
    }, "enhanced":{"name":"강화",
        "summary":`
            일정 확률로 자신의 HP를 회복한다. 그리고 칼날을 4회 내리꽂아 적들에게 범위 마법 피해를 입히고, SP를 감소시킨다.
            `,
        "config": {
            "stats": {
                "healTotal": 15,
                "magDmgTotal": 260,
                "spRedTotal":40,
            }, "getDesc"() {
                const s = this.stats;
                return `
                    HP 회복 : 최대 HP의 ${s.healTotal}%
                    총 마법 피해 : 최대 HP의 ${s.magDmgTotal}%
                    총 SP 감소량 : ${s.spRedTotal}
                    `;
                }
            }
        }
    }
}
}

]