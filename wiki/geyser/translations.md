---
title: Supported Languages & Translations
description: >-
  EduGeyser supports a wide variety of languages to offer the best experience for
  players all over the globe. Its translations come from the Geyser project.
crowdin_page_id: 16a33a31-9e93-4b38-9bed-aa41c7f98105
---

EduGeyser supports a wide variety of languages to offer the best experience for players all over the globe.
When players join your server, EduGeyser will automatically detect their locale and provide the appropriate language.

## What languages are supported? {/* #what-languages-are-supported */}
We aim to support any of the Bedrock languages - below is a list of them and all the language codes. 

| Name                         | Code  |
|------------------------------|-------|
| Bulgarian                    | bg_bg |
| Czech                        | cs_cz |
| Danish                       | da_dk |
| German                       | de_de |
| Greek                        | el_gr |
| British English              | en_gb |
| American English             | en_us |
| Spanish                      | es_es |
| Mexican Spanish              | es_mx |
| Finnish                      | fi_fi |
| Canadian French              | fr_ca |
| French                       | fr_fr |
| Hungarian                    | hu_hu |
| Indonesian                   | id_id |
| Italian                      | it_it |
| Japanese                     | ja_jp |
| Korean                       | ko_kr |
| Dutch                        | nl_nl |
| Norwegian Bokmål             | nb_no |
| Polish                       | pl_pl |
| Brazilian Portuguese         | pt_br |
| Portuguese                   | pt_pt |
| Russian                      | ru_ru |
| Slovak                       | sk_sk |
| Swedish                      | sv_se |
| Turkish                      | tr_tr |
| Ukrainian                    | uk_ua |
| Chinese Simplified (China)   | zh_cn |
| Chinese Traditional (Taiwan) | zh_tw |

### Additional languages {/* #additional-languages */}
These languages are also supported, and are available in the Bedrock client using [the Translations for Minecraft resource pack](https://www.curseforge.com/minecraft-bedrock/addons/translations-for-minecraft).

| Name                | Code  |
|---------------------|-------|
| Afrikaans           | af_za |
| Belarusian          | be_by |
| Hebrew              | he_il |
| Hindi               | hi_in |

## Where do the translations come from? {/* #how-can-i-help-translate-geyser */}
EduGeyser uses the translations of the Geyser project, unchanged. They are in Geyser's [languages repository](https://github.com/GeyserMC/languages),
and the Geyser project manages them on its [Crowdin](https://translate.geysermc.org/). A translation that is added or corrected there reaches EduGeyser when EduGeyser updates its copy of that repository.

Some messages exist only in EduGeyser, such as the output of `geyser nethernet`. These are in English only.

## Adding custom EduGeyser translation overrides {/* #adding-custom-geyser-translation-overrides */}
These strings are only for places where EduGeyser uses them. To edit Minecraft Java translations, see the section below.

To start, create a `languages` folder in the same directory as the EduGeyser config file.
Inside of it, you'll need to add a file with your desired locale ending in `.properties`. You can see
[here](https://github.com/GeyserMC/languages/tree/master/texts) for the locale files that EduGeyser uses - 
you can download these as a starting point, or you can just add the strings you want to overwrite. 

You must restart EduGeyser for the changes to apply.

## Modifying/Adding Minecraft Java translations {/* #modifyingadding-minecraft-java-translations */}
EduGeyser also downloads the Minecraft Java translations from Mojang's servers and sends them to Bedrock clients when needed.
To modify these, open the `overrides` subfolder in the `locales` folder. Then, place your modified `.json` files in the `overrides` folder.
You can also add custom Java translation strings to that json file.

Note: You do not need to provide the entire file, only the Java strings you want to change/add. EduGeyser will only update the strings you provide.
You must restart EduGeyser for the changes to apply.
