# Gather
### Etkinlik Keşfetme ve Paylaşım Platformu

## 1. Proje Hakkında

Gather, kullanıcıların çeşitli etkinlikleri keşfedebildiği, kendi etkinliklerini oluşturabildiği ve ilgilendikleri etkinliklere katılabildiği bir etkinlik paylaşım platformudur.

Projenin temel amacı; sosyal, kültürel ve eğitsel etkinliklere erişimi kolaylaştırmak, etkinlik düzenlemek isteyen kişiler ile bu etkinliklere katılmak isteyen kullanıcıları ortak bir platformda buluşturmaktır.

Gather, özellikle üniversite öğrencileri ve genç yetişkinlerin sosyal aktivitelere katılmasını, yeni insanlarla tanışmasını ve ilgi alanlarına uygun etkinlikleri keşfetmesini hedeflemektedir.

## 2. Projenin Amaçları

- Kullanıcıların farklı kategorilerdeki etkinlikleri kolayca keşfetmesini sağlamak.
- Her kullanıcının kendi etkinliğini oluşturabilmesine olanak tanımak.
- Etkinliklere katılım sürecini kolaylaştırmak.
- Kullanıcıların oluşturdukları ve katıldıkları etkinlikleri yönetebilmelerini sağlamak.
- Sosyal etkileşimi ve topluluk oluşturmayı destekleyen bir platform geliştirmek.

## 3. Temel Özellikler

### Kullanıcı İşlemleri
- Yeni kullanıcı hesabı oluşturma.
- Mevcut hesapla giriş yapma.
- Profil bilgilerini görüntüleme ve düzenleme.
- Oturumu kapatma.

### Etkinlik Keşfetme
- Mevcut etkinlikleri listeleme.
- Etkinliklerin detaylarını görüntüleme.
- Etkinlikleri arama ve kategorilerine göre filtreleme.

### Etkinlik Yönetimi
- Yeni etkinlik oluşturma.
- Etkinlik bilgilerini düzenleme.
- Oluşturulan etkinlikleri silme.
- Etkinliklere katılma ve katılım durumunu yönetme.

### Profil Yönetimi
- Kullanıcı bilgilerini görüntüleme.
- Kullanıcının oluşturduğu etkinlikleri listeleme.
- Kullanıcının katıldığı etkinlikleri listeleme.
- Oluşturulan etkinlikleri düzenleme ve silme.

## 4. Sayfalar ve İşlevleri

| Sayfa | Açıklama |
|---|---|
| Ana Sayfa | Etkinliklerin listelendiği ve keşfedildiği ana ekran. |
| Giriş Yap / Kayıt Ol | Kullanıcıların hesap oluşturduğu ve giriş yaptığı ekran. |
| Etkinlik Oluştur | Yeni etkinlik bilgilerinin girildiği ekran. |
| Etkinlik Detay | Etkinliğin açıklama, tarih, saat ve konum bilgilerinin görüntülendiği ekran. |
| Katıldıklarım | Kullanıcının katılım sağladığı etkinlikleri liste halinde görüntüleyebildiği ve etkinlik detaylarına yeniden erişebildiği sayfadır.
| Profil | Kullanıcı bilgilerinin, oluşturduğu ve katıldığı etkinliklerin yönetildiği ekran. |

Sayfalar arasında ortak bir navigasyon menüsü bulunacaktır.

## 5. Kullanılan Teknolojiler

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Java
- Spring Boot

### Veritabanı ve Veri Erişimi
- H2 Database
- Spring Data JPA

### API ve İletişim
- REST API
- JavaScript Fetch API
- JSON

### Sürüm Kontrolü
- Git
- GitHub

Projede harici API kullanılmayacaktır.

## 6. Sistem Mimarisi

Gather, frontend ve backend katmanlarından oluşan bir web uygulaması olarak geliştirilmektedir.

**Frontend:** HTML, CSS ve JavaScript kullanılarak kullanıcı arayüzü oluşturulur. Kullanıcı etkileşimleri JavaScript ile yönetilir.

**Backend:** Java ve Spring Boot kullanılarak uygulamanın sunucu tarafı işlemleri gerçekleştirilir.

**Veritabanı:** H2 Database üzerinde kullanıcı, etkinlik ve etkinlik katılım bilgileri saklanır. Spring Data JPA aracılığıyla veritabanı işlemleri yönetilir.

**İletişim:** Frontend ve backend arasındaki veri alışverişi REST API üzerinden gerçekleştirilir. JavaScript Fetch API kullanılarak istekler gönderilir ve JSON formatında yanıtlar alınır.

## 7. Veritabanı Yapısı

Uygulamada temel olarak aşağıdaki veri yapılarının bulunması planlanmaktadır:

### User (Kullanıcı)
- Kullanıcı kimliği
- Ad ve soyad
- E-posta
- Şifre
- Profil bilgileri

### Event (Etkinlik)
- Etkinlik kimliği
- Etkinlik adı
- Açıklama
- Tarih ve saat
- Konum
- Kategori
- Etkinliği oluşturan kullanıcı

### EventParticipation (Etkinlik Katılımı)
- Katılım kimliği
- Kullanıcı bilgisi
- Etkinlik bilgisi
- Katılım durumu

Bu yapılar arasındaki ilişkiler Spring Data JPA kullanılarak yönetilecektir.

## 8. Proje Yapısı

Proje, frontend ve backend bileşenleri birbirinden ayrılacak şekilde düzenlenecektir.

- **Frontend:** HTML sayfaları, CSS dosyaları ve JavaScript dosyaları.
- **Backend:** Spring Boot uygulaması, REST API controller sınıfları, servisler ve veri erişim katmanı.
- **Database:** H2 veritabanı ve JPA entity sınıfları.

Gerçek klasör ve dosya yapısı geliştirme sürecinde bu bölüme eklenecektir.

## 9. Kurulum ve Çalıştırma

### Gereksinimler
- Java JDK
- Spring Boot ile uyumlu bir geliştirme ortamı
- Git

### Projeyi Bilgisayara İndirme

```bash
git clone https://github.com/ozgeakrss/gather.git
```

### Uygulamayı Çalıştırma

1. Projeyi geliştirme ortamında açın.
2. Backend projesinin bağımlılıklarını yükleyin.
3. Spring Boot uygulamasını başlatın.
4. Frontend arayüzünü proje yapılandırmasına uygun şekilde açın.
5. Uygulamanın veritabanı bağlantısını kontrol edin.

Çalıştırma adımları, proje geliştirme sürecinde oluşturulan gerçek dosya yapısına ve yapılandırma ayarlarına göre güncellenecektir.

## 10. Geliştirici

**Özge Akarsu**

Ankara Üniversitesi – Bilgisayar Mühendisliği

GitHub: [@ozgeakrss](https://github.com/ozgeakrss)
Drive:(https://drive.google.com/drive/folders/1zJCVzWFeR9-NFZpwr7wAEQ1kx63CA01C?usp=drive_link)
---

*Gather, Ağ Tabanlı Programlamaya Giriş dersi kapsamında geliştirilen bireysel dönem projesidir.*
