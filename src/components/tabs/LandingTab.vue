<template>
    <BaseTab tab-name="landing">
        <div class="content_wrapper">
            <div class="content_top">
                <div class="logowrapper">
                    <img src="/images/bd_logo_white.svg" alt="Betadrive" />
                    <div v-html="$t('defaultWelcomeIntro')"></div>
                </div>
            </div>
            <section v-if="showBetaWarning" class="beta-warning-content" role="note">
                <h2>{{ $t("betaSoftwareWarningTitle") }}</h2>
                <div v-html="$t('betaSoftwareWarningContent')"></div>
            </section>
            <div class="content_mid grid-row">
                <div class="column third_left text1 grid-col col4">
                    <div class="wrap">
                        <h2 v-html="$t('statisticsDisclaimerHead')"></h2>
                        <div class="statsCollection" v-html="$t('statisticsDisclaimer')"></div>
                    </div>
                </div>
                <div class="column third_center text2 list grid-col col4">
                    <div class="wrap">
                        <h2 v-html="$t('defaultSoftwareHead')"></h2>
                        <div v-html="$t('defaultSoftwareText')"></div>
                    </div>
                </div>
                <div class="column third_right text1 list grid-col col4">
                    <div class="wrap">
                        <h2 v-html="$t('defaultHardwareHead')"></h2>
                        <div v-html="$t('defaultHardwareText')"></div>
                    </div>
                </div>
            </div>
            <div class="content_foot">
                <div class="languageSwitcher">
                    <span>{{ $t("language_choice_message") }}</span
                    ><br />
                    <div class="language-links">
                        <a
                            v-for="lang in availableLanguages"
                            :key="lang"
                            href="#"
                            :lang="lang"
                            :class="{ selected_language: lang === selectedLanguage }"
                            @click.prevent="changeLanguage(lang)"
                        >
                            {{
                                $t(`language_${lang}`, {
                                    systemLanguage: i18n.getMessage(`language_${i18n.getSystemLocale()}`),
                                })
                            }}
                        </a>
                    </div>
                </div>
                <div class="origin-notice">
                    This platform is based on
                    <a href="https://betadrive.io/origin.html" rel="noopener noreferrer" target="_blank">Betaflight</a>.
                </div>
            </div>
        </div>
    </BaseTab>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from "vue";
import BaseTab from "./BaseTab.vue";
import GUI from "../../js/gui";
import { i18n } from "../../js/localization";

export default defineComponent({
    name: "LandingTab",
    components: {
        BaseTab,
    },
    setup() {
        const availableLanguages = ref(["DEFAULT", ...i18n.getLanguagesAvailables()]);
        const selectedLanguage = ref(i18n.selectedLanguage);
        const showBetaWarning = import.meta.env.VITE_SHOW_BETA_WARNING !== "false";

        function changeLanguage(lang: string) {
            if (i18n.selectedLanguage !== lang) {
                i18n.changeLanguage(lang);
                selectedLanguage.value = lang;
            }
        }

        onMounted(() => {
            GUI.content_ready();
        });

        return {
            availableLanguages,
            selectedLanguage,
            showBetaWarning,
            changeLanguage,
            i18n,
        };
    },
});
</script>

<style lang="less">
.tab-landing {
    display: flex;
    min-height: 100%;
    background: var(--surface-100) url(../../images/bd_bg_white.png);
    background-size: 300px;
    overflow: hidden;
}
</style>

<style scoped lang="less">
.content_wrapper {
    display: flex;
    flex-direction: column;
    padding: 0;
    height: unset;
    overflow-y: auto;
}

.content_top {
    height: 140px;
    padding: 20px;
    margin-bottom: 15px;
}

.beta-warning-content {
    max-width: 720px;
    padding: 14px 18px;
    margin: 0 auto 12px;
    border: 1px solid var(--primary-500);
    border-radius: 5px;
    background: color-mix(in srgb, var(--primary-500) 15%, var(--surface-100));
    color: var(--text);
    font-size: 12px;
    line-height: 1.5;

    h2 {
        margin: 0 0 6px;
        font-size: 14px;
    }
}

.text1,
.text2,
.text3 {
    margin-top: 15px;
    margin-bottom: 15px;
    font-weight: normal;
    font-size: 12px;
}

.content_mid {
    background-color: var(--surface-100);
    overflow: hidden;
    padding: 0 15px;
    margin-top: auto;

    h2 {
        margin-bottom: 5px;
        font-size: 13px;
    }

    :deep(.list) {
        ul {
            margin-top: 2px;
            padding-inline-start: 20px;
            list-style: inside;
        }
        li {
            padding: 2px 0;
            list-style-type: disc;
            margin-inline-start: 0;
            display: list-item;
        }
    }

}

.content_foot {
    clear: both;
    padding: 10px 0 5px;
}

.logowrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-inline-start: auto;
    margin-inline-end: auto;
    margin-top: 5px;
    color: var(--text);
    font-size: 14px;
    font-weight: 300;
    text-align: center;

    > div {
        text-align: center;
    }

    img {
        width: 600px;
        margin: 5px;
    }

    span {
        font-size: 22px;
        font-weight: 300;
    }
}

.languageSwitcher {
    margin-inline-start: auto;
    margin-inline-end: auto;
    text-align: center;

    .selected_language {
        font-weight: bold;
    }

    .language-links {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
    }

    a {
        color: var(--text);
        font-weight: normal;
        white-space: nowrap;

        &:not(:last-child) {
            &:after {
                content: ", ";
                font-weight: normal;
            }
        }
    }
}

.origin-notice {
    max-width: 600px;
    padding-top: 12px;
    margin: 16px auto 0;
    border-top: 1px solid var(--surface-300);
    color: var(--text);
    font-size: 12px;
    opacity: 0.7;
    text-align: center;

    a {
        color: inherit;
        text-underline-offset: 3px;
    }
}

@media all and (max-width: 575px) {
    .logowrapper {
        width: auto;
        img {
            width: auto;
        }
    }
}

@media all and (max-width: 575px), all and (max-width: 950px) and (max-height: 500px) and (orientation: landscape) {
    .content_top {
        height: auto;
        padding: 10px 20px;
    }
    .logowrapper img {
        display: none;
    }
}
</style>
