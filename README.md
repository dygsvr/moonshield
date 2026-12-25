# Moonshield: Beyond Earth

Tarayıcıda oynanan 3D Ay üssü kurma oyunu. EarthBase Hackathon için **Takım Aegis** yaptı.

> Bu depo takım içi **test sürümüdür**. Oyunun derlenmiş hâlini içerir; asıl kaynak kod takımın proje klasöründedir.

## Oynamak için
Depo sayfasının sağındaki **About** bölümünde ya da **Settings → Pages** altında yazan linki açın. Kurulum gerekmez. Chrome, Edge ya da Firefox önerilir; ilk açılışta yaklaşık 50 MB iner.

Bilgisayarınızda çalıştırmak isterseniz (`index.html` dosyasına çift tıklamak çalışmaz):

```
npx http-server .
```

## Kontroller
| İşlem | Bilgisayar | Telefon |
|---|---|---|
| Seç | Sol tuş | Dokun |
| Kaydır | Sol tuşla sürükle | İki parmak |
| Döndür | Sağ tuşla sürükle | Tek parmak |
| Yakınlaş | Tekerlek | İki parmak |
| Yapıyı çevir / Üsse dön / Vazgeç | R / H / Esc | Ekrandaki düğmeler |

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
