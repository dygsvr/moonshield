# Moonshield: Beyond Earth

Tarayıcıda oynanan 3D Ay üssü kurma oyunu. EarthBase Hackathon için **Takım Aegis** yaptı.

> Bu depo takım içi **test sürümüdür**. Oyunun derlenmiş hâlini içerir; asıl kaynak kod takımın proje klasöründedir.

## Oynamak için
Depo sayfasının sağındaki **About** bölümünde ya da **Settings → Pages** altında yazan linki açın. Kurulum gerekmez. Chrome, Edge ya da Firefox önerilir; ilk açılışta yaklaşık 38 MB iner.

Bilgisayarınızda çalıştırmak isterseniz (`index.html` dosyasına çift tıklamak çalışmaz):

```
npx http-server .
```

## Kontroller
| Tuş | İşlem |
|---|---|
| Sol tık | Seç, yerleştir |
| Sağ tuş | Basılı tut: gez |
| Orta tuş | Basılı tut: döndür |
| Tekerlek | Yakınlaş, uzaklaş |
| WASD, oklar | Gez |
| Q / E | Döndür |
| Z / X | Yakınlaş, uzaklaş |
| 1–5 | Yapı türleri |
| G | Görevler |
| C | Astronotlar, sırayla |
| V | Durum |
| T | Saat |
| N | Günü başlat, adım atla |
| M | Menü |
| R | Yerleştirirken yapıyı döndür |
| Esc | Kapat, vazgeç |

Telefonda dokunarak oynanır; gerçek telefonda henüz denenmedi.

## Test edenler için
Önce kimseden açıklama almadan 5 dakika oynayın. Sonra şunlara bakın:

- [ ] Menü ve hikâye anlaşılıyor mu?
- [ ] Rehber bitince ne yapacağınızı biliyor musunuz?
- [ ] Oksijen, su, gıda ve gücün durumunu hemen okuyabiliyor musunuz?
- [ ] 4. gün ikmal, 6. gün güneş patlaması uyarısı doğru çıkıyor mu?
- [ ] Sayfayı kapatıp açınca "Devam et" kaldığınız günden başlıyor mu?
- [ ] Telefonda dikey ve yatay oynanıyor mu?

Hataları **Issues** sekmesinden yazın: cihaz, tarayıcı, kaçıncı gün, ne yaptınız, ne oldu. Ekran görüntüsü ekleyin.

## Bilinenler
- Ses yok.
- Kayıt yalnızca aynı tarayıcıda durur.

## Kaynaklar
Bölge verileri: [Wueller ve ark. 2025](https://doi.org/10.1029/2025JE009127). 3D modeller Tripo ile üretildi. 3D motor: [three.js](https://threejs.org) (MIT). Hikâye kurgudur; yüzdeler oyun puanıdır.
