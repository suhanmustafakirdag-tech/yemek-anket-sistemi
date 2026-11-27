// 1) Supabase projenizin URL ve anon key değerlerini buraya ekleyin.
const SUPABASE_URL = "https://jaxuowbwddnpqcjdiuua.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_lV_u6Bfv50DZrxJBQ7f3LQ_BqT9vVxs";
const supabaseReady = SUPABASE_URL.startsWith("https://") && SUPABASE_ANON_KEY !== "SUPABASE_ANON_KEY";
const db = supabaseReady ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const criteria = ["Teslimat Hızı","Uygulama Kullanım Kolaylığı","Fiyat ve Kampanyalar","Restoran Çeşitliliği","Müşteri Desteği"];
const pairs = [[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];
const apps = ["Yemeksepeti","Getir","Trendyol Go (Uber Eats)","Migros Yemek","Fuudy"];
const scale = ["9","7","5","3","1","3","5","7","9"];

document.getElementById("ahpRows").innerHTML = pairs.map(([a,b],i)=>`
<tr><td class="criteria">${criteria[a]}</td>
${scale.map((v,j)=>`<td class="choice"><input type="radio" name="ahp_${i}" value="${j<4?v:j===4?"1":"1/"+v}" aria-label="${criteria[a]} karşısında ${criteria[b]}: ${j<4? v+" (sol kriter)":j===4?"Eşit":v+" (sağ kriter)"}" required></td>`).join("")}
<td class="criteria">${criteria[b]}</td></tr>`).join("");

const scoreOptions = `<option value="">—</option>${[1,2,3,4,5].map(n=>`<option value="${n}">${n}</option>`).join("")}`;
document.getElementById("topsisRows").innerHTML = apps.map((app,i)=>`
<tr><td>${app}</td>${criteria.map((c,j)=>`<td><select name="score_${i}_${j}" aria-label="${app} - ${c}" required>${scoreOptions}</select></td>`).join("")}</tr>`).join("");

const form = document.getElementById("survey");
const statusEl = document.getElementById("status");
form.addEventListener("submit", async (event)=>{
  event.preventDefault();
  statusEl.textContent = "";
  const btn = document.getElementById("submitBtn");
  const favorite = form.querySelector('input[name="favorite_app"]:checked')?.value;
  const other = document.getElementById("otherApp").value.trim();
  if(favorite === "Diğer" && !other){statusEl.textContent="Lütfen kullandığınız diğer uygulamanın adını yazınız.";return;}
  if(!supabaseReady){statusEl.textContent="Veri tabanı henüz bağlanmadı. README dosyasındaki Supabase kurulumunu tamamlayın.";return;}
  const data = {
    frequency: form.frequency.value,
    favorite_app: favorite === "Diğer" ? `Diğer: ${other}` : favorite,
    age: Number(document.getElementById("age").value),
    gender: document.getElementById("gender").value.trim(),
    ahp: pairs.map((_,i)=>form.querySelector(`input[name="ahp_${i}"]:checked`).value),
    topsis: apps.map((_,i)=>criteria.map((__,j)=>Number(form.querySelector(`[name="score_${i}_${j}"]`).value)))
  };
  btn.disabled = true; btn.textContent = "Gönderiliyor…";
  const {error} = await db.from("survey_responses").insert({response: data});
  btn.disabled = false; btn.textContent = "Anketi Gönder";
  if(error){statusEl.textContent="Gönderim sırasında hata oluştu. Lütfen tekrar deneyiniz.";console.error(error);return;}
  form.reset();
  statusEl.textContent="Yanıtınız başarıyla kaydedildi. Katılımınız için teşekkür ederiz.";
  window.scrollTo({top:document.body.scrollHeight,behavior:"smooth"});
});
