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
Telefon ve bilgisayar düzeni kendiliğinden seçilir.

### Bilgisayar
| Tuş | İşlem |
|---|---|
| Sol tık | Seç, yerleştir |
| Sağ tık | Yerleştirirken yapıyı döndür |
| Sağ tuş | Basılı tut: gez |
| Orta tuş | Basılı tut: döndür |
| Tekerlek | Yakınlaş, uzaklaş |
| WASD, oklar | Gez |
| Q / E | Kamerayı döndür |
| Z / X | Yakınlaş, uzaklaş |
| R | Yerleştirirken yapıyı döndür |
| 1–5 | Yapı türleri |
| G | Görevler |
| C | Astronotlar, sırayla |
| V | Durum |
| T | Saat |
| N | Günü başlat, adım atla |
| O | Otomatik adım |
| H | Yardım |
| Esc | Vazgeç, kapat; hiçbiri yoksa menü |

### Telefon
| Hareket | İşlem |
|---|---|
| Tek parmak | Sürükle: haritada gez |
| İki parmak | Aç, kapat: yakınlaş, uzaklaş |
| İki parmak | Çevir ya da yana kaydır: döndür |
| Dokun | Yapıyı ya da astronotu seç |
| Yapıyı sürükle | Yerleştirirken yerini değiştir, harita kaymaz |
| ↻ Döndür | Yapının yönünü çevir |
| İnşa et | Yapıyı oraya kur |

Telefon sürümü gerçek telefonda henüz denenmedi: gördüğünüz sorunları yazın.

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
