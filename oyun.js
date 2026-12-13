(() => {
    const tuslar = { sol: false, sag: false, zipla: false };

    const SesMotoru = {
        ctx: null,
        sesAcik: true,
        cal(frekans, sure, tip = "square", kazanc = 0.04, gecikme = 0) {
            if (!this.sesAcik) return;
            try {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    if (AudioCtx) this.ctx = new AudioCtx();
                }
                if (!this.ctx) return;
                if (this.ctx.state === "suspended") this.ctx.resume();

                const baslangic = this.ctx.currentTime + gecikme;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = tip;
                osc.frequency.setValueAtTime(frekans, baslangic);
                gain.gain.setValueAtTime(kazanc, baslangic);
                gain.gain.exponentialRampToValueAtTime(0.0008, baslangic + sure);

                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(baslangic);
                osc.stop(baslangic + sure);
            } catch (_) {}
        },
        zipla(cift = false) {
            if (cift) {
                this.cal(587, 0.07, "square", 0.032, 0);
                this.cal(784, 0.09, "square", 0.035, 0.045);
            } else {
                this.cal(392, 0.07, "square", 0.032, 0);
                this.cal(523, 0.08, "square", 0.032, 0.04);
            }
        },
        esya() {
            this.cal(659, 0.06, "square", 0.035, 0);
            this.cal(988, 0.11, "square", 0.035, 0.055);
        },
        guc() {
            this.cal(523, 0.07, "triangle", 0.045, 0);
            this.cal(659, 0.07, "triangle", 0.045, 0.06);
            this.cal(784, 0.07, "triangle", 0.045, 0.12);
            this.cal(1046, 0.14, "triangle", 0.045, 0.18);
        },
        ezme() {
            this.cal(440, 0.06, "square", 0.035, 0);
            this.cal(220, 0.1, "sawtooth", 0.035, 0.04);
        },
        hasar() {
            this.cal(240, 0.09, "sawtooth", 0.04, 0);
            this.cal(150, 0.14, "sawtooth", 0.04, 0.07);
        },
        bolumGecisi() {
            this.cal(523, 0.08, "triangle", 0.04, 0);
            this.cal(659, 0.08, "triangle", 0.04, 0.08);
            this.cal(784, 0.08, "triangle", 0.04, 0.16);
            this.cal(1046, 0.18, "triangle", 0.045, 0.24);
        }
    };

    const oyun = {
        bolum: 1,
        puan: 0,
        can: 3,
        hasarBekleme: 0,
        atesSayaci: 0,
        atesAraligi: 235,
        atesHizi: -1.9,
        sonBoslukIndex: 0,
        oyunBitti: false,
        bitisSayaci: 0,
        parkur: [],
        bosluklar: [],
        dikenler: [],
        dusmanlar: [],
        atesToplari: [],
        gucKupleri: [],
        alinanKupler: new Set(),
        esyalar: [],
        alinan: new Set(),
        kapi: { x: 354, y: 120, w: 16, h: 24 },
        parilti: [],
        oyuncu: { x: 18, y: 124, en: 8, boy: 15, vx: 0, vy: 0, yerde: false, sol: false, ciftZipladi: false }
    };

    function bolumTohumUret(no) {
        let s = (no * 2654435761) >>> 0;
        return () => {
            s = (s * 1664525 + 1013904223) >>> 0;
            return s / 4294967296;
        };
    }

    function pariltiEkle(x, y, renk, adet = 5) {
        const t = typeof window.TEMA === "object" && window.TEMA !== null ? window.TEMA : {};
        for (let i = 0; i < adet; i++) {
            const aci = (Math.PI * 2 * i) / adet + Math.random() * 0.6;
            const hiz = 0.28 + Math.random() * 0.7;
            oyun.parilti.push({
                x,
                y,
                vx: Math.cos(aci) * hiz,
                vy: Math.sin(aci) * hiz - 0.2,
                boyut: Math.random() > 0.5 ? 2 : 1,
                renk: renk || t.vurgu || "#facc15",
                omur: 18 + Math.floor(Math.random() * 10)
            });
        }
    }

    function alevIziEkle(x, y) {
        oyun.parilti.push({
            x: x + (Math.random() - 0.5) * 3,
            y: y + 2,
            vx: (Math.random() - 0.5) * 0.2,
            vy: 0.3 + Math.random() * 0.3,
            boyut: Math.random() > 0.4 ? 2 : 1,
            renk: Math.random() > 0.45 ? "#f97316" : "#fde047",
            omur: 12 + Math.floor(Math.random() * 6)
        });
    }

    function karakterSeciciGuncelle() {
        const bar = document.getElementById("karakter-sec-bar");
        if (!bar || !Array.isArray(window.KARAKTERLER)) return;
        const aktifIdx = typeof window.aktifKarakterIndex === "number" ? window.aktifKarakterIndex : 0;
        bar.querySelectorAll("button[data-kar-idx]").forEach((btn) => {
            const idx = Number(btn.getAttribute("data-kar-idx"));
            const secili = idx === aktifIdx;
            btn.style.background = secili ? "#facc15" : "#0f172a";
            btn.style.color = secili ? "#090d16" : "#f8fafc";
            btn.style.borderColor = secili ? "#fde047" : "#334155";
            btn.style.fontWeight = secili ? "700" : "500";
        });
    }

    function temaSeciciGuncelle() {
        const bar = document.getElementById("tema-sec-bar");
        if (!bar || !Array.isArray(window.TEMALAR)) return;
        const aktifIdx = typeof window.aktifTemaIndex === "number" ? window.aktifTemaIndex : 0;
        const kilitli = Boolean(window.temaKilitli);

        bar.querySelectorAll("button[data-tema-idx]").forEach((btn) => {
            const idx = Number(btn.getAttribute("data-tema-idx"));
            const secili = idx === aktifIdx;
            btn.style.background = secili ? "#38bdf8" : "#0f172a";
            btn.style.color = secili ? "#090d16" : "#f8fafc";
            btn.style.borderColor = secili ? "#bae6fd" : "#334155";
            btn.style.fontWeight = secili ? "700" : "500";
        });

        const otoBtn = bar.querySelector("button[data-tema-oto='1']");
        if (otoBtn) {
            otoBtn.style.background = !kilitli ? "#22c55e" : "#0f172a";
            otoBtn.style.color = !kilitli ? "#090d16" : "#f8fafc";
            otoBtn.style.borderColor = !kilitli ? "#86efac" : "#334155";
            otoBtn.style.fontWeight = !kilitli ? "700" : "500";
        }
    }

    function secimPanelleriniOlustur() {
        if (!document.getElementById("karakter-sec-bar")) {
            const liste = Array.isArray(window.KARAKTERLER) ? window.KARAKTERLER : [];
            if (liste.length) {
                const bar = document.createElement("div");
                bar.id = "karakter-sec-bar";
                bar.style.cssText = [
                    "position:fixed",
                    "top:10px",
                    "left:50%",
                    "transform:translateX(-50%)",
                    "z-index:9999",
                    "display:flex",
                    "flex-wrap:wrap",
                    "align-items:center",
                    "gap:5px",
                    "padding:5px 9px",
                    "background:rgba(9,13,22,0.88)",
                    "border:1px solid rgba(250,204,21,0.45)",
                    "border-radius:8px",
                    "font-family:monospace,sans-serif",
                    "font-size:11px",
                    "color:#f8fafc"
                ].join(";");

                const etiket = document.createElement("span");
                etiket.textContent = "KARAKTER:";
                etiket.style.color = "#facc15";
                etiket.style.fontWeight = "700";
                bar.appendChild(etiket);

                liste.forEach((kar, i) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.setAttribute("data-kar-idx", String(i));
                    btn.textContent = kar.ad;
                    btn.style.cssText = [
                        "cursor:pointer",
                        "padding:3px 7px",
                        "border-radius:5px",
                        "border:1px solid #334155",
                        "background:#0f172a",
                        "color:#f8fafc",
                        "font-size:11px"
                    ].join(";");
                    btn.onclick = () => {
                        if (typeof window.karakterSec === "function") window.karakterSec(i);
                    };
                    bar.appendChild(btn);
                });

                document.body.appendChild(bar);
            }
        }

        if (!document.getElementById("tema-sec-bar")) {
            const temalar = Array.isArray(window.TEMALAR) ? window.TEMALAR : [];
            if (temalar.length) {
                const tBar = document.createElement("div");
                tBar.id = "tema-sec-bar";
                tBar.style.cssText = [
                    "position:fixed",
                    "top:44px",
                    "left:50%",
                    "transform:translateX(-50%)",
                    "z-index:9999",
                    "display:flex",
                    "flex-wrap:wrap",
                    "align-items:center",
                    "gap:5px",
                    "padding:5px 9px",
                    "background:rgba(9,13,22,0.88)",
                    "border:1px solid rgba(56,189,248,0.45)",
                    "border-radius:8px",
                    "font-family:monospace,sans-serif",
                    "font-size:11px",
                    "color:#f8fafc"
                ].join(";");

                const tEtiket = document.createElement("span");
                tEtiket.textContent = "TEMA SEÇ:";
                tEtiket.style.color = "#38bdf8";
                tEtiket.style.fontWeight = "700";
                tBar.appendChild(tEtiket);

                temalar.forEach((temaItem, i) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.setAttribute("data-tema-idx", String(i));
                    btn.textContent = temaItem.ad;
                    btn.style.cssText = [
                        "cursor:pointer",
                        "padding:3px 7px",
                        "border-radius:5px",
                        "border:1px solid #334155",
                        "background:#0f172a",
                        "color:#f8fafc",
                        "font-size:11px"
                    ].join(";");
                    btn.onclick = () => {
                        if (typeof window.temaSec === "function") window.temaSec(i, true);
                    };
                    tBar.appendChild(btn);
                });

                const otoBtn = document.createElement("button");
                otoBtn.type = "button";
                otoBtn.setAttribute("data-tema-oto", "1");
                otoBtn.textContent = "Oto (Bölüm)";
                otoBtn.style.cssText = [
                    "cursor:pointer",
                    "padding:3px 7px",
                    "border-radius:5px",
                    "border:1px solid #334155",
                    "background:#0f172a",
                    "color:#f8fafc",
                    "font-size:11px"
                ].join(";");
                otoBtn.onclick = () => {
                    if (typeof window.temaOtomatikModAc === "function") window.temaOtomatikModAc();
                };
                tBar.appendChild(otoBtn);

                document.body.appendChild(tBar);
            }
        }

        karakterSeciciGuncelle();
        temaSeciciGuncelle();
    }

    function temaUygula() {
        const t = typeof window.TEMA === "object" && window.TEMA !== null ? window.TEMA : {};
        const dunyaEl = document.getElementById("dunya-adi");
        const oyunEl = document.getElementById("oyun-adi");
        const bolumEl = document.getElementById("bolum-no");
        const puanEl = document.getElementById("puan-no");
        const esyaEl = document.getElementById("esya-sayaci");

        if (dunyaEl && t.dunya) dunyaEl.textContent = t.dunya;
        if (oyunEl) {
            const modEtiketi = window.temaKilitli ? " · SABİT TEMA" : " · OTO TEMA";
            const ek = oyun.oyunBitti ? " · ÖLDÜN (YENİDEN BAŞLIYOR...)" : ` · CAN: ${oyun.can}${modEtiketi}`;
            oyunEl.textContent = `${t.oyunAdi || "Yıldız Avcısı 64"} · ${t.kahraman || ""}${ek}`;
        }
        if (bolumEl) bolumEl.textContent = String(oyun.bolum);
        if (puanEl) puanEl.textContent = String(oyun.puan);
        if (esyaEl) esyaEl.textContent = `${oyun.alinan.size}/${oyun.esyalar.length}`;
        karakterSeciciGuncelle();
        temaSeciciGuncelle();
    }

    function bolumUret(no, tamSifirla = false) {
        if (tamSifirla) {
            oyun.puan = 0;
            oyun.can = 3;
            oyun.oyunBitti = false;
            oyun.bitisSayaci = 0;
            if (typeof window.temaOtomatikModAc === "function") {
                window.temaOtomatikModAc();
            }
        }
        oyun.bolum = no;
        oyun.alinan.clear();
        oyun.alinanKupler.clear();
        oyun.atesToplari = [];
        oyun.parilti = [];
        oyun.hasarBekleme = 0;
        oyun.atesSayaci = 0;
        oyun.sonBoslukIndex = 0;

        // Bölüm geçtikçe otomatik moda döner ve sıradaki temaya geçer
        if (no > 1 && typeof window.temaOtomatikModAc === "function") {
            window.temaOtomatikModAc();
        }
        if (!window.temaKilitli && typeof window.temaSec === "function") {
            window.temaSec(no - 1, false);
        }

        const rand = bolumTohumUret(no);
        const zorluk = Math.min(1.85, 1 + (no - 1) * 0.09);

        oyun.atesAraligi = Math.max(125, Math.round(240 - (no - 1) * 14));
        oyun.atesHizi = -Math.min(2.65, 1.85 + (no - 1) * 0.08);

        const solAdaW = Math.max(76, 114 - (no % 4) * 9 - Math.min(14, no));
        const ortaAdaX = solAdaW + (no % 2 === 0 ? 18 : 24);
        const ortaAdaW = Math.max(72, 98 - (no % 3) * 8);
        const sagAdaX = ortaAdaX + ortaAdaW + (no % 2 === 1 ? 20 : 26);
        const sagAdaW = Math.max(108, 384 - sagAdaX);

        oyun.parkur = [
            { x: 0, y: 144, w: solAdaW, h: 32 },
            { x: ortaAdaX, y: 144, w: ortaAdaW, h: 32 },
            { x: sagAdaX, y: 144, w: sagAdaW, h: 32 }
        ];

        oyun.bosluklar = [
            { x: solAdaW + 6, y: 152 },
            { x: ortaAdaX + ortaAdaW + 6, y: 152 }
        ];

        const yuksekAdaSayisi = 4;
        for (let i = 0; i < yuksekAdaSayisi; i++) {
            const bazX = 46 + i * 74 + Math.round((rand() - 0.5) * 18);
            const w = Math.max(40, 56 - Math.min(12, Math.floor(no / 2)) + Math.round(rand() * 10));
            const x = Math.max(16, Math.min(384 - w - 24, bazX));
            const y = 80 + Math.round(rand() * 38);

            if (i === 1 && no >= 2) {
                oyun.parkur.push({
                    x,
                    y,
                    w,
                    h: 8,
                    hareketli: true,
                    eksen: "dikey",
                    hiz: (0.24 + rand() * 0.14) * zorluk,
                    minY: Math.max(66, y - 18),
                    maxY: Math.min(122, y + 18),
                    dx: 0,
                    dy: 0
                });
            } else if (i === 3) {
                const minX = Math.max(210, x - 22);
                const maxX = Math.min(342 - w, x + 22);
                oyun.parkur.push({
                    x,
                    y,
                    w,
                    h: 8,
                    hareketli: true,
                    eksen: "yatay",
                    hiz: (0.28 + rand() * 0.16) * zorluk,
                    minX,
                    maxX: Math.max(minX + 10, maxX),
                    dx: 0,
                    dy: 0
                });
            } else {
                oyun.parkur.push({ x, y, w, h: 8 });
            }
        }

        const esyaAdedi = Math.min(6, 4 + Math.floor((no - 1) / 2));
        oyun.esyalar = [];
        for (let eIdx = 0; eIdx < esyaAdedi; eIdx++) {
            const hedefAda = oyun.parkur[3 + (eIdx % yuksekAdaSayisi)];
            const ex = Math.max(20, Math.min(360, hedefAda.x + Math.round(hedefAda.w * 0.45) + (eIdx >= 4 ? 10 : 0)));
            const ey = hedefAda.y - (eIdx >= 4 ? 22 : 12);
            oyun.esyalar.push({ id: `e${no}_${eIdx + 1}`, x: ex, y: ey });
        }

        const gucAdasi = oyun.parkur[3 + (no % yuksekAdaSayisi)];
        oyun.gucKupleri = [
            {
                id: `g${no}_1`,
                x: Math.max(24, Math.min(352, gucAdasi.x + 8)),
                y: gucAdasi.y - 12
            }
        ];

        const dikenSayisi = Math.min(5, 2 + Math.floor(no / 2));
        oyun.dikenler = [];
        for (let dIdx = 0; dIdx < dikenSayisi; dIdx++) {
            const zeminAda = oyun.parkur[1 + (dIdx % 2)];
            const dx = Math.min(
                zeminAda.x + zeminAda.w - 14,
                zeminAda.x + 14 + dIdx * 24 + Math.round(rand() * 10)
            );
            oyun.dikenler.push({ x: dx, y: 137, w: 8, h: 7 });
        }

        const dusmanSayisi = Math.min(4, 2 + Math.floor(no / 3));
        oyun.dusmanlar = [];
        for (let mIdx = 0; mIdx < dusmanSayisi; mIdx++) {
            const ziplayanMi = (mIdx === 1 && no >= 2) || (mIdx === 2 && no >= 4);
            if (mIdx === 0) {
                const ada = oyun.parkur[4];
                oyun.dusmanlar.push({
                    x: ada.x + 4,
                    y: ada.y - 9,
                    w: 10,
                    h: 9,
                    tip: "yuruyen",
                    vx: (0.28 + rand() * 0.12) * zorluk,
                    vy: 0,
                    minX: ada.x + 2,
                    maxX: ada.x + ada.w - 12,
                    zeminY: ada.y - 9,
                    ziplaSayaci: 0,
                    ezildi: false
                });
            } else {
                const minX = sagAdaX + 8 + (mIdx - 1) * 18;
                const maxX = Math.min(344, sagAdaX + sagAdaW - 18);
                oyun.dusmanlar.push({
                    x: Math.min(maxX - 10, minX + 6),
                    y: 135,
                    w: 10,
                    h: 9,
                    tip: ziplayanMi ? "ziplayan" : "yuruyen",
                    vx: (0.3 + rand() * 0.14) * zorluk,
                    vy: 0,
                    minX,
                    maxX: Math.max(minX + 12, maxX),
                    zeminY: 135,
                    ziplaSayaci: mIdx * 25,
                    ezildi: false
                });
            }
        }

        oyun.kapi = { x: 356, y: 120, w: 16, h: 24 };
        oyun.oyuncu = { x: 18, y: 124, en: 8, boy: 15, vx: 0, vy: 0, yerde: false, sol: false, ciftZipladi: false };
        temaUygula();
    }

    function alevTopuUret() {
        if (!oyun.bosluklar.length) return;
        const bosluk = oyun.bosluklar[oyun.sonBoslukIndex % oyun.bosluklar.length];
        oyun.sonBoslukIndex += 1;

        oyun.atesToplari.push({
            x: bosluk.x,
            y: bosluk.y,
            r: 3,
            w: 6,
            h: 6,
            vx: 0,
            vy: oyun.atesHizi,
            izSayaci: 0
        });
        pariltiEkle(bosluk.x, bosluk.y - 2, "#f97316", 5);
    }

    function hasarAl(dususHasari = false) {
        if (oyun.oyunBitti) return;
        if (!dususHasari && oyun.hasarBekleme > 0) return;

        const liste = Array.isArray(window.KARAKTERLER) ? window.KARAKTERLER : [];
        const idx = typeof window.aktifKarakterIndex === "number" ? window.aktifKarakterIndex : 0;
        const kar = liste[idx] || liste[0] || { ozellik: "cift_ziplama" };

        oyun.can = Math.max(0, oyun.can - 1);
        oyun.hasarBekleme = kar.ozellik === "kalkan" ? 85 : 55;
        pariltiEkle(oyun.oyuncu.x + 4, oyun.oyuncu.y + 7, "#ef4444", 9);
        SesMotoru.hasar();
        temaUygula();

        if (oyun.can <= 0) {
            oyun.oyunBitti = true;
            oyun.bitisSayaci = 90;
            temaUygula();
        } else if (dususHasari) {
            oyun.oyuncu.x = 18;
            oyun.oyuncu.y = 110;
            oyun.oyuncu.vx = 0;
            oyun.oyuncu.vy = 0;
            oyun.oyuncu.ciftZipladi = false;
        }
    }

    function carpisiyorMu(a, b) {
        return (
            a.x < b.x + (b.w || b.en || 8) &&
            a.x + (a.w || a.en || 8) > b.x &&
            a.y < b.y + (b.h || b.boy || 8) &&
            a.y + (a.h || a.boy || 8) > b.y
        );
    }

    function guncelle() {
        if (oyun.oyunBitti) {
            oyun.bitisSayaci--;
            if (oyun.bitisSayaci <= 0) {
                bolumUret(1, true);
            }
            return;
        }

        const o = oyun.oyuncu;
        const liste = Array.isArray(window.KARAKTERLER) ? window.KARAKTERLER : [];
        const idx = typeof window.aktifKarakterIndex === "number" ? window.aktifKarakterIndex : 0;
        const kar = liste[idx] || liste[0] || { ozellik: "cift_ziplama" };
        const t = typeof window.TEMA === "object" && window.TEMA !== null ? window.TEMA : {};

        const hiz = kar.ozellik === "hiz" ? 1.15 : 0.86;
        const yerCekimi = 0.13;
        const maxDusmeHizi = 3.2;

        if (oyun.hasarBekleme > 0) oyun.hasarBekleme--;

        oyun.atesSayaci++;
        const maxAtes = Math.min(4, 2 + Math.floor(oyun.bolum / 3));
        if (oyun.atesSayaci % oyun.atesAraligi === 0 && oyun.atesToplari.length < maxAtes) {
            alevTopuUret();
        }

        let tasinanAda = null;
        for (const ada of oyun.parkur) {
            ada.dx = 0;
            ada.dy = 0;
            if (!ada.hareketli) continue;

            const oyuncuUstunde =
                o.yerde &&
                o.x + o.en > ada.x &&
                o.x < ada.x + ada.w &&
                Math.abs((o.y + o.boy) - ada.y) <= 2;

            if (ada.eksen === "yatay") {
                const oncekiX = ada.x;
                ada.x += ada.hiz;
                if (ada.x <= ada.minX) {
                    ada.x = ada.minX;
                    ada.hiz = Math.abs(ada.hiz);
                } else if (ada.x + ada.w >= ada.maxX) {
                    ada.x = ada.maxX - ada.w;
                    ada.hiz = -Math.abs(ada.hiz);
                }
                ada.dx = ada.x - oncekiX;
                if (oyuncuUstunde) tasinanAda = ada;
            } else if (ada.eksen === "dikey") {
                const oncekiY = ada.y;
                ada.y += ada.hiz;
                if (ada.y <= ada.minY) {
                    ada.y = ada.minY;
                    ada.hiz = Math.abs(ada.hiz);
                } else if (ada.y >= ada.maxY) {
                    ada.y = ada.maxY;
                    ada.hiz = -Math.abs(ada.hiz);
                }
                ada.dy = ada.y - oncekiY;
                if (oyuncuUstunde) tasinanAda = ada;
            }
        }

        o.vx = 0;
        if (tuslar.sol) {
            o.vx = -hiz;
            o.sol = true;
        }
        if (tuslar.sag) {
            o.vx = hiz;
            o.sol = false;
        }

        const genislik = typeof window.EKRAN_GENISLIK === "number" ? window.EKRAN_GENISLIK : 384;
        const yukseklik = typeof window.EKRAN_YUKSEKLIK === "number" ? window.EKRAN_YUKSEKLIK : 176;

        o.x = Math.max(0, Math.min(genislik - o.en, o.x + o.vx + (tasinanAda ? tasinanAda.dx : 0)));
        if (tasinanAda && tasinanAda.dy) {
            o.y += tasinanAda.dy;
        }

        o.vy = Math.min(maxDusmeHizi, o.vy + yerCekimi);
        o.y += o.vy;
        o.yerde = false;

        for (const ada of oyun.parkur) {
            if (
                o.vy >= 0 &&
                o.x + o.en > ada.x &&
                o.x < ada.x + ada.w &&
                o.y + o.boy >= ada.y &&
                o.y + o.boy - o.vy <= ada.y + 5
            ) {
                o.y = ada.y - o.boy;
                o.vy = 0;
                o.yerde = true;
                o.ciftZipladi = false;
            }
        }

        if (o.y > yukseklik + 6) {
            hasarAl(true);
            return;
        }

        for (const e of oyun.esyalar) {
            if (!oyun.alinan.has(e.id) && carpisiyorMu(o, { x: e.x, y: e.y, w: 8, h: 8 })) {
                oyun.alinan.add(e.id);
                oyun.puan += 100;
                pariltiEkle(e.x + 4, e.y + 4, t.esyaRengi || "#fde047", 7);
                SesMotoru.esya();
                temaUygula();
            }
        }

        for (const g of oyun.gucKupleri) {
            if (!oyun.alinanKupler.has(g.id) && carpisiyorMu(o, { x: g.x, y: g.y, w: 8, h: 8 })) {
                oyun.alinanKupler.add(g.id);
                oyun.can = Math.min(5, oyun.can + 1);
                oyun.puan += 150;
                pariltiEkle(g.x + 4, g.y + 4, "#4ade80", 8);
                SesMotoru.guc();
                temaUygula();
            }
        }

        for (const d of oyun.dusmanlar) {
            if (d.ezildi) continue;
            d.x += d.vx;
            if (d.x <= d.minX) {
                d.x = d.minX;
                d.vx = Math.abs(d.vx);
            } else if (d.x + d.w >= d.maxX) {
                d.x = d.maxX - d.w;
                d.vx = -Math.abs(d.vx);
            }

            if (d.tip === "ziplayan") {
                d.ziplaSayaci = (d.ziplaSayaci || 0) + 1;
                const ziplaPeriyodu = Math.max(58, 95 - (oyun.bolum - 1) * 4);
                if (d.ziplaSayaci % ziplaPeriyodu === 0 && d.y >= d.zeminY - 0.5) {
                    d.vy = -2.3;
                }
                d.vy = (d.vy || 0) + 0.095;
                d.y += d.vy;
                if (d.y >= d.zeminY) {
                    d.y = d.zeminY;
                    d.vy = 0;
                }
            }

            if (carpisiyorMu(o, d)) {
                if (o.vy > 0 && o.y + o.boy - o.vy <= d.y + 5) {
                    d.ezildi = true;
                    o.vy = -2.6;
                    oyun.puan += kar.ozellik === "ezme_ustasi" ? 300 : 150;
                    pariltiEkle(d.x + d.w / 2, d.y + d.h / 2, "#facc15", 8);
                    SesMotoru.ezme();
                    temaUygula();
                } else {
                    hasarAl(false);
                }
            }
        }

        for (const dk of oyun.dikenler) {
            if (carpisiyorMu(o, dk)) {
                o.vy = -2.3;
                hasarAl(false);
            }
        }

        oyun.atesToplari = oyun.atesToplari.filter((a) => {
            a.x += a.vx;
            a.y += a.vy;
            a.vy += 0.038;
            a.izSayaci = (a.izSayaci || 0) + 1;
            if (a.izSayaci % 3 === 0) {
                alevIziEkle(a.x, a.y);
            }

            if (carpisiyorMu(o, { x: a.x - a.r, y: a.y - a.r, w: a.r * 2, h: a.r * 2 })) {
                hasarAl(false);
                return false;
            }
            return a.y < yukseklik + 14;
        });

        if (oyun.alinan.size >= oyun.esyalar.length && carpisiyorMu(o, oyun.kapi)) {
            SesMotoru.bolumGecisi();
            bolumUret(oyun.bolum + 1);
        }

        oyun.parilti = oyun.parilti.filter((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.035;
            p.omur -= 1;
            return p.omur > 0;
        });
    }

    const OyunMotoru = {
        dongu(zaman) {
            guncelle();
            if (typeof window.kareCiz === "function") window.kareCiz(oyun, zaman);
            requestAnimationFrame((t) => OyunMotoru.dongu(t));
        }
    };

    window.addEventListener("keydown", (e) => {
        if (e.code === "KeyC" || e.code === "KeyK") {
            const idx = typeof window.aktifKarakterIndex === "number" ? window.aktifKarakterIndex : 0;
            if (typeof window.karakterSec === "function") window.karakterSec(idx + 1);
            return;
        }
        if (e.code === "KeyT") {
            const idx = typeof window.aktifTemaIndex === "number" ? window.aktifTemaIndex : 0;
            if (typeof window.temaSec === "function") window.temaSec(idx + 1, true);
            return;
        }
        if (oyun.oyunBitti) return;
        if (e.code === "ArrowLeft" || e.code === "KeyA") tuslar.sol = true;
        if (e.code === "ArrowRight" || e.code === "KeyD") tuslar.sag = true;
        if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
            const o = oyun.oyuncu;
            const liste = Array.isArray(window.KARAKTERLER) ? window.KARAKTERLER : [];
            const idx = typeof window.aktifKarakterIndex === "number" ? window.aktifKarakterIndex : 0;
            const kar = liste[idx] || liste[0] || { ozellik: "cift_ziplama" };
            const t = typeof window.TEMA === "object" && window.TEMA !== null ? window.TEMA : {};
            const ziplamaGucu = kar.ozellik === "yuksek_ziplama" ? -4.35 : -3.75;

            if (o.yerde) {
                o.vy = ziplamaGucu;
                o.yerde = false;
                pariltiEkle(o.x + o.en / 2, o.y + o.boy, t.vurgu || "#38bdf8", 4);
                SesMotoru.zipla(false);
            } else if (kar.ozellik === "cift_ziplama" && !o.ciftZipladi) {
                o.vy = ziplamaGucu * 0.92;
                o.ciftZipladi = true;
                pariltiEkle(o.x + o.en / 2, o.y + o.boy, "#facc15", 6);
                SesMotoru.zipla(true);
            }
        }
    });

    window.addEventListener("keyup", (e) => {
        if (e.code === "ArrowLeft" || e.code === "KeyA") tuslar.sol = false;
        if (e.code === "ArrowRight" || e.code === "KeyD") tuslar.sag = false;
    });

    window.addEventListener("DOMContentLoaded", () => {
        secimPanelleriniOlustur();
        const temaBtn = document.getElementById("tema-degistir");
        if (temaBtn) {
            temaBtn.onclick = () => {
                const idx = typeof window.aktifTemaIndex === "number" ? window.aktifTemaIndex : 0;
                if (typeof window.temaSec === "function") window.temaSec(idx + 1, true);
            };
        }
        const karBtn = document.getElementById("karakter-degistir");
        if (karBtn) {
            karBtn.onclick = () => {
                const idx = typeof window.aktifKarakterIndex === "number" ? window.aktifKarakterIndex : 0;
                if (typeof window.karakterSec === "function") window.karakterSec(idx + 1);
            };
        }
        bolumUret(1, true);
        requestAnimationFrame((t) => OyunMotoru.dongu(t));
    });

    window.SesMotoru = SesMotoru;
    window.bolumUret = bolumUret;
    window.OyunMotoru = OyunMotoru;
    window.temaUygula = temaUygula;
    window.karakterSeciciGuncelle = karakterSeciciGuncelle;
    window.temaSeciciGuncelle = temaSeciciGuncelle;
})();