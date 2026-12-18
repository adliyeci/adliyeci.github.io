// Supabase > Project Settings > API bölümündeki iki değer buraya yazılır.
// İkisi de herkese açık değerlerdir. "secret" ya da "service_role" anahtarını ASLA buraya yazma.
const AYAR={
  url:'https://hgxdslxfyfaehdbzywsg.supabase.co',
  anahtar:'sb_publishable_yiZ0jf_WA1fixVyLphH-Gw_06yxZy9B',  // "publishable" ya da "anon" anahtarı
  // Supabase'de açtığın giriş yollarını true yap. false olan düğme görünmez.
  girisler:{google:true,facebook:false,telefon:false}
};
