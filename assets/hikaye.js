// Yeni oyunda gösterilen hikâye sunusu. Metni ve resmi buradan değiştirin; sıra ve sayı serbest.
// resim: public/medya/ içindeki dosya adı. veri: isteğe bağlı [etiket, değer] satırları.
export const HIKAYE = [
  {
    resim: 'hikaye-1.jpg',
    baslik: 'Dünya’nın ötesinde',
    metin: 'Türkiye’nin ilk Ay üssü ekibi yola çıktı. Dört astronot, evden yaklaşık 384.000 kilometre uzakta yeni bir yuva kuracak.',
  },
  {
    resim: 'hikaye-2.jpg',
    baslik: 'Burada kalkan yok',
    metin: 'Dünya’da bizi atmosfer ve manyetik alan korur. Ay’da radyasyona, mikrometeorlara ve dondurucu soğuğa karşı böyle bir koruma yok. Kalkanı sen kuracaksın.',
  },
  {
    resim: 'hikaye-3.jpg',
    baslik: 'Mons Mouton platosu',
    metin: 'İniş yeri Ay’ın güney kutbuna yakın. Bir yanda güneşli düzlük, öbür yanda buz saklıyor olabilecek karanlık çukurlar var.',
    veri: [['Ortalama eğim', '7,4°'], ['Güneş görünürlüğü', '%45'], ['Su eşdeğeri', '%0,1–0,3']],
    kaynak: ['Wueller ve ark. 2025', 'https://doi.org/10.1029/2025JE009127'],
  },
  {
    resim: 'hikaye-4.jpg',
    baslik: 'Görevin',
    metin: '14 günde 24 yapıyı kur. Oksijeni, suyu, gıdayı ve gücü dengede tut. Güneş patlamasına ve uzun geceye hazırlan. Ekibin sana güveniyor.',
  },
];

export const HAKKINDA = `
  <p>EarthBase Hackathon, Milli Ay Üssü App Tasarımı Yarışması için Takım Aegis yaptı.</p>
  <p>Hikâye kurgudur. Bölge verileri <a href="https://doi.org/10.1029/2025JE009127" target="_blank" rel="noopener">Wueller ve ark. 2025</a>
    yayınından alındı. Yüzdeler oyun puanıdır.</p>
  <p>3D modeller Tripo ile üretildi. Menüdeki görüntüler oyunun kendi modelleriyle çekildi; Dünya’nın boyu temsilidir.</p>`;
