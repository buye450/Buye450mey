(() => {
    const EKRAN_GENISLIK = 384;
    const EKRAN_YUKSEKLIK = 176;

    const TEMALAR = [
        {
            id: "kuzey_isiklari",
            ad: "Kuzey Işıkları",
            dunya: "AURORA KUTUP GECESİ",
            gok: "#020612",
            ufuk: "#0a2444",
            gokAcik: "#38bdf8",
            zemin: "#071222",
            vurgu: "#34d399",
            esyaRengi: "#a7f3d0",
            toprak: "#1e293b",
            toprakKoyu: "#060a14",
            ustKaplama: "#6ee7b7",
            dagUzak: "#132e4a",
            dagOrta: "#0c1f34",
            dagYakin: "#060e19",
            gokCismi: "#e0f2fe"
        },
        {
            id: "kung_fu_panda",
            ad: "Kung Fu Panda",
            dunya: "BARIŞ VADİSİ & YEŞİM TAPINAĞI",
            gok: "#2e1003",
            ufuk: "#d97706",
            gokAcik: "#fde68a",
            zemin: "#114626",
            vurgu: "#fbbf24",
            esyaRengi: "#fef08a",
            toprak: "#7c2d12",
            toprakKoyu: "#3b1106",
            ustKaplama: "#4ade80",
            dagUzak: "#9a3412",
            dagOrta: "#155e32",
            dagYakin: "#052613",
            gokCismi: "#fef9c3"
        },
        {
            id: "buyulu_orman",
            ad: "Büyülü Orman",
            dunya: "BÜYÜLÜ ORMAN",
            gok: "#120e33",
            ufuk: "#4c1d95",
            gokAcik: "#c084fc",
            zemin: "#053f30",
            vurgu: "#e879f9",
            esyaRengi: "#fde047",
            toprak: "#3b0764",
            toprakKoyu: "#18032c",
            ustKaplama: "#34d399",
            dagUzak: "#5b21b6",
            dagOrta: "#065f46",
            dagYakin: "#02241c",
            gokCismi: "#f5d0fe"
        },
        {
            id: "fenerbahce_gecesi",
            ad: "Fenerbahçe Gecesi",
            dunya: "KADIKÖY & KANARYA GECESİ",
            gok: "#040d26",
            ufuk: "#1d4ed8",
            gokAcik: "#93c5fd",
            zemin: "#101d45",
            vurgu: "#facc15",
            esyaRengi: "#fef08a",
            toprak: "#1e3a8a",
            toprakKoyu: "#060a14",
            ustKaplama: "#facc15",
            dagUzak: "#1e40af",
            dagOrta: "#13224e",
            dagYakin: "#070d21",
            gokCismi: "#fef08a"
        },
        {
            id: "gun_isigi_vadisi",
            ad: "Gün Işığı Vadisi",
            dunya: "GÜN IŞIĞI VADİSİ",
            gok: "#0369a1",
            ufuk: "#7dd3fc",
            gokAcik: "#fef9c3",
            zemin: "#15803d",
            vurgu: "#fde047",
            esyaRengi: "#fef08a",
            toprak: "#92400e",
            toprakKoyu: "#451a03",
            ustKaplama: "#86efac",
            dagUzak: "#93c5fd",
            dagOrta: "#16a34a",
            dagYakin: "#14532d",
            gokCismi: "#fef08a"
        },
        {
            id: "bordo_pembe_gunduz",
            ad: "Bordo Pembe",
            dunya: "GÜL VADİSİ & PEMBE UFUK",
            gok: "#4c0519",
            ufuk: "#be185d",
            gokAcik: "#fbcfe8",
            zemin: "#500724",
            vurgu: "#f472b6",
            esyaRengi: "#fef08a",
            toprak: "#831843",
            toprakKoyu: "#2a0414",
            ustKaplama: "#f9a8d4",
            dagUzak: "#9d174d",
            dagOrta: "#6b1137",
            dagYakin: "#3b071e",
            gokCismi: "#fde047"
        },
        {
            id: "karli_buz_vadisi",
            ad: "Karlı Buz Vadisi",
            dunya: "BUZULLAR & KARLI ZİRVE",
            gok: "#0c2d48",
            ufuk: "#2e8bc0",
            gokAcik: "#e0f7ff",
            zemin: "#145374",
            vurgu: "#7dd3fc",
            esyaRengi: "#fef9c3",
            toprak: "#1e5f74",
            toprakKoyu: "#082032",
            ustKaplama: "#f0f9ff",
            dagUzak: "#3898c9",
            dagOrta: "#1c6e8c",
            dagYakin: "#0d3b66",
            gokCismi: "#ffffff"
        },
        {
            id: "firtinali_simsek",
            ad: "Şimşek Vadisi",
            dunya: "FIRTINA & ŞİMŞEK GECESİ",
            gok: "#070b14",
            ufuk: "#1e293b",
            gokAcik: "#64748b",
            zemin: "#0f172a",
            vurgu: "#fde047",
            esyaRengi: "#fef08a",
            toprak: "#334155",
            toprakKoyu: "#05080f",
            ustKaplama: "#94a3b8",
            dagUzak: "#1e293b",
            dagOrta: "#111827",
            dagYakin: "#060911",
            gokCismi: "#cbd5e1"
        }
    ];

    const KARAKTERLER = [
        {
            id: "kanarya",
            ad: "Yellow",
            ozellik: "cift_ziplama",
            aciklama: "Çift Zıplama & Sarı-Lacivert İz",
            matris: [
                "....ooo.....",
                "...oyyyo....",
                "..oyyyyyo...",
                "..oywoyyo...",
                "..oyboyyto..",
                "..oyyyyyto..",
                "...oooooo...",
                ".ooynynynoo.",
                "oyynynynyyyo",
                "oy.nynyny.yo",
                "oo.nynyny.oo",
                "...onnnnno..",
                "....ooooo...",
                "....ot.to...",
                "...ott.tto.."
            ]
        },
        {
            id: "doktor",
            ad: "Doktor",
            ozellik: "kalkan",
            aciklama: "Darbe Koruması",
            matris: [
                ".oo......oo.",
                "..oo....oo..",
                "...okkkko...",
                "..okwookwo..",
                "..okwookwo..",
                "...okkkko...",
                ".oookwwkooo.",
                "okkkwwwwkkko",
                "o.kkwrrwkk.o",
                "..kkwwwwkk..",
                "o.okkkkkko.o",
                "...okkkko...",
                "....oooo....",
                "...oo..oo...",
                "..oo....oo.."
            ]
        },
        {
            id: "tilki",
            ad: "Buz Tilkisi",
            ozellik: "yuksek_ziplama",
            aciklama: "Yüksek Zıplama",
            matris: [
                ".oo......oo.",
                ".obwo..owbo.",
                ".owwwoowwwo.",
                ".owwwoowwoo.",
                ".owwwwwwwbo.",
                "..oooooooo..",
                "oo.owwwwo...",
                "bbboowwwo...",
                "bbbbowwwwo..",
                ".bbbowwwwo..",
                "..oowwwwoo..",
                "...ow..wo...",
                "...ob..bo...",
                "..oob..boo..",
                "..ooo..ooo.."
            ]
        },
        {
            id: "ejderha",
            ad: "Ateş Ejderhası",
            ozellik: "ezme_ustasi",
            aciklama: "2x Ezme Puanı",
            matris: [
                "..oo....oo..",
                ".oyyo..oyyo.",
                "..orroorro..",
                "..orrrrrrro.",
                "..orroorroo.",
                "..orrrrrryo.",
                "...oooooo...",
                "oo.orrrro...",
                "yyoorryyro..",
                "yyoorryyro..",
                ".o.orrrro...",
                "...or..ro...",
                "oo.or..ro...",
                "yyoor..ro...",
                ".oooo..ooo.."
            ]
        },
        {
            id: "ninja",
            ad: "Gölge Ninja",
            ozellik: "hiz",
            aciklama: "Yüksek Hız",
            matris: [
                "...oooooo...",
                "..osssssso..",
                ".orrrrrrrro.",
                "orrooswwsooo",
                "rro.osssso..",
                "oo..osssso..",
                "....oooooo..",
                "..oossssoo..",
                ".osssssssso.",
                "oss.ssss.sso",
                "ooo.srrs.ooo",
                "....ssss....",
                "...os..so...",
                "..oos..soo..",
                ".oooo..oooo."
            ]
        }
    ];

    const RENK_HARITASI = {
        o: "#090d16",
        w: "#ffffff",
        a: "#fde047",
        y: "#facc15",
        t: "#f97316",
        n: "#1e3a8a",
        k: "#5c280c",
        r: "#ef4444",
        b: "#38bdf8",
        s: "#1e293b",
        g: "#22c55e",
        m: "#4ade80"
    };

    const ESYA_MATRISI = [
        "...oo...",
        "..oaao..",
        ".oawao..",
        "oawwaaao",
        ".oaabao.",
        "..oabo..",
        "...oo...",
        "........"
    ];

    const GUC_KUPU_MATRISI = [
        "oooooooo",
        "ogmmgggo",
        "ogmwwmgo",
        "ogwwwwgo",
        "ogmwwmgo",
        "ogmmgggo",
        "oggggggo",
        "oooooooo"
    ];

    const KALKAN_KUPU_MATRISI = [
        "oooooooo",
        "obbbbbbo",
        "obwwwwbo",
        "obwbbwbo",
        "obwwwwbo",
        "obbbbbbo",
        ".obbbbo.",
        "..oooo.."
    ];

    const MIKNATIS_KUPU_MATRISI = [
        "oooooooo",
        "orrrrrro",
        "orr..rro",
        "orr..rro",
        "orr..rro",
        "obb..bbo",
        "obbbbbbo",
        "oooooooo"
    ];

    const KALP_MATRISI = [
        ".oo.oo.",
        "orwroro",
        "orrrrro",
        ".orrro.",
        "..oro..",
        "...o..."
    ];

    let aktifTemaIndex = 0;
    let aktifKarakterIndex = 0;
    let temaKilitli = false;
    let arkaPlanOnbellek = null;
    let onbellekTemaId = null;

    const TEMA = {
        oyunAdi: "Yıldız Avcısı 64",
        dunya: TEMALAR[0].dunya,
        kahraman: KARAKTERLER[0].ad,
        gok: TEMALAR[0].gok,
        ufuk: TEMALAR[0].ufuk,
        zemin: TEMALAR[0].zemin,
        vurgu: TEMALAR[0].vurgu,
        esyaRengi: TEMALAR[0].esyaRengi
    };

    function temaSec(index, kilitliMi = temaKilitli) {
        aktifTemaIndex = ((index % TEMALAR.length) + TEMALAR.length) % TEMALAR.length;
        temaKilitli = Boolean(kilitliMi);
        const t = TEMALAR[aktifTemaIndex];
        TEMA.dunya = t.dunya;
        TEMA.gok = t.gok;
        TEMA.ufuk = t.ufuk;
        TEMA.zemin = t.zemin;
        TEMA.vurgu = t.vurgu;
        TEMA.esyaRengi = t.esyaRengi;
        arkaPlanOnbellek = null;
        onbellekTemaId = null;
        if (typeof window.temaSeciciGuncelle === "function") window.temaSeciciGuncelle();
        if (typeof window.temaUygula === "function") window.temaUygula();
    }

    function temaOtomatikModAc() {
        temaKilitli = false;
        if (typeof window.temaSeciciGuncelle === "function") window.temaSeciciGuncelle();
        if (typeof window.temaUygula === "function") window.temaUygula();
    }

    function karakterSec(index) {
        aktifKarakterIndex = ((index % KARAKTERLER.length) + KARAKTERLER.length) % KARAKTERLER.length;
        const k = KARAKTERLER[aktifKarakterIndex];
        TEMA.kahraman = k.ad;

        if (!temaKilitli) {
            const uyumluHarita = {
                kanarya: "fenerbahce_gecesi",
                tilki: "karli_buz_vadisi",
                ninja: "firtinali_simsek",
                ejderha: "kung_fu_panda",
                doktor: "kuzey_isiklari"
            };
            const hedefTemaId = uyumluHarita[k.id];
            const hedefIdx = TEMALAR.findIndex((item) => item.id === hedefTemaId);
            if (hedefIdx >= 0 && hedefIdx !== aktifTemaIndex) {
                temaSec(hedefIdx, false);
                return;
            }
        }

        if (typeof window.karakterSeciciGuncelle === "function") window.karakterSeciciGuncelle();
        if (typeof window.temaUygula === "function") window.temaUygula();
    }

    function katmanliSahneCiz(octx, t) {
        const grad = octx.createLinearGradient(0, 0, 0, 134);
        grad.addColorStop(0, t.gok);
        grad.addColorStop(0.58, t.ufuk);
        grad.addColorStop(1, t.gokAcik);
        octx.fillStyle = grad;
        octx.fillRect(0, 0, EKRAN_GENISLIK, 134);

        if (t.id === "kuzey_isiklari") {
            [["#34d399", 22, 0.34], ["#38bdf8", 34, 0.28], ["#a78bfa", 16, 0.22]].forEach(([renk, y0, a], idx) => {
                octx.fillStyle = renk;
                octx.globalAlpha = a;
                for (let x = 86; x < EKRAN_GENISLIK; x += 2) {
                    octx.fillRect(x, Math.round(y0 + Math.sin(x * 0.022 + idx) * 12), 2, 14 + (x % 8));
                }
            });
            octx.globalAlpha = 1;
        }

        if (t.id === "kuzey_isiklari" || t.id === "buyulu_orman" || t.id === "fenerbahce_gecesi" || t.id === "firtinali_simsek") {
            [[106, 15], [142, 27], [178, 13], [218, 22], [256, 17], [292, 12], [358, 18]].forEach(([sx, sy]) => {
                octx.fillStyle = t.esyaRengi;
                octx.fillRect(sx, sy, 2, 2);
            });
        }

        if (t.id === "firtinali_simsek") {
            octx.fillStyle = "#1e293b";
            [[96, 16, 54, 12], [164, 12, 68, 14], [248, 18, 58, 11]].forEach(([bx, by, bw, bh]) => {
                octx.fillRect(bx, by, bw, bh);
                octx.fillRect(bx + 8, by - 4, bw - 16, 5);
            });
        }

        octx.fillStyle = t.gokCismi;
        octx.beginPath();
        octx.arc(326, 32, 12, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = t.dagUzak;
        octx.beginPath();
        octx.moveTo(0, 122);
        for (let x = 0; x <= EKRAN_GENISLIK; x += 6) {
            octx.lineTo(x, 74 + Math.sin(x * 0.02 + 0.5) * 14);
        }
        octx.lineTo(EKRAN_GENISLIK, 176);
        octx.lineTo(0, 176);
        octx.closePath();
        octx.fill();

        if (t.id === "karli_buz_vadisi") {
            octx.fillStyle = "#f0f9ff";
            octx.beginPath();
            octx.moveTo(78, 66);
            octx.lineTo(94, 54);
            octx.lineTo(110, 66);
            octx.closePath();
            octx.fill();
        }

        if (t.id === "kung_fu_panda") {
            octx.fillStyle = "#241109";
            octx.fillRect(196, 68, 32, 18);
            octx.fillStyle = "#fbbf24";
            octx.fillRect(190, 66, 44, 3);
        }

        octx.fillStyle = t.dagOrta;
        octx.beginPath();
        octx.moveTo(0, 132);
        for (let x = 0; x <= EKRAN_GENISLIK; x += 5) {
            octx.lineTo(x, 96 + Math.cos(x * 0.025) * 10 + (x % 15 === 0 ? -6 : 0));
        }
        octx.lineTo(EKRAN_GENISLIK, 176);
        octx.lineTo(0, 176);
        octx.closePath();
        octx.fill();

        if (t.id === "karli_buz_vadisi") {
            octx.fillStyle = "#bae6fd";
            for (let bx = 112; bx < 280; bx += 28) {
                octx.fillRect(bx, 98, 12, 5);
                octx.fillStyle = "#e0f2fe";
                octx.fillRect(bx + 2, 95, 8, 3);
                octx.fillStyle = "#bae6fd";
            }
        }

        if (t.id === "fenerbahce_gecesi") {
            octx.fillStyle = "#091330";
            octx.fillRect(96, 86, 192, 46);
            octx.fillStyle = "#172554";
            octx.fillRect(102, 90, 180, 38);
            for (let sx = 108; sx < 276; sx += 12) {
                octx.fillStyle = (sx / 12) % 2 === 0 ? "#facc15" : "#2563eb";
                octx.fillRect(sx, 93, 6, 4);
            }
        }

        octx.fillStyle = t.dagYakin;
        octx.beginPath();
        octx.moveTo(0, 144);
        for (let x = 0; x <= EKRAN_GENISLIK; x += 4) {
            octx.lineTo(x, 118 + Math.sin(x * 0.034 + 1.2) * 8 + (x % 20 === 0 ? -8 : 0));
        }
        octx.lineTo(EKRAN_GENISLIK, 176);
        octx.lineTo(0, 176);
        octx.closePath();
        octx.fill();

        octx.fillStyle = t.zemin;
        octx.fillRect(0, 144, EKRAN_GENISLIK, 32);

        if (t.id === "karli_buz_vadisi") {
            octx.fillStyle = "#f0f9ff";
            octx.fillRect(0, 144, EKRAN_GENISLIK, 4);
            octx.fillStyle = "#bae6fd";
            octx.fillRect(0, 148, EKRAN_GENISLIK, 2);
        }
    }

    function atmosferEfektleriCiz(ctx, t, k, zaman) {
        const saniye = zaman * 0.001;
        const tamUyum =
            (t.id === "fenerbahce_gecesi" && k?.id === "kanarya") ||
            (t.id === "karli_buz_vadisi" && k?.id === "tilki") ||
            (t.id === "firtinali_simsek" && k?.id === "ninja");

        if (t.id === "fenerbahce_gecesi") {
            const patlamalar = [
                { cx: 132, cy: 34, renk1: "#facc15", renk2: "#ffffff", hiz: 1.6, faz: 0 },
                { cx: 248, cy: 28, renk1: "#38bdf8", renk2: "#facc15", hiz: 1.35, faz: 1.7 },
                { cx: 190, cy: 22, renk1: "#facc15", renk2: "#93c5fd", hiz: 1.15, faz: 3.1 }
            ];

            ctx.save();
            for (const p of patlamalar) {
                const dongu = (saniye * p.hiz + p.faz) % 2.4;
                const yaricap = 2 + Math.min(tamUyum ? 17 : 14, dongu * (tamUyum ? 7.5 : 6.5));
                const sonme = Math.max(0.15, 1 - dongu / 2.4);

                ctx.globalAlpha = sonme * (tamUyum ? 1 : 0.9);
                for (let i = 0; i < 12; i++) {
                    const aci = (Math.PI * 2 * i) / 12 + dongu * 0.35;
                    const px = Math.round(p.cx + Math.cos(aci) * yaricap);
                    const py = Math.round(p.cy + Math.sin(aci) * yaricap);
                    ctx.fillStyle = i % 2 === 0 ? p.renk1 : p.renk2;
                    ctx.fillRect(px, py, 2, 2);

                    const icX = Math.round(p.cx + Math.cos(aci) * (yaricap * 0.55));
                    const icY = Math.round(p.cy + Math.sin(aci) * (yaricap * 0.55));
                    ctx.fillStyle = "#fde047";
                    ctx.fillRect(icX, icY, 1, 1);
                }
            }
            ctx.restore();
        }

        if (t.id === "karli_buz_vadisi") {
            const taneSayisi = tamUyum ? 38 : 28;
            ctx.save();
            ctx.fillStyle = "#ffffff";
            for (let i = 0; i < taneSayisi; i++) {
                const kx = Math.round(((i * 37 + saniye * (14 + (i % 5) * 3)) % (EKRAN_GENISLIK + 12)) - 6);
                const ky = Math.round(((i * 23 + saniye * (22 + (i % 4) * 5)) % 142));
                const yalpalama = Math.round(Math.sin(saniye * 2.5 + i) * 2);
                const boyut = i % 3 === 0 ? 2 : 1;
                ctx.globalAlpha = tamUyum ? 0.9 : 0.75;
                ctx.fillRect(kx + yalpalama, ky, boyut, boyut);
            }
            ctx.restore();
        }

        if (t.id === "bordo_pembe_gunduz") {
            ctx.save();
            const kuslar = [
                { bazX: 92, bazY: 32, hiz: 18, genlik: 4, faz: 0 },
                { bazX: 148, bazY: 24, hiz: 15, genlik: 5, faz: 1.4 },
                { bazX: 214, bazY: 38, hiz: 20, genlik: 3, faz: 2.6 },
                { bazX: 268, bazY: 28, hiz: 16, genlik: 4, faz: 4.1 }
            ];
            for (const kus of kuslar) {
                const x = Math.round(((kus.bazX + saniye * kus.hiz) % (EKRAN_GENISLIK - 40)) + 20);
                const y = Math.round(kus.bazY + Math.sin(saniye * 2.2 + kus.faz) * kus.genlik);
                const kanat = Math.round(Math.sin(saniye * 11 + kus.faz) * 2);
                ctx.fillStyle = "#3b071e";
                ctx.fillRect(x, y, 2, 2);
                ctx.fillRect(x - 2, y + kanat, 2, 1);
                ctx.fillRect(x + 2, y + kanat, 2, 1);
            }
            ctx.restore();
        }

        if (t.id === "firtinali_simsek") {
            const simsekDongu = saniye % (tamUyum ? 3.1 : 3.8);
            if (simsekDongu < 0.14) {
                ctx.save();
                ctx.globalAlpha = simsekDongu < 0.06 ? (tamUyum ? 0.45 : 0.35) : 0.16;
                ctx.fillStyle = "#fef08a";
                ctx.fillRect(0, 0, EKRAN_GENISLIK, 144);

                ctx.globalAlpha = 0.95;
                ctx.fillStyle = "#fef08a";
                let sx = 198;
                let sy = 24;
                for (let adim = 0; adim < 7; adim++) {
                    ctx.fillRect(sx, sy, 3, 8);
                    sx += adim % 2 === 0 ? 4 : -5;
                    sy += 8;
                }
                ctx.restore();
            }
        }
    }

    function arkaPlanOlustur(temaIdx = aktifTemaIndex) {
        const t = TEMALAR[temaIdx] || TEMALAR[0];
        const offscreen = document.createElement("canvas");
        offscreen.width = EKRAN_GENISLIK;
        offscreen.height = EKRAN_YUKSEKLIK;
        const octx = offscreen.getContext("2d");
        octx.imageSmoothingEnabled = false;
        katmanliSahneCiz(octx, t);
        return offscreen;
    }

    function matrisCiz(ctx, matris, x, y, pikselBoyutu = 1, yatayAynala = false) {
        const sx = Math.round(x);
        const sy = Math.round(y);
        for (let r = 0; r < matris.length; r++) {
            const satir = matris[r];
            for (let c = 0; c < satir.length; c++) {
                const kod = yatayAynala ? satir[satir.length - 1 - c] : satir[c];
                if (kod === "." || !RENK_HARITASI[kod]) continue;
                ctx.fillStyle = RENK_HARITASI[kod];
                ctx.fillRect(sx + c * pikselBoyutu, sy + r * pikselBoyutu, pikselBoyutu, pikselBoyutu);
            }
        }
    }

    function karakterGorselEfektCiz(ctx, k, t, cx, cy, solaBakiyor, zaman) {
        const nabiz = Math.floor(zaman * 0.012) % 2;
        const tamUyum =
            (t.id === "fenerbahce_gecesi" && k.id === "kanarya") ||
            (t.id === "karli_buz_vadisi" && k.id === "tilki") ||
            (t.id === "firtinali_simsek" && k.id === "ninja");

        ctx.save();
        if (tamUyum) {
            ctx.strokeStyle = t.vurgu;
            ctx.lineWidth = 1;
            ctx.globalAlpha = 0.55;
            ctx.strokeRect(cx - 1, cy - 1, 14, 17);
            ctx.globalAlpha = 1;
        }

        if (k.id === "kanarya") {
            ctx.fillStyle = "#facc15";
            ctx.fillRect(cx + 4, cy - 2 - nabiz, 4, 2);
            ctx.fillStyle = "#38bdf8";
            ctx.fillRect(cx + (solaBakiyor ? 12 : -2), cy + 8 + nabiz, 2, 2);
        } else if (k.id === "doktor") {
            ctx.fillStyle = "#ef4444";
            ctx.fillRect(cx + 5, cy + 8, 2, 3);
        } else if (k.id === "tilki") {
            ctx.fillStyle = "#bae6fd";
            ctx.fillRect(cx + 5, cy + 4 + nabiz, 2, 2);
        } else if (k.id === "ejderha") {
            ctx.fillStyle = nabiz ? "#f97316" : "#fde047";
            ctx.fillRect(cx + (solaBakiyor ? 12 : -2), cy + 12, 3, 3);
        } else if (k.id === "ninja") {
            ctx.fillStyle = "#ef4444";
            ctx.fillRect(cx + (solaBakiyor ? 12 : -3), cy + 3 + nabiz, 3, 2);
        }
        ctx.restore();
    }

    function kareCiz(oyun, zaman = 0) {
        const canvas = document.getElementById("ekran");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = false;
        const t = TEMALAR[aktifTemaIndex] || TEMALAR[0];
        const k = KARAKTERLER[aktifKarakterIndex] || KARAKTERLER[0];

        if (!arkaPlanOnbellek || onbellekTemaId !== t.id) {
            arkaPlanOnbellek = arkaPlanOlustur(aktifTemaIndex);
            onbellekTemaId = t.id;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(arkaPlanOnbellek, 0, 0);
        atmosferEfektleriCiz(ctx, t, k, zaman);
        if (!oyun) return;

        for (const ada of oyun.parkur || []) {
            const x = Math.round(ada.x);
            const y = Math.round(ada.y);
            const w = Math.round(ada.w);
            const h = Math.round(ada.h);
            ctx.fillStyle = "#090d16";
            ctx.fillRect(x - 1, y - 1, w + 2, h + 1);
            ctx.fillStyle = ada.hareketli ? "#0f766e" : t.toprak;
            ctx.fillRect(x, y + 3, w, Math.max(0, h - 3));
            ctx.fillStyle = ada.hareketli ? "#2dd4bf" : t.vurgu;
            ctx.fillRect(x, y, w, 4);
            ctx.fillStyle = t.ustKaplama;
            ctx.fillRect(x + 1, y, Math.max(0, w - 2), 2);
        }

        for (const tb of oyun.tuzakBloklari || []) {
            const x = Math.round(tb.x);
            const y = Math.round(tb.y);
            const w = Math.round(tb.w || 24);
            const h = Math.round(tb.h || 6);
            if (tb.aktif) {
                ctx.fillStyle = "#090d16";
                ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
                ctx.fillStyle = "#dc2626";
                ctx.fillRect(x, y, w, h);
                ctx.fillStyle = "#fde047";
                ctx.fillRect(x + 2, y + 1, Math.max(2, w - 4), 2);
            } else if (tb.uyari) {
                ctx.save();
                ctx.globalAlpha = 0.45 + Math.sin(zaman * 0.03) * 0.35;
                ctx.strokeStyle = "#f97316";
                ctx.strokeRect(x, y, w, h);
                ctx.restore();
            }
        }

        for (const d of oyun.dikenler || []) {
            const x = Math.round(d.x);
            const y = Math.round(d.y);
            const w = Math.round(d.w || 8);
            const h = Math.round(d.h || 7);
            ctx.fillStyle = "#ef4444";
            ctx.beginPath();
            ctx.moveTo(x, y + h);
            ctx.lineTo(x + w / 2, y);
            ctx.lineTo(x + w, y + h);
            ctx.closePath();
            ctx.fill();
        }

        for (const d of oyun.dusmanlar || []) {
            if (d.ezildi) continue;
            const x = Math.round(d.x);
            const y = Math.round(d.y);
            const w = Math.round(d.w || 10);
            const h = Math.round(d.h || 9);
            const adim = Math.floor(zaman * 0.012) % 2;
            const ziplayan = d.tip === "ziplayan";

            ctx.fillStyle = "#090d16";
            ctx.fillRect(x - 1, y, w + 2, h);
            ctx.fillStyle = ziplayan ? "#9333ea" : "#b91c1c";
            ctx.fillRect(x + 1, y + 1, w - 2, h - 3);
            ctx.fillStyle = ziplayan ? "#f0abfc" : "#fef08a";
            ctx.fillRect(x + 2, y + 3, 2, 2);
            ctx.fillRect(x + w - 4, y + 3, 2, 2);
            ctx.fillStyle = "#fde047";
            ctx.fillRect(x + 1 + adim, y + h - 2, 3, 2);
            ctx.fillRect(x + w - 4 - adim, y + h - 2, 3, 2);
        }

        for (const a of oyun.atesToplari || []) {
            const cx = Math.round(a.x);
            const cy = Math.round(a.y);
            ctx.fillStyle = "#ef4444";
            ctx.beginPath();
            ctx.arc(cx, cy, a.r + 1, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fde047";
            ctx.fillRect(cx - 1, cy - 1, 2, 2);
        }

        (oyun.gucKupleri || []).forEach((kup, i) => {
            if (!oyun.alinanKupler?.has(kup.id)) {
                const yy = Math.round(kup.y + Math.sin(zaman * 0.006 + i) * 2);
                const xx = Math.round(kup.x);
                if (kup.tur === "kalkan") {
                    matrisCiz(ctx, KALKAN_KUPU_MATRISI, xx, yy, 1);
                } else if (kup.tur === "miknatis") {
                    matrisCiz(ctx, MIKNATIS_KUPU_MATRISI, xx, yy, 1);
                } else {
                    matrisCiz(ctx, GUC_KUPU_MATRISI, xx, yy, 1);
                }
            }
        });

        const acik = (oyun.esyalar?.length || 0) > 0 ? (oyun.alinan?.size || 0) >= oyun.esyalar.length : true;
        if (oyun.kapi) {
            ctx.fillStyle = "#090d16";
            ctx.fillRect(Math.round(oyun.kapi.x) - 1, Math.round(oyun.kapi.y) - 1, (oyun.kapi.w || 16) + 2, (oyun.kapi.h || 24) + 1);
            ctx.fillStyle = acik ? "#22c55e" : "#eab308";
            ctx.fillRect(Math.round(oyun.kapi.x), Math.round(oyun.kapi.y), oyun.kapi.w || 16, oyun.kapi.h || 24);
        }

        (oyun.esyalar || []).forEach((e, i) => {
            if (!oyun.alinan?.has(e.id)) {
                matrisCiz(ctx, ESYA_MATRISI, Math.round(e.x), Math.round(e.y + Math.sin(zaman * 0.005 + i) * 2), e.olcek || 1);
            }
        });

        if (oyun.oyuncu) {
            const solaBakiyor = Boolean(oyun.oyuncu.sol);
            const cx = Math.round(oyun.oyuncu.x - 2);
            const cy = Math.round(oyun.oyuncu.y + oyun.oyuncu.boy - 15);
            const hasarYanipSonuyor = (oyun.hasarBekleme || 0) > 0 && Math.floor(zaman * 0.02) % 2 === 0;
            if (!hasarYanipSonuyor) {
                matrisCiz(ctx, k.matris, cx, cy, 1, solaBakiyor);
                karakterGorselEfektCiz(ctx, k, t, cx, cy, solaBakiyor, zaman);
            }

            if ((oyun.kalkanSuresi || 0) > 0) {
                ctx.save();
                ctx.strokeStyle = "#38bdf8";
                ctx.lineWidth = 1;
                ctx.strokeRect(cx - 2, cy - 2, 16, 19);
                ctx.restore();
            }

            if ((oyun.miknatisSuresi || 0) > 0) {
                ctx.save();
                ctx.strokeStyle = "#f472b6";
                ctx.lineWidth = 1;
                ctx.globalAlpha = 0.65;
                ctx.strokeRect(cx - 4, cy - 4, 20, 23);
                ctx.restore();
            }

            const can = Math.max(0, Number(oyun.can) || 0);
            for (let i = 0; i < can; i++) {
                matrisCiz(ctx, KALP_MATRISI, cx - 6 + i * 8, Math.max(2, cy - 8), 1);
            }
        }

        for (const p of oyun.parilti || []) {
            if ((p?.omur ?? 1) > 0) {
                ctx.fillStyle = p.renk || TEMA.vurgu;
                ctx.fillRect(Math.round(p.x), Math.round(p.y), p.boyut || 2, p.boyut || 2);
            }
        }
    }

    window.EKRAN_GENISLIK = EKRAN_GENISLIK;
    window.EKRAN_YUKSEKLIK = EKRAN_YUKSEKLIK;
    window.TEMALAR = TEMALAR;
    window.KARAKTERLER = KARAKTERLER;
    window.RENK_HARITASI = RENK_HARITASI;
    window.ESYA_MATRISI = ESYA_MATRISI;
    window.GUC_KUPU_MATRISI = GUC_KUPU_MATRISI;
    window.KALKAN_KUPU_MATRISI = KALKAN_KUPU_MATRISI;
    window.MIKNATIS_KUPU_MATRISI = MIKNATIS_KUPU_MATRISI;
    window.KALP_MATRISI = KALP_MATRISI;
    window.TEMA = TEMA;
    Object.defineProperties(window, {
        aktifTemaIndex: { get: () => aktifTemaIndex, set: (v) => temaSec(Number(v) || 0, true), configurable: true },
        aktifKarakterIndex: { get: () => aktifKarakterIndex, set: (v) => karakterSec(Number(v) || 0), configurable: true },
        temaKilitli: { get: () => temaKilitli, set: (v) => { temaKilitli = Boolean(v); if (typeof window.temaSeciciGuncelle === "function") window.temaSeciciGuncelle(); }, configurable: true }
    });
    window.temaSec = temaSec;
    window.temaOtomatikModAc = temaOtomatikModAc;
    window.karakterSec = karakterSec;
    window.arkaPlanOlustur = arkaPlanOlustur;
    window.matrisCiz = matrisCiz;
    window.kareCiz = kareCiz;
})();