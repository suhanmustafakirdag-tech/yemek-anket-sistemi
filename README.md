# Yemek Sipariş Uygulamalarının Performans Değerlendirmesi

Bu proje, verilen PDF anketinin soru metinlerini, AHP'deki 10 ikili karşılaştırmayı ve TOPSIS'teki 5x5 değerlendirme tablosunu web ortamına taşır. Katılımcı girişi anonimdir. Yanıtlar Supabase'te saklanır; yönetici panelinden Excel'e aktarılır.

## 1. Supabase veri tabanını hazırlama
1. https://supabase.com üzerinden ücretsiz proje oluşturun.
2. Projede **SQL Editor** bölümünü açın.
3. `supabase.sql` dosyasının içeriğini çalıştırın.
4. **Project Settings > API** bölümünden Project URL ve `anon` public key değerlerini alın.
5. Supabase **Authentication > Providers / Settings** bölümünde e-posta ile girişi açık bırakın, public sign-ups (yeni kullanıcı kaydı) kapatın.
6. Authentication > Users bölümünden kendiniz için yönetici kullanıcı oluşturun.

## 2. Anahtarları projeye ekleme
- `app.js` içindeki `SUPABASE_URL` ve `SUPABASE_ANON_KEY` alanlarını doldurun.
- `admin.html` içindeki `URL` ve `KEY` alanlarını aynı değerlerle doldurun.
- `service_role` anahtarını kesinlikle kullanmayın. Yalnızca `anon` public key kullanılmalı.

## 3. GitHub Pages ile yayınlama
1. GitHub'da yeni, tercihen public bir repository oluşturun.
2. Bu klasördeki dosyaları repository'nin ana dizinine yükleyin.
3. Repository > Settings > Pages bölümüne girin.
4. **Deploy from a branch** seçin, `main` ve `/ (root)` seçip Save'e basın.
5. Birkaç dakika sonra katılımcı bağlantınız `https://KULLANICI.github.io/REPO-ADI/` biçiminde olur.
6. Yönetici paneli: aynı adresin sonuna `admin.html` ekleyin.

## 4. Veri ve güvenlik
- Katılımcılar hesap açmadan yanıt gönderebilir.
- Anonim kullanıcılar yalnızca kayıt ekleyebilir; yanıtları listeleyemez.
- Yönetici hesabı ile giriş yapan kullanıcı yanıtları okuyup Excel indirebilir.
- Supabase RLS politikalarını açık tutun; `service_role` anahtarını tarayıcıya koymayın.
- Yaş ve cinsiyet PDF'de açık uçlu bırakıldığı için yaş sayısal, cinsiyet metin alanıdır.
- AHP sütunları PDF'deki soldan sağa 9,7,5,3,1,3,5,7,9 sırasını korur. Excel'de sağ kriter lehine seçimler `1/3`, `1/5`, `1/7`, `1/9` olarak dışa aktarılır.

## 5. Önemli not
Bu ilk sürümün veri kaydı ve Excel dışa aktarma akışı hazırdır. Yayına almadan önce Supabase bağlantı bilgilerini girip test yanıtı gönderin. Gerçek katılımcılara dağıtmadan önce masaüstü ve telefon görünümünü kontrol edin.
