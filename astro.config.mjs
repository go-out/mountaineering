// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages（go-out.github.io/mountaineering/）向けの設定
export default defineConfig({
  site: 'https://go-out.github.io',
  base: '/mountaineering',
  integrations: [
    starlight({
      title: '登山用品 ⛰️ MOUNT (Gear/Wear) EQUIPMENT',
      // 日本語のみ（URLに /ja/ を付けない）
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      // 検索エンジンに登録させない
      head: [
        { tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } },
      ],
      sidebar: [
        {
          label: 'MOUNTAINEERING',
          items: [
            { label: '山行（登山）のすすめ', link: '/' },
          ],
        },
        {
          label: 'GEAR (EQUIPMENT/ACCESSORY & MISC.)',
          items: [
            { label: '基本装備', slug: 'readme' },
            { label: 'レインウェア・雨具', slug: 'rain' },
            { label: '日焼け・日差し・乾燥対策', slug: 'uv-care' },
            { label: '救急セット', slug: 'emergency' },
            { label: '地図・コンパス・ナビゲーション', slug: 'map' },
            { label: '調理器具・食料計画', slug: 'foods' },
            { label: 'テント・ハンモック・寝袋など', slug: 'sleeping' },
          ],
        },
        {
          label: 'WEAR',
          items: [
            { label: '靴・靴下（フットウェア）', slug: 'wear/foot' },
            { label: '肌着（ベースレイヤー）', slug: 'wear/base' },
            { label: '中間着（ミドルレイヤー）', slug: 'wear/middle' },
            { label: '動的保温着（最新フリース素材）', slug: 'wear/insulation' },
            { label: '上着（シェルレイヤー・アウター）', slug: 'wear/outer' },
          ],
        },
        {
          label: 'PACKING (BAGS/SACS etc.)',
          items: [
            { label: '日帰り（小屋泊）向け（20L前後）', slug: 'packing/20' },
            { label: '自己完結型の山行向け（30L前後）', slug: 'packing/30' },
            { label: '複数泊のハードなマウンテニアリング向け（40L以上）', slug: 'packing/40' },
            { label: 'バッグ・サック・ポーチ', slug: 'packing/readme' },
          ],
        },
      ],
    }),
  ],
});
