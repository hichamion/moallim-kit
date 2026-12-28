        /**
         * Sound Synthesizer using Web Audio API (No external MP3 files needed)
         */
        class SoundEffects {
            constructor() {
                this.enabled = true;
                this.ctx = null;
            }
            init() {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    if (AudioCtx) this.ctx = new AudioCtx();
                }
            }
            play(type) {
                if (!this.enabled) return;
                try {
                    this.init();
                    if (!this.ctx) return;
                    const now = this.ctx.currentTime;
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);

                    if (type === 'positive') {
                        osc.type = 'sine';
                        osc.frequency.setValueAtTime(523.25, now); // C5
                        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
                        osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
                        gain.gain.setValueAtTime(0.15, now);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
                        osc.start(now);
                        osc.stop(now + 0.35);
                    } else if (type === 'negative') {
                        osc.type = 'triangle';
                        osc.frequency.setValueAtTime(300, now);
                        osc.frequency.setValueAtTime(220, now + 0.12);
                        gain.gain.setValueAtTime(0.15, now);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
                        osc.start(now);
                        osc.stop(now + 0.3);
                    } else if (type === 'click') {
                        osc.type = 'sine';
                        osc.frequency.setValueAtTime(600, now);
                        gain.gain.setValueAtTime(0.06, now);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
                        osc.start(now);
                        osc.stop(now + 0.06);
                    }
                } catch (e) {
                    // Ignore audio restriction errors
                }
            }
        }

        const sfx = new SoundEffects();

        /**
         * The 114 surahs: [number, name, ayahs, first juz, last juz], Hafs counting.
         */
        const ALL_SURAHS = [
            [1, 'الفاتحة', 7, 1, 1],
            [2, 'البقرة', 286, 1, 3],
            [3, 'آل عمران', 200, 3, 4],
            [4, 'النساء', 176, 4, 6],
            [5, 'المائدة', 120, 6, 7],
            [6, 'الأنعام', 165, 7, 8],
            [7, 'الأعراف', 206, 8, 9],
            [8, 'الأنفال', 75, 9, 10],
            [9, 'التوبة', 129, 10, 11],
            [10, 'يونس', 109, 11, 11],
            [11, 'هود', 123, 11, 12],
            [12, 'يوسف', 111, 12, 13],
            [13, 'الرعد', 43, 13, 13],
            [14, 'إبراهيم', 52, 13, 13],
            [15, 'الحجر', 99, 14, 14],
            [16, 'النحل', 128, 14, 14],
            [17, 'الإسراء', 111, 15, 15],
            [18, 'الكهف', 110, 15, 16],
            [19, 'مريم', 98, 16, 16],
            [20, 'طه', 135, 16, 16],
            [21, 'الأنبياء', 112, 17, 17],
            [22, 'الحج', 78, 17, 17],
            [23, 'المؤمنون', 118, 18, 18],
            [24, 'النور', 64, 18, 18],
            [25, 'الفرقان', 77, 18, 19],
            [26, 'الشعراء', 227, 19, 19],
            [27, 'النمل', 93, 19, 20],
            [28, 'القصص', 88, 20, 20],
            [29, 'العنكبوت', 69, 20, 21],
            [30, 'الروم', 60, 21, 21],
            [31, 'لقمان', 34, 21, 21],
            [32, 'السجدة', 30, 21, 21],
            [33, 'الأحزاب', 73, 21, 22],
            [34, 'سبأ', 54, 22, 22],
            [35, 'فاطر', 45, 22, 22],
            [36, 'يس', 83, 22, 23],
            [37, 'الصافات', 182, 23, 23],
            [38, 'ص', 88, 23, 23],
            [39, 'الزمر', 75, 23, 24],
            [40, 'غافر', 85, 24, 24],
            [41, 'فصلت', 54, 24, 25],
            [42, 'الشورى', 53, 25, 25],
            [43, 'الزخرف', 89, 25, 25],
            [44, 'الدخان', 59, 25, 25],
            [45, 'الجاثية', 37, 25, 25],
            [46, 'الأحقاف', 35, 26, 26],
            [47, 'محمد', 38, 26, 26],
            [48, 'الفتح', 29, 26, 26],
            [49, 'الحجرات', 18, 26, 26],
            [50, 'ق', 45, 26, 26],
            [51, 'الذاريات', 60, 26, 27],
            [52, 'الطور', 49, 27, 27],
            [53, 'النجم', 62, 27, 27],
            [54, 'القمر', 55, 27, 27],
            [55, 'الرحمن', 78, 27, 27],
            [56, 'الواقعة', 96, 27, 27],
            [57, 'الحديد', 29, 27, 27],
            [58, 'المجادلة', 22, 28, 28],
            [59, 'الحشر', 24, 28, 28],
            [60, 'الممتحنة', 13, 28, 28],
            [61, 'الصف', 14, 28, 28],
            [62, 'الجمعة', 11, 28, 28],
            [63, 'المنافقون', 11, 28, 28],
            [64, 'التغابن', 18, 28, 28],
            [65, 'الطلاق', 12, 28, 28],
            [66, 'التحريم', 12, 28, 28],
            [67, 'الملك', 30, 29, 29],
            [68, 'القلم', 52, 29, 29],
            [69, 'الحاقة', 52, 29, 29],
            [70, 'المعارج', 44, 29, 29],
            [71, 'نوح', 28, 29, 29],
            [72, 'الجن', 28, 29, 29],
            [73, 'المزمل', 20, 29, 29],
            [74, 'المدثر', 56, 29, 29],
            [75, 'القيامة', 40, 29, 29],
            [76, 'الإنسان', 31, 29, 29],
            [77, 'المرسلات', 50, 29, 29],
            [78, 'النبأ', 40, 30, 30],
            [79, 'النازعات', 46, 30, 30],
            [80, 'عبس', 42, 30, 30],
            [81, 'التكوير', 29, 30, 30],
            [82, 'الانفطار', 19, 30, 30],
            [83, 'المطففين', 36, 30, 30],
            [84, 'الانشقاق', 25, 30, 30],
            [85, 'البروج', 22, 30, 30],
            [86, 'الطارق', 17, 30, 30],
            [87, 'الأعلى', 19, 30, 30],
            [88, 'الغاشية', 26, 30, 30],
            [89, 'الفجر', 30, 30, 30],
            [90, 'البلد', 20, 30, 30],
            [91, 'الشمس', 15, 30, 30],
            [92, 'الليل', 21, 30, 30],
            [93, 'الضحى', 11, 30, 30],
            [94, 'الشرح', 8, 30, 30],
            [95, 'التين', 8, 30, 30],
            [96, 'العلق', 19, 30, 30],
            [97, 'القدر', 5, 30, 30],
            [98, 'البينة', 8, 30, 30],
            [99, 'الزلزلة', 8, 30, 30],
            [100, 'العاديات', 11, 30, 30],
            [101, 'القارعة', 11, 30, 30],
            [102, 'التكاثر', 8, 30, 30],
            [103, 'العصر', 3, 30, 30],
            [104, 'الهمزة', 9, 30, 30],
            [105, 'الفيل', 5, 30, 30],
            [106, 'قريش', 4, 30, 30],
            [107, 'الماعون', 7, 30, 30],
            [108, 'الكوثر', 3, 30, 30],
            [109, 'الكافرون', 6, 30, 30],
            [110, 'النصر', 3, 30, 30],
            [111, 'المسد', 5, 30, 30],
            [112, 'الإخلاص', 4, 30, 30],
            [113, 'الفلق', 5, 30, 30],
            [114, 'الناس', 6, 30, 30]
        ].map(([num, name, ayahs, juzFrom, juzTo]) => ({ num, name, ayahs, juzFrom, juzTo }));

        const TOTAL_AYAHS = ALL_SURAHS.reduce((sum, s) => sum + s.ayahs, 0);
        const surahsOfJuz = juz => ALL_SURAHS.filter(s => s.juzFrom <= juz && juz <= s.juzTo);
        const surahByName = name => ALL_SURAHS.find(s => s.name === name);
        const QURAN_SURAHS = { amma: surahsOfJuz(30), tabarak: surahsOfJuz(29) };
        const WEEK_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
        const NIGHT_STARTS_HOUR = 19;
        const NIGHT_ENDS_HOUR = 6;
        const DESKS_PER_ROW = 5;

        /**
         * Color Themes Configuration for Classes
         */
        /* The building on the home page is one picture (day and night), cut into bands that can be stacked for more circles.
           Units are the picture's own, 924 x 2000. Doors are listed right to left, the order they are read in. */
        const BUILDING = {
            width: 924,
            height: 1600,
            office: [0, 417],
            floors: [
                { band: [417, 977], doors: [
                    { rect: [579.1, 600.9, 174.1, 369.5], seam: 87.3, lamp: 575, shape: [[0.0, 369.5], [0.0, 172.7], [6.4, 167.3], [12.7, 149.1], [6.4, 126.4], [1.4, 94.5], [2.3, 71.8], [9.5, 46.8], [24.5, 26.4], [45.0, 10.5], [67.7, 2.7], [87.3, 0.0], [106.7, 2.7], [129.3, 10.5], [149.7, 26.4], [164.6, 46.8], [171.8, 71.8], [172.7, 94.5], [167.8, 126.4], [161.4, 149.1], [167.8, 167.3], [174.1, 172.7], [174.1, 369.5]] },
                    { rect: [163.6, 600.9, 189.1, 369.1], seam: 94.1, lamp: 575, shape: [[0.0, 369.1], [0.0, 177.3], [7.7, 171.8], [9.5, 159.1], [3.6, 135.5], [0.9, 99.1], [2.7, 71.8], [11.4, 48.2], [27.3, 28.6], [50.0, 11.8], [72.7, 3.2], [94.1, 0.0], [115.7, 3.2], [138.6, 11.8], [161.6, 28.6], [177.6, 48.2], [186.3, 71.8], [188.2, 99.1], [185.4, 135.5], [179.5, 159.1], [181.3, 171.8], [189.1, 177.3], [189.1, 369.1]] }
                ] },
                { band: [977, 1532], doors: [
                    { rect: [571.8, 1141.4, 189.1, 365.9], seam: 94.5, lamp: 1130, shape: [[0.0, 365.9], [0.0, 152.7], [5.0, 149.1], [6.8, 140.9], [2.3, 121.8], [0.5, 99.1], [2.3, 76.4], [11.4, 51.4], [26.4, 28.6], [46.8, 11.8], [69.5, 2.7], [94.5, 0.0], [119.5, 2.7], [142.3, 11.8], [162.7, 28.6], [177.7, 51.4], [186.8, 76.4], [188.6, 99.1], [186.8, 121.8], [182.3, 140.9], [184.1, 149.1], [189.1, 152.7], [189.1, 365.9]] },
                    { rect: [162.3, 1137.3, 190.9, 370.0], seam: 95.5, lamp: 1130, shape: [[0.0, 370.0], [0.0, 156.8], [5.0, 153.2], [6.8, 146.4], [2.3, 130.5], [0.0, 107.7], [1.4, 80.5], [10.5, 53.2], [26.4, 28.2], [46.8, 12.3], [69.5, 3.2], [95.5, 0.0], [121.4, 3.2], [144.1, 12.3], [164.5, 28.2], [180.5, 53.2], [189.5, 80.5], [190.9, 107.7], [188.6, 130.5], [184.1, 146.4], [185.9, 153.2], [190.9, 156.8], [190.9, 370.0]] }
                ] }
            ],
            pavement: [1532, 1600]
        };

        // Relative to the green painted door. Hardware keeps its original brass finish.
        const DOOR_HUE = { indigo: 0, emerald: -18, amber: -124, rose: 196, sky: 48, purple: 144 };

        const CLASS_FILE_KIND = 'moallemkit-class';

        const CLASS_THEMES = {
            indigo: {
                name: 'أخضر الواحة',
                bgGrad: 'from-indigo-600 to-violet-700',
                lightBg: 'bg-indigo-50',
                text: 'text-indigo-600',
                border: 'border-indigo-200',
                badge: 'bg-indigo-100 text-indigo-700',
                hex: '#4f46e5'
            },
            emerald: {
                name: 'زمرّدي هادئ',
                bgGrad: 'from-emerald-600 to-teal-700',
                lightBg: 'bg-emerald-50',
                text: 'text-emerald-600',
                border: 'border-emerald-200',
                badge: 'bg-emerald-100 text-emerald-700',
                hex: '#059669'
            },
            amber: {
                name: 'ذهبي دافئ',
                bgGrad: 'from-amber-500 to-amber-700',
                lightBg: 'bg-amber-50',
                text: 'text-amber-600',
                border: 'border-amber-200',
                badge: 'bg-amber-100 text-amber-800',
                hex: '#d97706'
            },
            rose: {
                name: 'ورد دمشقي',
                bgGrad: 'from-rose-500 to-rose-700',
                lightBg: 'bg-rose-50',
                text: 'text-rose-600',
                border: 'border-rose-200',
                badge: 'bg-rose-100 text-rose-700',
                hex: '#e11d48'
            },
            sky: {
                name: 'أزرق الأفق',
                bgGrad: 'from-sky-500 to-violet-700',
                lightBg: 'bg-sky-50',
                text: 'text-sky-600',
                border: 'border-sky-200',
                badge: 'bg-sky-100 text-sky-700',
                hex: '#0284c7'
            },
            purple: {
                name: 'خزامى هادئ',
                bgGrad: 'from-purple-500 to-purple-700',
                lightBg: 'bg-purple-50',
                text: 'text-purple-600',
                border: 'border-purple-200',
                badge: 'bg-purple-100 text-purple-700',
                hex: '#9333ea'
            }
        };

        /**
         * Pre-defined Behavior Badges
         */
        const BEHAVIOR_BADGES = [
            { id: 'b_part', label: 'مشاركة متميزة', points: 1, type: 'positive', icon: 'fa-hand-sparkles' },
            { id: 'b_quiet', label: 'التزام وانضباط', points: 1, type: 'positive', icon: 'fa-thumbs-up' },
            { id: 'b_help', label: 'مساعدة الزملاء', points: 2, type: 'positive', icon: 'fa-handshake-angle' },
            { id: 'b_hw', label: 'واجب مكتمل ومرتب', points: 1, type: 'positive', icon: 'fa-book-open-reader' },
            { id: 'b_creative', label: 'إجابة إبداعية', points: 2, type: 'positive', icon: 'fa-lightbulb' },
            { id: 'b_talk', label: 'تحدث بدون إذن', points: -1, type: 'negative', icon: 'fa-comment-slash' },
            { id: 'b_tools', label: 'نسيان الأدوات/الكتاب', points: -1, type: 'negative', icon: 'fa-book-skull' },
            { id: 'b_nohw', label: 'عدم حل الواجب', points: -2, type: 'negative', icon: 'fa-file-circle-xmark' },
            { id: 'b_distract', label: 'انشغال وتشتيت الحلقة', points: -1, type: 'negative', icon: 'fa-triangle-exclamation' }
        ];

        const AVATAR_COLORS = [
            'bg-indigo-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500',
            'bg-sky-500', 'bg-purple-500', 'bg-teal-500', 'bg-pink-500', 'bg-cyan-600', 'bg-orange-500'
        ];

        /**
         * Helper: Today's date in YYYY-MM-DD
         */
        function getTodayStr(offsetDays = 0) {
            const d = new Date();
            d.setDate(d.getDate() + offsetDays);
            // Local calendar date: toISOString() would give the UTC day.
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${d.getFullYear()}-${month}-${day}`;
        }

        /**
         * App-wide settings
         */
        const APPS_SCRIPT_CODE = "__GAS_CODE__";
        const IS_TEST_BUILD = "__TEST_BUILD__";
        const SCHEMA_VERSION = 7;
        const CLOUD_PROTOCOL = 2;
        const CLOUD_DEBOUNCE_MS = 4000;
        const MAX_SNAPSHOTS = 7;
        const DAILY_SNAPSHOT_HOURS = 20;
        // A late student counts as 75% of a present day. An excused day is left out of the rate.
        const LATE_ATTENDANCE_WEIGHT = 0.75;
        const QURAN_STATUSES = ['not_started', 'in_progress', 'memorized', 'mastered'];
        const ATTENDANCE_STATUSES = ['present', 'absent', 'late', 'excused'];

        // Taken before the first render, so a downloaded copy holds no student data or cloud link.
        const PRISTINE_HTML = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;

        /**
         * Helper: escape text before placing it in HTML
         */
        function esc(value) {
            return String(value ?? '').replace(/[&<>"']/g, ch => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            })[ch]);
        }

        /** Helper: a percentage for display, or a dash when there is nothing to measure yet */
        function fmtPct(value) {
            return value === null || value === undefined ? '—' : `${value}%`;
        }

        /** Helper: one spreadsheet cell, safe from broken quotes and formula injection */
        function csvCell(value) {
            let text = String(value ?? '');
            if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
            return `"${text.replace(/"/g, '""')}"`;
        }

        /** Helper: keep the leading zero of a phone number when opened in Excel */
        function csvPhone(value) {
            const text = String(value ?? '').trim();
            return /^\+?[\d\s-]+$/.test(text) ? `"=""${text}"""` : csvCell(text);
        }

        const minutesOf = time => {
            const [hours, mins] = time.split(':').map(Number);
            return hours * 60 + mins;
        };

        function cleanSessions(list) {
            return (Array.isArray(list) ? list : []).flatMap((s, i) => {
                const valid = /^\d{2}:\d{2}$/;
                const day = Number(s?.day);
                if (!Number.isInteger(day) || day < 0 || day > 6) return [];
                if (!valid.test(s.start) || !valid.test(s.end) || s.start >= s.end) return [];
                return [{ id: isSafeId(s.id) ? s.id : `ses_${day}_${i}`, day, start: s.start, end: s.end }];
            });
        }

        function isSafeId(value) {
            return typeof value === 'string'
                && /^[A-Za-z0-9_-]{1,80}$/.test(value)
                && !['__proto__', 'constructor', 'prototype'].includes(value);
        }

        function requireSafeId(value) {
            if (!isSafeId(value)) throw new Error('معرّف غير صالح في البيانات');
            return value;
        }

        function cleanText(value, max = 500) {
            if (typeof value === 'number') return String(value);
            return typeof value === 'string' ? value.slice(0, max) : '';
        }

        function cleanInt(value, fallback, min = 0) {
            const num = Math.floor(Number(value));
            return Number.isFinite(num) && num >= min ? num : fallback;
        }

        function cleanDate(value) {
            return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : getTodayStr(0);
        }

        function cleanStudent(raw, idx) {
            return {
                ...raw,
                id: requireSafeId(raw?.id),
                name: cleanText(raw.name, 200) || 'طالب بدون اسم',
                guardianPhone: cleanText(raw.guardianPhone, 40),
                notes: cleanText(raw.notes, 1000),
                avatarColor: AVATAR_COLORS.includes(raw.avatarColor) ? raw.avatarColor : AVATAR_COLORS[idx % AVATAR_COLORS.length],
                photo: cleanPhoto(raw.photo),
                studentNumber: cleanText(raw.studentNumber, 40),
                gender: ['ذكر', 'أنثى'].includes(raw.gender) ? raw.gender : '',
                birthDate: /^\d{4}-\d{2}-\d{2}$/.test(raw.birthDate || '') ? raw.birthDate : '',
                email: cleanText(raw.email, 120),
                phone: cleanText(raw.phone, 40),
                parentName: cleanText(raw.parentName, 120),
                parentEmail: cleanText(raw.parentEmail, 120),
                address: cleanText(raw.address, 300),
                custom: Object.fromEntries(Object.entries(raw.custom || {}).filter(([k]) => isSafeId(k)).map(([k, v]) => [k, cleanText(v, 300)])),
                seatIndex: cleanInt(raw.seatIndex, undefined)
            };
        }

        /** Corrected or still-wrong words, keyed "surah:ayah:word". Only a known shape is kept. */
        function cleanWordMarks(raw) {
            const out = {};
            Object.entries(raw || {}).forEach(([key, mark]) => {
                if (!/^\d{1,3}:\d{1,3}:\d{1,3}$/.test(key) || !mark) return;
                if (!['error', 'fixed'].includes(mark.s)) return;
                out[key] = { s: mark.s, d: ISO_DATE.test(mark.d || '') ? mark.d : '', k: LESSON_KEY.test(mark.k || '') ? mark.k : '' };
            });
            return out;
        }

        /** The words that were wrong in one saved session, as "ayah:word" pairs. */
        function cleanWordErrors(raw) {
            return (Array.isArray(raw) ? raw : [])
                .filter(item => typeof item === 'string' && /^\d{1,3}:\d{1,3}$/.test(item))
                .slice(0, 500);
        }

        function cleanQuranRecord(raw) {
            const allNames = ALL_SURAHS.map(s => s.name);
            const plan = raw?.nextPlan || {};
            const surahStatus = {};
            Object.entries(raw?.surahStatus || {}).forEach(([num, status]) => {
                if (/^\d{1,3}$/.test(num) && QURAN_STATUSES.includes(status)) surahStatus[num] = status;
            });
            return {
                surahStatus,
                wordMarks: cleanWordMarks(raw?.wordMarks),
                nextPlan: {
                    newSurah: allNames.includes(plan.newSurah) ? plan.newSurah : 'النبأ',
                    newFrom: cleanInt(plan.newFrom, 1, 1),
                    newTo: cleanInt(plan.newTo, 15, 1),
                    revSurah: allNames.includes(plan.revSurah) ? plan.revSurah : 'الناس',
                    revFrom: cleanInt(plan.revFrom, 1, 1),
                    revTo: cleanInt(plan.revTo, 6, 1)
                },
                logs: (Array.isArray(raw?.logs) ? raw.logs : []).map(log => ({
                    id: requireSafeId(log?.id),
                    date: cleanDate(log.date),
                    sessionType: log.sessionType === 'revision' ? 'revision' : 'new',
                    surahName: cleanText(log.surahName, 60),
                    fromAyah: cleanInt(log.fromAyah, 1, 1),
                    toAyah: cleanInt(log.toAyah, 1, 1),
                    errors: cleanInt(log.errors, 0),
                    tajweedNotes: cleanText(log.tajweedNotes, 1000),
                    rating: cleanText(log.rating, 60),
                    lessonKey: LESSON_KEY.test(log.lessonKey || '') ? log.lessonKey : '',
                    reviewKind: ['near', 'far'].includes(log.reviewKind) ? log.reviewKind : '',
                    source: log.source === 'mushaf' ? 'mushaf' : '',
                    wordErrors: cleanWordErrors(log.wordErrors),
                    time: /^\d{2}:\d{2}$/.test(log.time || '') ? log.time : ''
                }))
            };
        }

        function cleanClass(raw) {
            const students = (Array.isArray(raw?.students) ? raw.students : []).map(cleanStudent);
            const archivedStudents = (Array.isArray(raw.archivedStudents) ? raw.archivedStudents : []).map(cleanStudent);

            // Every student gets exactly one desk.
            const taken = new Set();
            students.forEach(st => {
                if (st.seatIndex !== undefined && !taken.has(st.seatIndex)) taken.add(st.seatIndex);
                else st.seatIndex = undefined;
            });
            students.forEach(st => {
                if (st.seatIndex !== undefined) return;
                let free = 0;
                while (taken.has(free)) free++;
                st.seatIndex = free;
                taken.add(free);
            });

            const attendance = {};
            Object.entries(raw.attendance || {}).forEach(([date, day]) => {
                if (!/^\d{4}-\d{2}-\d{2}(~\d{1,2})?$/.test(date)) return;
                attendance[date] = {};
                Object.entries(day || {}).forEach(([id, status]) => {
                    if (isSafeId(id) && isSafeId(status)) attendance[date][id] = status;
                });
            });

            const grades = {};
            Object.entries(raw.grades || {}).forEach(([stId, row]) => {
                if (!isSafeId(stId)) return;
                grades[stId] = {};
                Object.entries(row || {}).forEach(([assId, val]) => {
                    if (val === '' || val === null || !isSafeId(assId)) return;
                    const num = Number(val);
                    if (Number.isFinite(num)) grades[stId][assId] = num;
                });
            });

            const quranRecords = {};
            Object.entries(raw.quranRecords || {}).forEach(([stId, rec]) => {
                if (isSafeId(stId)) quranRecords[stId] = cleanQuranRecord(rec);
            });

            return {
                ...raw,
                id: requireSafeId(raw.id),
                name: cleanText(raw.name, 200) || 'حلقة بدون اسم',
                subject: cleanText(raw.subject, 200),
                teacher: cleanText(raw.teacher, 120),
                room: cleanText(raw.room, 200),
                schedule: cleanText(raw.schedule, 200),
                theme: Object.hasOwn(CLASS_THEMES, raw.theme) ? raw.theme : 'indigo',
                icon: /^fa-[a-z0-9-]{1,40}$/.test(raw.icon) ? raw.icon : 'fa-book-open',
                code: cleanText(raw.code, 40),
                cover: ['nebula', 'sunset', 'sage', 'night', 'ocean', 'gold', 'rose', 'mint'].includes(raw.cover) ? raw.cover : '',
                sticker: ['quran', 'mosque', 'crescent', 'lantern', 'book', 'pencil', 'globe', 'star'].includes(raw.sticker) ? raw.sticker : 'quran',
                notes: cleanText(raw.notes, 1000),
                termStart: /^\d{4}-\d{2}-\d{2}$/.test(raw.termStart || '') ? raw.termStart : '',
                termEnd: /^\d{4}-\d{2}-\d{2}$/.test(raw.termEnd || '') ? raw.termEnd : '',
                archived: raw.archived === true,
                deletedAt: /^\d{4}-\d{2}-\d{2}T/.test(raw.deletedAt || '') ? raw.deletedAt.slice(0, 40) : '',
                schedulePlan: cleanPlan(raw.schedulePlan),
                lessonOverrides: cleanOverrides(raw.lessonOverrides),
                lessonNotes: cleanLessonText(raw.lessonNotes),
                lessonTimes: cleanLessonTimes(raw.lessonTimes),
                lessonStudentNotes: cleanLessonText(raw.lessonStudentNotes, true),
                photo: cleanPhoto(raw.photo),
                categories: (Array.isArray(raw.categories) ? raw.categories : []).filter(c => isSafeId(c?.id)).map(c => ({
                    id: c.id,
                    name: cleanText(c.name, 80) || 'فئة',
                    weight: Math.max(0, Math.min(100, Number(c.weight) || 0))
                })),
                students,
                archivedStudents,
                sessions: cleanSessions(raw.sessions),
                attendance,
                grades,
                quranRecords,
                assessments: (Array.isArray(raw.assessments) ? raw.assessments : []).map(a => ({
                    id: requireSafeId(a?.id),
                    title: cleanText(a.title, 200) || 'تقييم',
                    maxScore: Number(a.maxScore) > 0 ? Number(a.maxScore) : 10,
                    date: /^\d{4}-\d{2}-\d{2}$/.test(a.date || '') ? a.date : '',
                    category: isSafeId(a.category) ? a.category : ''
                })),
                behaviorLogs: (Array.isArray(raw.behaviorLogs) ? raw.behaviorLogs : []).map(log => ({
                    id: requireSafeId(log?.id),
                    studentId: requireSafeId(log.studentId),
                    badgeId: cleanText(log.badgeId, 40),
                    label: cleanText(log.label, 120),
                    points: Number.isFinite(Number(log.points)) ? Number(log.points) : 0,
                    type: log.type === 'negative' ? 'negative' : 'positive',
                    date: cleanDate(log.date),
                    note: cleanText(log.note, 1000),
                    lessonKey: LESSON_KEY.test(log.lessonKey || '') ? log.lessonKey : ''
                }))
            };
        }

        /**
         * Validates data from storage, a file or the cloud, and brings old versions up to date.
         * Throws when the data cannot be trusted, so nothing is replaced by mistake.
         */
        // Tanzil Quran Text (Uthmani, Version 1.1), tanzil.net, CC BY 3.0: gzip of the verbatim file, inserted at build time.
        const QURAN_GZ_B64 = "__QURAN_GZ__";
        // Warsh text (Nafi' narration), from athman-quran.pages.dev, used with the owner's permission; same format as the Hafs text.
        const QURAN_WARSH_GZ_B64 = "__QURAN_WARSH_GZ__";

        function quranTypeLabel(log) {
            if (log?.sessionType === 'new') return 'حفظ جديد';
            if (log?.reviewKind === 'far') return 'مراجعة بعيدة';
            if (log?.reviewKind === 'near') return 'مراجعة قريبة';
            return 'مراجعة';
        }

        /** The five sections of a circle, from right to left. */
        const CLASS_ARCHES = [
            { id: 'seating', shortLabel: 'الحضور', tabIcon: 'fa-pearl-users', label: 'الطلاب والحضور', icon: '<g fill="currentColor"><circle cx="24" cy="13" r="7"></circle><circle cx="9.500" cy="18" r="5"></circle><circle cx="38.500" cy="18" r="5"></circle><path d="M12 39V33c0-7 5-11 12-11 5 0 9 2 11 6-5 1-8 5-8 10v1z"></path><path d="M1 37v-4c0-5 3-8 8-8 2 0 3 .4 4 1-2 3-3 5-3 8v3z"></path><path d="M37.500 28a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-1.400 13.400-4-4 2-2 2 2 4.400-4.700 2.100 2z" fill-rule="evenodd"></path></g>' },
            { id: 'recite', shortLabel: 'التسميع', tabIcon: 'fa-pearl-audio-lines', label: 'التسميع', icon: '<g fill="currentColor"><path d="M23 13C18 8 11 6 4 7L2 10v19c8-1 15 1 21 6z"></path><path d="M25 13c5-5 12-7 19-6l2 3v19c-8-1-15 1-21 6z"></path><path d="M10 33l14 6 14-6 3 2-12 6 8 4-3 2-10-5-10 5-3-2 8-4-12-6z"></path></g>' },
            { id: 'behavior', shortLabel: 'السلوك', tabIcon: 'fa-pearl-medal', label: 'تقييم السلوك', icon: '<g fill="currentColor"><path d="M22 41C10 33 3 26 3 17 3 10 8 6 13 6c4 0 7 2 9 6 2-4 5-6 9-6 6 0 10 5 10 11 0 2-.300 3.500-1 5l-5-.500-4.500 8.500-8 2 4 5.500z"></path><path d="M36 25l3.400 6.600 7.300 1.100-5.300 5.200 1.300 7.300L36 41.800l-6.700 3.400 1.300-7.300-5.300-5.200 7.300-1.100z"></path></g>' },
            { id: 'grades', shortLabel: 'الواجبات', tabIcon: 'fa-pearl-clipboard-check', label: 'الواجب والاختبارات', icon: '<g fill="currentColor" fill-rule="evenodd"><path d="M10 3h24c2 0 4 2 4 4v15h-8c-4 0-7 3-7 7v8H11c-1.500 0-2.500 1-2.500 2.200S9.500 41.500 11 41.500h12V45H11c-4 0-7-2-7-6V9c0-3 3-6 6-6zm4 7v7h16v-7z"></path><path d="M30 25h12a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4V29a4 4 0 0 1 4-4zm4.800 12.800h2.600c0-2.600 3.200-2.700 3.200-5.800 0-2.300-1.900-3.900-4.500-3.900-2.700 0-4.600 1.700-4.600 4.300h2.600c0-1.200.800-2 2-2 1.100 0 1.800.700 1.800 1.700 0 1.900-3.100 2-3.100 5.700zM36 43a1.600 1.600 0 1 0 0-3.200 1.600 1.600 0 0 0 0 3.200z"></path></g>' },
            { id: 'reports', shortLabel: 'التقارير', tabIcon: 'fa-pearl-chart-column', label: 'التقارير', icon: '<g fill="currentColor"><rect x="4" y="31" width="7.500" height="13" rx="1"></rect><rect x="15" y="25" width="7.500" height="19" rx="1"></rect><rect x="26" y="28" width="7.500" height="16" rx="1"></rect><rect x="37" y="18" width="7.500" height="26" rx="1"></rect></g><path d="M4 23l14-11 9 6L41 5M33 4.500h9v9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>' }
        ];

        /** Built-in covers a teacher can pick for a circle; each is a small original illustration. */
        /** Stickers: the picture a circle shows on its door and header when it has no photo of its own. */
        const STICKERS = {
            quran: { label: 'المصحف', svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fffaf0"/><circle cx="50" cy="50" r="41" fill="#1d5b57"/><path d="M50 35C40 29 27 29 20 33V71C27 67 40 67 50 73C60 67 73 67 80 71V33C73 29 60 29 50 35Z" fill="#f6ecd2" stroke="#d4a853" stroke-width="2.5"/><path d="M50 35V73" stroke="#b8862f" stroke-width="2"/><path d="M27 44H43M27 52H43M57 44H73M57 52H73" stroke="#c9b27a" stroke-width="2"/></svg>` },
            mosque: { label: 'المسجد', svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fffaf0"/><circle cx="50" cy="50" r="41" fill="#27566e"/><path d="M26 70V52C26 38 36 31 50 31C64 31 74 38 74 52V70Z" fill="#f5d27f"/><circle cx="50" cy="27" r="3" fill="#f5d27f"/><rect x="16" y="46" width="7" height="24" fill="#f5d27f"/><path d="M12.5 46L19.5 36L26.5 46Z" fill="#f5d27f"/><rect x="18" y="70" width="64" height="5" rx="1" fill="#f5d27f"/><path d="M42 70V60C42 55 46 52 50 52C54 52 58 55 58 60V70Z" fill="#27566e"/></svg>` },
            crescent: { label: 'الهلال', svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fffaf0"/><circle cx="50" cy="50" r="41" fill="#2b2f6e"/><circle cx="46" cy="52" r="21" fill="#f5d27f"/><circle cx="56" cy="46" r="18" fill="#2b2f6e"/><polygon points="72.0,22.0 74.0,27.2 79.6,27.5 75.2,31.1 76.7,36.5 72.0,33.4 67.3,36.5 68.8,31.1 64.4,27.5 70.0,27.2" fill="#fff"/></svg>` },
            lantern: { label: 'الفانوس', svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fffaf0"/><circle cx="50" cy="50" r="41" fill="#7a4a1f"/><path d="M50 20V30" stroke="#d4a853" stroke-width="2.5"/><path d="M37 36H63L58 29H42Z" fill="#d4a853"/><path d="M40 36H60L65 62H35Z" fill="#f5d27f" stroke="#b8862f" stroke-width="2"/><circle cx="50" cy="49" r="8" fill="#fff3c4"/><path d="M36 62H64L59 70H41Z" fill="#d4a853"/></svg>` },
            book: { label: 'كتاب تعليمي', svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fffaf0"/><circle cx="50" cy="50" r="41" fill="#c2552f"/><rect x="28" y="26" width="44" height="50" rx="4" fill="#fff7e6" stroke="#7a3b1f" stroke-width="2"/><rect x="24" y="26" width="9" height="50" rx="2" fill="#7a3b1f"/><rect x="40" y="38" width="22" height="4" rx="2" fill="#c2552f"/><rect x="40" y="48" width="22" height="4" rx="2" fill="#c2552f"/><rect x="40" y="58" width="14" height="4" rx="2" fill="#c2552f"/></svg>` },
            pencil: { label: 'القلم والدفتر', svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fffaf0"/><circle cx="50" cy="50" r="41" fill="#2f6f8f"/><g transform="rotate(-45 50 50)"><rect x="42" y="18" width="16" height="50" fill="#f5b82e"/><rect x="42" y="18" width="16" height="7" fill="#e0796b"/><rect x="42" y="58" width="16" height="4" fill="#c9d3d8"/><polygon points="42,68 58,68 50,82" fill="#f2d7b0"/><polygon points="47,76 53,76 50,82" fill="#4a3426"/></g></svg>` },
            globe: { label: 'الأرض', svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fffaf0"/><circle cx="50" cy="50" r="41" fill="#1f6f9a"/><circle cx="50" cy="50" r="25" fill="#3fa34d"/><path d="M38 36C44 33 48 40 44 46C40 52 34 50 32 56C30 62 38 66 40 70C36 66 30 60 30 52C30 44 34 38 38 36Z" fill="#a9d18e"/><path d="M58 40C64 38 70 44 66 50C62 56 68 60 70 64C66 66 60 62 58 56C56 50 54 44 58 40Z" fill="#a9d18e"/><ellipse cx="50" cy="50" rx="10" ry="25" fill="none" stroke="#dff3ff" stroke-width="1.5"/></svg>` },
            star: { label: 'النجمة', svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fffaf0"/><circle cx="50" cy="50" r="41" fill="#b23a4b"/><polygon points="50.0,26.0 56.5,43.1 74.7,44.0 60.5,55.4 65.3,73.0 50.0,63.0 34.7,73.0 39.5,55.4 25.3,44.0 43.5,43.1" fill="#f5d27f" stroke="#b8862f" stroke-width="2"/></svg>` },
        };

        /** Letter cards for the letters tool: a letter with a few common words that begin with it. */
        const LETTER_CARDS = [
            { letter: 'ب', words: ['بيت', 'بحر', 'بطة'] },
            { letter: 'ت', words: ['تفاحة', 'تمر', 'توت'] },
            { letter: 'ج', words: ['جبل', 'جمل', 'جزر'] },
            { letter: 'ح', words: ['حصان', 'حليب', 'حديقة'] },
            { letter: 'خ', words: ['خيمة', 'خبز', 'خروف'] },
            { letter: 'د', words: ['دجاجة', 'دفتر', 'دب'] },
            { letter: 'ر', words: ['رمان', 'ريح', 'روبوت'] },
            { letter: 'س', words: ['سمكة', 'سيارة', 'سحاب'] },
            { letter: 'ش', words: ['شمس', 'شجرة', 'شاي'] },
            { letter: 'ص', words: ['صقر', 'صابون', 'صندوق'] }
        ];

        const CIRCLE_COVERS = {
            nebula: { label: 'سديم', svg: `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a0b3d"/><stop offset="0.55" stop-color="#2a0f4f"/><stop offset="1" stop-color="#0a1d3a"/></linearGradient><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.011 0.02" numOctaves="4" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 0.95  0 0 0 0 0.45  0 0 0 0 0.85  0 0 0 2.4 -0.9"/></filter><filter id="t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="3" seed="21"/><feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.75  0 0 0 0 0.95  0 0 0 2.2 -0.8"/></filter></defs><rect width="200" height="120" fill="url(#g)"/><rect width="200" height="120" filter="url(#t)" opacity=".8"/><rect width="200" height="120" filter="url(#n)" opacity=".75"/><circle cx="90.5" cy="67.2" r="1.04" fill="#fff" opacity="0.73"/><circle cx="101.6" cy="70.5" r="0.45" fill="#fff" opacity="0.76"/><circle cx="126.0" cy="95.2" r="0.38" fill="#fff" opacity="0.65"/><circle cx="18.1" cy="97.2" r="0.85" fill="#fff" opacity="0.52"/><circle cx="196.4" cy="115.8" r="0.82" fill="#fff" opacity="0.81"/><circle cx="31.5" cy="1.8" r="0.72" fill="#fff" opacity="0.53"/><circle cx="38.0" cy="29.0" r="0.32" fill="#fff" opacity="0.73"/><circle cx="88.1" cy="101.1" r="0.72" fill="#fff" opacity="0.82"/><circle cx="100.0" cy="79.5" r="0.67" fill="#fff" opacity="0.64"/><circle cx="199.5" cy="119.5" r="0.97" fill="#fff" opacity="0.85"/><circle cx="63.1" cy="27.6" r="0.53" fill="#fff" opacity="0.54"/><circle cx="153.3" cy="48.0" r="0.98" fill="#fff" opacity="0.69"/><circle cx="191.6" cy="101.7" r="0.30" fill="#fff" opacity="0.60"/><circle cx="182.1" cy="56.4" r="1.08" fill="#fff" opacity="0.70"/><circle cx="14.6" cy="75.5" r="0.92" fill="#fff" opacity="0.63"/><circle cx="17.4" cy="39.9" r="1.07" fill="#fff" opacity="0.88"/><circle cx="23.6" cy="29.6" r="0.38" fill="#fff" opacity="0.53"/><circle cx="159.4" cy="21.3" r="0.75" fill="#fff" opacity="0.72"/><circle cx="38.1" cy="87.8" r="0.40" fill="#fff" opacity="0.82"/><circle cx="23.3" cy="50.5" r="0.47" fill="#fff" opacity="0.63"/><circle cx="194.2" cy="96.4" r="0.54" fill="#fff" opacity="0.94"/><circle cx="42.1" cy="47.3" r="0.98" fill="#fff" opacity="0.82"/><circle cx="20.1" cy="118.7" r="0.47" fill="#fff" opacity="0.63"/><circle cx="154.5" cy="39.5" r="0.54" fill="#fff" opacity="0.54"/><circle cx="18.0" cy="69.9" r="0.49" fill="#fff" opacity="0.80"/><circle cx="74.3" cy="54.4" r="1.07" fill="#fff" opacity="0.74"/><circle cx="114.9" cy="104.0" r="0.45" fill="#fff" opacity="0.58"/><circle cx="181.7" cy="98.1" r="0.50" fill="#fff" opacity="0.59"/><circle cx="147.9" cy="112.8" r="0.46" fill="#fff" opacity="0.98"/><circle cx="176.4" cy="72.4" r="0.64" fill="#fff" opacity="0.55"/><circle cx="7.7" cy="115.5" r="0.49" fill="#fff" opacity="0.85"/><circle cx="51.4" cy="98.8" r="0.78" fill="#fff" opacity="0.65"/><circle cx="35.1" cy="86.4" r="0.36" fill="#fff" opacity="0.61"/><circle cx="111.9" cy="102.3" r="0.79" fill="#fff" opacity="0.64"/><circle cx="183.5" cy="24.5" r="0.31" fill="#fff" opacity="0.63"/><circle cx="89.1" cy="7.3" r="0.44" fill="#fff" opacity="0.68"/><circle cx="114.4" cy="15.8" r="0.59" fill="#fff" opacity="0.95"/><circle cx="196.1" cy="78.8" r="0.85" fill="#fff" opacity="0.79"/><circle cx="28.1" cy="4.2" r="0.31" fill="#fff" opacity="0.96"/><circle cx="140.2" cy="115.5" r="0.32" fill="#fff" opacity="0.82"/><circle cx="96.4" cy="87.7" r="0.56" fill="#fff" opacity="1.00"/><circle cx="15.1" cy="65.5" r="0.89" fill="#fff" opacity="0.95"/><circle cx="147.4" cy="84.4" r="0.93" fill="#fff" opacity="0.96"/><circle cx="70.4" cy="82.2" r="1.02" fill="#fff" opacity="0.94"/><circle cx="83.4" cy="94.9" r="0.99" fill="#fff" opacity="0.79"/><circle cx="125.0" cy="45.9" r="0.77" fill="#fff" opacity="0.80"/><circle cx="16.0" cy="76.7" r="1.09" fill="#fff" opacity="0.94"/><circle cx="145.6" cy="46.6" r="0.89" fill="#fff" opacity="0.79"/><circle cx="88.1" cy="100.6" r="0.37" fill="#fff" opacity="0.88"/><circle cx="6.0" cy="72.2" r="0.68" fill="#fff" opacity="0.62"/><circle cx="139.7" cy="59.7" r="0.79" fill="#fff" opacity="0.96"/><circle cx="51.2" cy="1.4" r="0.54" fill="#fff" opacity="0.84"/><circle cx="40.5" cy="20.4" r="1.02" fill="#fff" opacity="0.83"/><circle cx="88.4" cy="107.0" r="0.56" fill="#fff" opacity="0.83"/><circle cx="39.7" cy="51.7" r="0.94" fill="#fff" opacity="0.96"/><circle cx="176.1" cy="46.1" r="0.77" fill="#fff" opacity="0.66"/><circle cx="27.2" cy="59.6" r="0.97" fill="#fff" opacity="0.92"/><circle cx="142.2" cy="114.0" r="0.52" fill="#fff" opacity="0.58"/><circle cx="90.1" cy="33.0" r="0.47" fill="#fff" opacity="0.71"/><circle cx="125.1" cy="59.3" r="0.55" fill="#fff" opacity="0.92"/><circle cx="196.4" cy="54.3" r="0.36" fill="#fff" opacity="0.52"/><circle cx="174.6" cy="5.0" r="0.87" fill="#fff" opacity="0.79"/><circle cx="61.8" cy="95.0" r="0.32" fill="#fff" opacity="0.57"/><circle cx="91.0" cy="3.0" r="0.96" fill="#fff" opacity="0.62"/><circle cx="28.2" cy="5.6" r="0.80" fill="#fff" opacity="0.72"/><circle cx="126.0" cy="78.6" r="0.95" fill="#fff" opacity="0.98"/><circle cx="136.9" cy="23.9" r="0.68" fill="#fff" opacity="0.59"/><circle cx="2.2" cy="56.7" r="0.87" fill="#fff" opacity="0.59"/><circle cx="54.5" cy="41.5" r="0.86" fill="#fff" opacity="0.76"/><circle cx="122.9" cy="90.7" r="0.61" fill="#fff" opacity="0.90"/>` },
            sunset: { label: 'أحمر وبرتقالي', svg: `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e1426"/><stop offset="0.5" stop-color="#d8402f"/><stop offset="0.8" stop-color="#f08a3a"/><stop offset="1" stop-color="#f8c066"/></linearGradient><radialGradient id="s" cx=".5" cy=".78" r=".45"><stop offset="0" stop-color="#fff0b0" stop-opacity=".85"/><stop offset="1" stop-color="#fff0b0" stop-opacity="0"/></radialGradient></defs><rect width="200" height="120" fill="url(#g)"/><rect width="200" height="120" fill="url(#s)"/>` },
            sage: { label: 'أخضر وبيج', svg: `<defs><linearGradient id="g" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#1f5c4e"/><stop offset="0.5" stop-color="#6d9c86"/><stop offset="1" stop-color="#eadfc4"/></linearGradient><radialGradient id="s" cx=".8" cy=".2" r=".5"><stop offset="0" stop-color="#fff8e6" stop-opacity=".55"/><stop offset="1" stop-color="#fff8e6" stop-opacity="0"/></radialGradient></defs><rect width="200" height="120" fill="url(#g)"/><rect width="200" height="120" fill="url(#s)"/>` },
            night: { label: 'ليلي', svg: `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a1c"/><stop offset="1" stop-color="#1b2c58"/></linearGradient></defs><rect width="200" height="120" fill="url(#g)"/><circle cx="181.2" cy="10.5" r="1.42" fill="#fff" opacity="0.86"/><circle cx="26.0" cy="54.4" r="1.05" fill="#fff" opacity="0.95"/><circle cx="75.4" cy="68.3" r="1.36" fill="#fff" opacity="0.90"/><circle cx="188.9" cy="55.6" r="1.08" fill="#fff" opacity="0.60"/><circle cx="144.4" cy="98.2" r="1.07" fill="#fff" opacity="0.86"/><circle cx="42.7" cy="108.0" r="1.48" fill="#fff" opacity="0.99"/><circle cx="107.4" cy="94.9" r="0.68" fill="#fff" opacity="0.95"/><circle cx="171.2" cy="41.8" r="0.40" fill="#fff" opacity="0.72"/><circle cx="110.1" cy="92.2" r="0.88" fill="#fff" opacity="0.51"/><circle cx="161.8" cy="7.7" r="1.26" fill="#fff" opacity="0.59"/><circle cx="67.0" cy="94.5" r="0.47" fill="#fff" opacity="0.57"/><circle cx="103.3" cy="86.8" r="1.31" fill="#fff" opacity="0.84"/><circle cx="189.1" cy="59.1" r="1.44" fill="#fff" opacity="0.54"/><circle cx="44.3" cy="63.2" r="0.65" fill="#fff" opacity="0.86"/><circle cx="127.8" cy="62.7" r="1.31" fill="#fff" opacity="0.78"/><circle cx="62.3" cy="45.7" r="1.31" fill="#fff" opacity="0.95"/><circle cx="41.6" cy="102.1" r="1.46" fill="#fff" opacity="0.76"/><circle cx="114.6" cy="24.1" r="0.94" fill="#fff" opacity="0.75"/><circle cx="121.0" cy="3.3" r="1.46" fill="#fff" opacity="0.76"/><circle cx="80.1" cy="96.1" r="0.98" fill="#fff" opacity="0.75"/><circle cx="138.2" cy="7.9" r="0.95" fill="#fff" opacity="0.71"/><circle cx="191.4" cy="110.8" r="0.62" fill="#fff" opacity="0.74"/><circle cx="25.4" cy="52.0" r="1.28" fill="#fff" opacity="0.95"/><circle cx="95.3" cy="38.1" r="0.53" fill="#fff" opacity="0.81"/><circle cx="185.1" cy="15.5" r="1.24" fill="#fff" opacity="0.51"/><circle cx="38.8" cy="27.3" r="1.12" fill="#fff" opacity="0.66"/><circle cx="71.1" cy="74.4" r="0.43" fill="#fff" opacity="0.87"/><circle cx="24.6" cy="61.3" r="0.60" fill="#fff" opacity="0.60"/><circle cx="106.1" cy="52.4" r="0.75" fill="#fff" opacity="0.71"/><circle cx="105.9" cy="19.2" r="0.55" fill="#fff" opacity="0.82"/><circle cx="127.7" cy="63.6" r="1.32" fill="#fff" opacity="0.81"/><circle cx="171.4" cy="27.9" r="1.19" fill="#fff" opacity="0.91"/><circle cx="180.5" cy="37.9" r="0.68" fill="#fff" opacity="0.96"/><circle cx="43.6" cy="119.8" r="1.37" fill="#fff" opacity="0.57"/><circle cx="47.9" cy="87.2" r="0.61" fill="#fff" opacity="0.55"/><circle cx="166.4" cy="50.6" r="1.25" fill="#fff" opacity="0.56"/><circle cx="80.6" cy="82.2" r="0.32" fill="#fff" opacity="0.60"/><circle cx="136.5" cy="109.4" r="1.46" fill="#fff" opacity="0.56"/><circle cx="101.1" cy="91.0" r="0.90" fill="#fff" opacity="0.84"/><circle cx="37.8" cy="8.5" r="0.43" fill="#fff" opacity="0.52"/><circle cx="110.3" cy="61.8" r="0.98" fill="#fff" opacity="0.57"/><circle cx="36.9" cy="24.5" r="1.31" fill="#fff" opacity="1.00"/><circle cx="185.4" cy="11.4" r="0.37" fill="#fff" opacity="0.98"/><circle cx="92.4" cy="91.8" r="0.69" fill="#fff" opacity="0.73"/><circle cx="103.1" cy="51.6" r="1.02" fill="#fff" opacity="0.51"/><circle cx="140.2" cy="101.3" r="0.52" fill="#fff" opacity="0.73"/><circle cx="147.9" cy="48.6" r="0.53" fill="#fff" opacity="0.58"/><circle cx="102.5" cy="1.9" r="1.37" fill="#fff" opacity="0.90"/><circle cx="140.9" cy="103.3" r="1.06" fill="#fff" opacity="0.70"/><circle cx="119.9" cy="60.5" r="1.48" fill="#fff" opacity="0.90"/><circle cx="51.7" cy="109.4" r="1.19" fill="#fff" opacity="0.89"/><circle cx="162.9" cy="48.7" r="1.38" fill="#fff" opacity="0.94"/><circle cx="139.0" cy="92.1" r="1.22" fill="#fff" opacity="0.70"/><circle cx="144.5" cy="8.5" r="0.71" fill="#fff" opacity="0.73"/><circle cx="2.1" cy="42.7" r="1.07" fill="#fff" opacity="0.81"/><circle cx="46.4" cy="113.4" r="1.10" fill="#fff" opacity="0.67"/><circle cx="132.0" cy="68.3" r="0.94" fill="#fff" opacity="0.69"/><circle cx="200.0" cy="77.1" r="1.14" fill="#fff" opacity="0.88"/><circle cx="196.0" cy="2.7" r="1.04" fill="#fff" opacity="0.87"/><circle cx="51.3" cy="48.2" r="0.36" fill="#fff" opacity="0.60"/><circle cx="75.1" cy="11.8" r="0.60" fill="#fff" opacity="0.95"/><circle cx="110.0" cy="60.9" r="1.46" fill="#fff" opacity="0.78"/><circle cx="199.0" cy="76.6" r="1.27" fill="#fff" opacity="0.54"/><circle cx="119.5" cy="91.1" r="0.35" fill="#fff" opacity="0.97"/><circle cx="32.0" cy="56.6" r="0.50" fill="#fff" opacity="0.75"/><circle cx="122.2" cy="7.0" r="1.43" fill="#fff" opacity="0.71"/><circle cx="105.4" cy="71.7" r="0.74" fill="#fff" opacity="0.64"/><circle cx="131.0" cy="67.3" r="0.64" fill="#fff" opacity="0.86"/><circle cx="59.2" cy="1.7" r="0.59" fill="#fff" opacity="0.52"/><circle cx="31.3" cy="90.6" r="0.77" fill="#fff" opacity="0.95"/><circle cx="149.7" cy="6.0" r="1.49" fill="#fff" opacity="0.97"/><circle cx="14.7" cy="108.7" r="0.82" fill="#fff" opacity="0.74"/><circle cx="194.6" cy="29.2" r="0.93" fill="#fff" opacity="0.97"/><circle cx="144.5" cy="56.2" r="1.47" fill="#fff" opacity="0.91"/><circle cx="120.7" cy="13.8" r="1.05" fill="#fff" opacity="0.73"/><circle cx="40.7" cy="6.2" r="0.93" fill="#fff" opacity="0.56"/><circle cx="88.6" cy="80.1" r="0.85" fill="#fff" opacity="0.63"/><circle cx="116.4" cy="50.3" r="1.23" fill="#fff" opacity="0.77"/><circle cx="199.5" cy="114.3" r="1.18" fill="#fff" opacity="0.62"/><circle cx="22.8" cy="107.1" r="1.24" fill="#fff" opacity="0.81"/><circle cx="71.8" cy="32.6" r="1.12" fill="#fff" opacity="0.78"/><circle cx="118.3" cy="76.0" r="1.20" fill="#fff" opacity="0.59"/><circle cx="49.8" cy="117.6" r="1.40" fill="#fff" opacity="0.94"/><circle cx="7.9" cy="7.3" r="0.63" fill="#fff" opacity="0.71"/><circle cx="124.7" cy="12.3" r="0.95" fill="#fff" opacity="0.54"/><circle cx="17.3" cy="81.2" r="0.96" fill="#fff" opacity="0.82"/><circle cx="74.6" cy="57.4" r="0.55" fill="#fff" opacity="0.67"/><circle cx="149.0" cy="100.6" r="0.39" fill="#fff" opacity="0.56"/><circle cx="161.8" cy="74.8" r="1.22" fill="#fff" opacity="0.61"/><circle cx="84.9" cy="31.0" r="1.27" fill="#fff" opacity="0.68"/><circle cx="160" cy="34" r="13" fill="#f5d27f"/><circle cx="166" cy="30" r="11" fill="#14244a"/>` },
            ocean: { label: 'محيط', svg: `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2f4f"/><stop offset="0.5" stop-color="#2a8aa6"/><stop offset="1" stop-color="#d2ece8"/></linearGradient></defs><rect width="200" height="120" fill="url(#g)"/><path d="M0 84Q50 70 100 84T200 84V120H0Z" fill="#ffffff" opacity=".12"/><path d="M0 98Q50 86 100 98T200 98V120H0Z" fill="#ffffff" opacity=".1"/>` },
            gold: { label: 'ذهبي', svg: `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5c3316"/><stop offset="0.45" stop-color="#d69a3e"/><stop offset="1" stop-color="#f7e7bf"/></linearGradient></defs><rect width="200" height="120" fill="url(#g)"/><path d="M0 92Q60 74 120 92T200 88V120H0Z" fill="#7a4a1f" opacity=".25"/>` },
            rose: { label: 'وردي وبنفسجي', svg: `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f1a58"/><stop offset="0.5" stop-color="#b84f86"/><stop offset="1" stop-color="#f4bfcf"/></linearGradient></defs><rect width="200" height="120" fill="url(#g)"/><circle cx="130.7" cy="118.7" r="0.50" fill="#ffe6f0" opacity="0.77"/><circle cx="149.2" cy="110.5" r="0.56" fill="#ffe6f0" opacity="0.68"/><circle cx="19.4" cy="105.0" r="0.35" fill="#ffe6f0" opacity="0.54"/><circle cx="112.8" cy="58.2" r="0.71" fill="#ffe6f0" opacity="0.65"/><circle cx="155.1" cy="9.1" r="0.43" fill="#ffe6f0" opacity="0.83"/><circle cx="16.3" cy="36.5" r="0.73" fill="#ffe6f0" opacity="0.85"/><circle cx="56.6" cy="17.2" r="0.51" fill="#ffe6f0" opacity="0.86"/><circle cx="73.3" cy="14.1" r="0.73" fill="#ffe6f0" opacity="0.78"/><circle cx="183.7" cy="112.8" r="0.85" fill="#ffe6f0" opacity="0.72"/><circle cx="160.6" cy="36.6" r="0.49" fill="#ffe6f0" opacity="0.70"/><circle cx="186.9" cy="107.4" r="0.45" fill="#ffe6f0" opacity="0.68"/><circle cx="73.1" cy="43.6" r="0.54" fill="#ffe6f0" opacity="0.69"/><circle cx="39.0" cy="67.7" r="0.78" fill="#ffe6f0" opacity="0.77"/><circle cx="167.3" cy="67.5" r="0.41" fill="#ffe6f0" opacity="0.88"/><circle cx="176.2" cy="33.8" r="0.31" fill="#ffe6f0" opacity="0.76"/><circle cx="108.8" cy="68.1" r="0.88" fill="#ffe6f0" opacity="0.83"/><circle cx="160.9" cy="7.7" r="0.63" fill="#ffe6f0" opacity="0.89"/><circle cx="16.8" cy="9.8" r="0.74" fill="#ffe6f0" opacity="0.95"/>` },
            mint: { label: 'نعناعي', svg: `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d5f5a"/><stop offset="0.55" stop-color="#7cc9b0"/><stop offset="1" stop-color="#f3faf5"/></linearGradient></defs><rect width="200" height="120" fill="url(#g)"/>` },
        };

        const BEHAVIOR_ICONS = ['fa-hand-sparkles', 'fa-thumbs-up', 'fa-handshake-angle', 'fa-book-open-reader', 'fa-lightbulb', 'fa-star', 'fa-clock', 'fa-broom', 'fa-comment-slash', 'fa-book-skull', 'fa-file-circle-xmark', 'fa-triangle-exclamation', 'fa-mobile-screen', 'fa-face-frown'];
        const BEHAVIOR_ICON_NAMES = {
            'fa-hand-sparkles': '✋', 'fa-thumbs-up': '👍', 'fa-handshake-angle': '🤝', 'fa-book-open-reader': '📖', 'fa-lightbulb': '💡',
            'fa-star': '⭐', 'fa-clock': '⏰', 'fa-broom': '🧹', 'fa-comment-slash': '🤐', 'fa-book-skull': '🎒', 'fa-file-circle-xmark': '📄',
            'fa-triangle-exclamation': '⚠️', 'fa-mobile-screen': '📱', 'fa-face-frown': '☹️'
        };
        const DEFAULT_ATTENDANCE_TYPES = [
            { id: 'present', label: 'حاضر', color: '#2f8a5e', countsAs: 'present' },
            { id: 'absent', label: 'غائب', color: '#b0424f', countsAs: 'absent' },
            { id: 'late', label: 'متأخر', color: '#c28a2c', countsAs: 'late' },
            { id: 'excused', label: 'مستأذن', color: '#4d8aaa', countsAs: 'excused' },
            { id: 'left_early', label: 'انصرف مبكرًا', color: '#7a5c7e', countsAs: 'late' }
        ];
        const DEFAULT_GRADE_LEVELS = [
            { label: 'ممتاز', min: 90 }, { label: 'جيد جداً', min: 80 }, { label: 'جيد', min: 70 },
            { label: 'مقبول', min: 60 }, { label: 'يحتاج متابعة', min: 0 }
        ];

        /**
         * Dates: stored as YYYY-MM-DD, always shown as DD/MM/YYYY so day and month never swap.
         */
        const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
        const LESSON_KEY = /^\d{4}-\d{2}-\d{2}(~\d{1,2})?$/;

        function isoToDate(iso) {
            const [y, m, d] = String(iso).split('-').map(Number);
            return new Date(y, (m || 1) - 1, d || 1);
        }

        function dateToIso(date) {
            return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
        }

        function fmtDate(iso) {
            if (!ISO_DATE.test(String(iso || '').slice(0, 10))) return '';
            const [y, m, d] = String(iso).slice(0, 10).split('-');
            return `${d}/${m}/${y}`;
        }

        /** Reads DD/MM/YYYY (also with - or .) or YYYY-MM-DD, and rejects dates that do not exist. */
        function parseDMY(text) {
            const value = String(text || '').trim().replace(/[‎‏⁦-⁩]/g, '')
                .replace(/[٠-٩]/g, ch => String('٠١٢٣٤٥٦٧٨٩'.indexOf(ch)));
            let y;
            let m;
            let d;
            let match = value.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
            if (match) [, y, m, d] = match.map(Number);
            else {
                match = value.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
                if (!match) return null;
                [, d, m, y] = match.map(Number);
            }
            const date = new Date(y, m - 1, d);
            if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
            return dateToIso(date);
        }

        function weekdayName(iso) {
            return ISO_DATE.test(iso) ? WEEK_DAYS[isoToDate(iso).getDay()] : '';
        }

        /** When each session really started and ended, and how long its timer ran. */
        function cleanLessonTimes(raw) {
            const time = t => (/^([01]\d|2[0-3]):[0-5]\d$/.test(t || '') ? t : '');
            const out = {};
            Object.entries(raw && typeof raw === 'object' ? raw : {}).forEach(([key, t]) => {
                if (LESSON_KEY.test(key) && time(t?.start)) out[key] = { start: t.start, end: time(t.end), ms: cleanInt(t.ms, 0) };
            });
            return out;
        }

        function lessonKeyOf(iso, index) {
            return index > 1 ? `${iso}~${index}` : iso;
        }

        /** Excel stores dates as days since 1899-12-30. */
        function excelSerialToIso(serial) {
            if (!Number.isFinite(serial) || serial < 1 || serial > 80000) return null;
            const date = new Date(Date.UTC(1899, 11, 30) + Math.round(serial) * 86400000);
            return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
        }

        function normalizeName(name) {
            return String(name || '').trim().replace(/\s+/g, ' ').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase();
        }

        const IMPORT_FIELDS = [
            { key: 'name', label: 'اسم الطالب', words: ['اسم', 'name', 'الطالب'] },
            { key: 'studentNumber', label: 'رقم الطالب', words: ['رقم الطالب', 'الرقم', 'id', 'number'] },
            { key: 'guardianPhone', label: 'جوال ولي الأمر', words: ['جوال ولي', 'هاتف ولي', 'parent phone', 'guardian', 'جوال', 'هاتف', 'phone', 'mobile'] },
            { key: 'parentName', label: 'اسم ولي الأمر', words: ['ولي الأمر', 'اسم الأب', 'parent name', 'father'] },
            { key: 'email', label: 'بريد الطالب', words: ['بريد الطالب', 'email', 'mail', 'بريد'] },
            { key: 'parentEmail', label: 'بريد ولي الأمر', words: ['بريد ولي', 'parent email'] },
            { key: 'gender', label: 'الجنس', words: ['الجنس', 'gender', 'sex'] },
            { key: 'birthDate', label: 'تاريخ الميلاد', words: ['الميلاد', 'birth', 'dob'] },
            { key: 'notes', label: 'ملاحظات', words: ['ملاحظ', 'note'] }
        ];

        function cleanPlan(raw) {
            const time = /^\d{2}:\d{2}$/;
            const m = raw?.monthly || {};
            const start = time.test(m.start) ? m.start : '16:00';
            const days = [...new Set((Array.isArray(m.days) ? m.days : [1]).map(Number).filter(d => Number.isInteger(d) && d >= 1 && d <= 31))].sort((a, b) => a - b);
            const weeks = [...new Set((Array.isArray(m.weeks) ? m.weeks : [1]).map(Number).filter(w => [1, 2, 3, 4, 5, -1].includes(w)))];
            const weekday = Number(m.weekday);
            return {
                type: raw?.type === 'monthly' ? 'monthly' : 'weekly',
                startDate: ISO_DATE.test(raw?.startDate || '') ? raw.startDate : '',
                monthly: {
                    mode: m.mode === 'weekday' ? 'weekday' : 'dates',
                    days: days.length ? days : [1],
                    weekday: Number.isInteger(weekday) && weekday >= 0 && weekday <= 6 ? weekday : 5,
                    weeks: weeks.length ? weeks : [1],
                    start,
                    end: time.test(m.end) && m.end > start ? m.end : `${String(Math.min(23, Number(start.slice(0, 2)) + 1)).padStart(2, '0')}:${start.slice(3)}`
                }
            };
        }

        function cleanOverrides(raw) {
            const out = {};
            Object.entries(raw || {}).forEach(([key, value]) => {
                if (!/^\d{4}-\d{2}-\d{2}@\d{2}:\d{2}$/.test(key) || !value) return;
                if (value.cancelled) out[key] = { cancelled: true };
                else if (ISO_DATE.test(value.date || '') && /^\d{2}:\d{2}$/.test(value.start || '') && /^\d{2}:\d{2}$/.test(value.end || '') && value.start < value.end) {
                    out[key] = { date: value.date, start: value.start, end: value.end };
                }
            });
            return out;
        }

        function cleanLessonText(raw, nested = false) {
            const out = {};
            Object.entries(raw || {}).forEach(([key, value]) => {
                if (!LESSON_KEY.test(key)) return;
                if (nested) {
                    const inner = {};
                    Object.entries(value || {}).forEach(([id, text]) => { if (isSafeId(id) && text) inner[id] = cleanText(text, 500); });
                    if (Object.keys(inner).length) out[key] = inner;
                } else if (value) out[key] = cleanText(value, 2000);
            });
            return out;
        }

        /** Reads the first sheet of an .xlsx file (a zip of XML files) without any library. */
        async function readXlsxRows(buffer) {
            if (typeof DecompressionStream === 'undefined') throw new Error('no-decompress');
            const bytes = new Uint8Array(buffer);
            const view = new DataView(buffer);
            let eocd = -1;
            for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
                if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
            }
            if (eocd < 0) throw new Error('not-zip');
            const decoder = new TextDecoder();
            const entries = {};
            let ptr = view.getUint32(eocd + 16, true);
            for (let n = view.getUint16(eocd + 10, true); n > 0; n--) {
                if (view.getUint32(ptr, true) !== 0x02014b50) throw new Error('bad-zip');
                const nameLen = view.getUint16(ptr + 28, true);
                const name = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
                entries[name] = { method: view.getUint16(ptr + 10, true), size: view.getUint32(ptr + 20, true), offset: view.getUint32(ptr + 42, true) };
                ptr += 46 + nameLen + view.getUint16(ptr + 30, true) + view.getUint16(ptr + 32, true);
            }
            const read = async name => {
                const e = entries[name];
                if (!e) return null;
                const start = e.offset + 30 + view.getUint16(e.offset + 26, true) + view.getUint16(e.offset + 28, true);
                const data = bytes.subarray(start, start + e.size);
                if (e.method === 0) return decoder.decode(data);
                if (e.method !== 8) throw new Error('bad-zip');
                return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
            };
            const xml = text => new DOMParser().parseFromString(text, 'application/xml');
            const shared = [];
            const sst = await read('xl/sharedStrings.xml');
            if (sst) [...xml(sst).getElementsByTagName('si')].forEach(si => shared.push([...si.getElementsByTagName('t')].map(t => t.textContent).join('')));

            let sheetPath = 'xl/worksheets/sheet1.xml';
            const workbook = await read('xl/workbook.xml');
            const rels = await read('xl/_rels/workbook.xml.rels');
            if (workbook && rels) {
                const first = xml(workbook).getElementsByTagName('sheet')[0];
                const rid = first?.getAttribute('r:id');
                const rel = [...xml(rels).getElementsByTagName('Relationship')].find(r => r.getAttribute('Id') === rid);
                const target = rel?.getAttribute('Target');
                if (target) sheetPath = target.startsWith('/') ? target.slice(1) : `xl/${target.replace(/^\.\//, '')}`;
            }
            const sheet = await read(sheetPath);
            if (!sheet) throw new Error('no-sheet');
            const colIndex = ref => [...ref.replace(/\d+/g, '')].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
            const rows = [];
            [...xml(sheet).getElementsByTagName('row')].forEach(row => {
                const cells = [];
                [...row.getElementsByTagName('c')].forEach((cell, i) => {
                    const ref = cell.getAttribute('r');
                    const col = ref ? colIndex(ref) : i;
                    const type = cell.getAttribute('t');
                    const v = cell.getElementsByTagName('v')[0]?.textContent ?? '';
                    let value = v;
                    if (type === 's') value = shared[Number(v)] ?? '';
                    else if (type === 'inlineStr') value = [...cell.getElementsByTagName('t')].map(t => t.textContent).join('');
                    cells[col] = value;
                });
                if (cells.some(c => String(c ?? '').trim())) rows.push(Array.from(cells, c => c ?? ''));
            });
            return rows;
        }

        function cleanSettings(raw) {
            const list = (value, fallback) => (Array.isArray(value) && value.length ? value : fallback);
            const color = c => (/^#[0-9a-f]{6}$/i.test(c) ? c : '#7c7f7a');
            const meanings = ['present', 'absent', 'late', 'excused'];
            const attendanceTypes = list(raw?.attendanceTypes, DEFAULT_ATTENDANCE_TYPES).filter(t => isSafeId(t?.id)).map(t => ({
                id: t.id,
                label: cleanText(t.label, 40) || 'نوع',
                color: color(t.color),
                countsAs: meanings.includes(t.countsAs) ? t.countsAs : 'present'
            }));
            const behaviorTypes = list(raw?.behaviorTypes, BEHAVIOR_BADGES).filter(t => isSafeId(t?.id)).map(t => {
                const points = Math.max(-10, Math.min(10, Math.round(Number(t.points)) || 0));
                return {
                    id: t.id,
                    label: cleanText(t.label, 60) || 'سلوك',
                    points,
                    type: points < 0 ? 'negative' : 'positive',
                    icon: BEHAVIOR_ICONS.includes(t.icon) ? t.icon : 'fa-star'
                };
            });
            const gradeLevels = list(raw?.gradeLevels, DEFAULT_GRADE_LEVELS).map(l => ({
                label: cleanText(l?.label, 30) || '—',
                min: Math.max(0, Math.min(100, Number(l?.min) || 0))
            }));
            const studentFields = (Array.isArray(raw?.studentFields) ? raw.studentFields : []).filter(f => isSafeId(f?.id)).map(f => ({
                id: f.id,
                label: cleanText(f.label, 60) || 'حقل'
            }));
            return {
                attendanceTypes: attendanceTypes.length ? attendanceTypes : DEFAULT_ATTENDANCE_TYPES.map(t => ({ ...t })),
                behaviorTypes: behaviorTypes.length ? behaviorTypes : BEHAVIOR_BADGES.map(t => ({ ...t })),
                gradeLevels,
                studentFields,
                centerName: cleanText(raw?.centerName, 40).trim(),
                passcodeHash: /^[a-z0-9]{8,80}$/.test(raw?.passcodeHash || '') ? raw.passcodeHash : ''
            };
        }

        const cleanPhoto = value => (typeof value === 'string' && value.length < 40000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(value) ? value : '');

        function sanitizeData(raw) {
            if (!raw || !Array.isArray(raw.classes)) throw new Error('بنية البيانات غير صالحة');
            return {
                ...raw,
                schemaVersion: SCHEMA_VERSION,
                lastUpdated: cleanText(raw.lastUpdated, 40),
                settings: cleanSettings(raw.settings),
                classes: raw.classes.map(cleanClass)
            };
        }

        class CloudError extends Error {
            constructor(code) {
                super(code);
                this.code = code;
            }
        }

        /**
         * Generate Rich Initial Sample Data
         */
        function getInitialDemoData() {
            const today = getTodayStr(0);
            const yesterday = getTodayStr(-1);
            const twoDaysAgo = getTodayStr(-2);

            const createClassData = (id, name, subject, room, schedule, theme, icon, studentNames, assessments, isQuranDefault = false) => {
                const students = studentNames.map((sName, idx) => ({
                    id: `${id}_stu_${idx + 1}`,
                    name: sName,
                    guardianPhone: `050${Math.floor(1000000 + Math.random() * 9000000)}`,
                    notes: idx === 0 ? 'طالب متفوق ومبادر في الأنشطة' : '',
                    avatarColor: AVATAR_COLORS[idx % AVATAR_COLORS.length],
                    seatIndex: idx
                }));

                // Attendance records for 3 days
                const attendance = {
                    [twoDaysAgo]: {},
                    [yesterday]: {},
                    [today]: {}
                };

                students.forEach((st, idx) => {
                    attendance[twoDaysAgo][st.id] = idx === 3 ? 'absent' : (idx === 5 ? 'late' : 'present');
                    attendance[yesterday][st.id] = idx === 7 ? 'excused' : (idx === 2 ? 'late' : 'present');
                    attendance[today][st.id] = idx === 4 ? 'absent' : (idx === 6 ? 'late' : 'present');
                });

                // Sample Behavior Logs
                const behaviorLogs = [
                    { id: `log_${id}_1`, studentId: students[0].id, badgeId: 'b_creative', label: 'إجابة إبداعية', points: 2, type: 'positive', date: today, note: 'حل مسألة التحدي بسرعة' },
                    { id: `log_${id}_2`, studentId: students[1].id, badgeId: 'b_part', label: 'مشاركة متميزة', points: 1, type: 'positive', date: today, note: '' },
                    { id: `log_${id}_3`, studentId: students[2].id, badgeId: 'b_help', label: 'مساعدة الزملاء', points: 2, type: 'positive', date: yesterday, note: '' },
                    { id: `log_${id}_4`, studentId: students[4].id, badgeId: 'b_talk', label: 'تحدث بدون إذن', points: -1, type: 'negative', date: yesterday, note: 'تم التنبيه بهدوء' },
                    { id: `log_${id}_5`, studentId: students[0].id, badgeId: 'b_hw', label: 'واجب مكتمل ومرتب', points: 1, type: 'positive', date: twoDaysAgo, note: '' },
                    { id: `log_${id}_6`, studentId: students[5].id, badgeId: 'b_quiet', label: 'التزام وانضباط', points: 1, type: 'positive', date: today, note: '' },
                    { id: `log_${id}_7`, studentId: students[6].id, badgeId: 'b_tools', label: 'نسيان الأدوات/الكتاب', points: -1, type: 'negative', date: today, note: '' }
                ];

                // Sample Grades
                const grades = {};
                students.forEach((st, idx) => {
                    grades[st.id] = {};
                    assessments.forEach(ass => {
                        const factor = idx % 4 === 0 ? 0.96 : (idx % 3 === 0 ? 0.88 : (idx % 5 === 0 ? 0.74 : 0.82));
                        grades[st.id][ass.id] = Math.min(ass.maxScore, Math.round(ass.maxScore * factor));
                    });
                });

                // Sample Quran Records (Surah status map + logs for New Memorization & Revision)
                const quranRecords = {};
                students.forEach((st, idx) => {
                    const surahStatus = {};
                    // Pre-populate short surahs of Juz Amma for realism
                    const completedCount = isQuranDefault ? Math.max(8, 22 - idx * 2) : Math.max(3, 10 - idx);
                    const reversedAmma = [...QURAN_SURAHS.amma].reverse(); // From An-Nas upwards
                    reversedAmma.forEach((s, sIdx) => {
                        if (sIdx < completedCount) {
                            surahStatus[s.num] = sIdx % 3 === 0 ? 'mastered' : 'memorized';
                        } else if (sIdx === completedCount) {
                            surahStatus[s.num] = 'in_progress';
                        }
                    });

                    const targetCurrentSurah = reversedAmma[completedCount] || QURAN_SURAHS.amma[0];
                    const targetRevSurah = reversedAmma[Math.max(0, completedCount - 2)] || QURAN_SURAHS.amma[36];

                    quranRecords[st.id] = {
                        surahStatus,
                        nextPlan: {
                            newSurah: targetCurrentSurah.name,
                            newFrom: 1,
                            newTo: Math.min(15, targetCurrentSurah.ayahs),
                            revSurah: targetRevSurah.name,
                            revFrom: 1,
                            revTo: targetRevSurah.ayahs
                        },
                        logs: isQuranDefault ? [
                            {
                                id: `qlog_${st.id}_1`,
                                date: today,
                                sessionType: 'new', // 'new' (حفظ جديد) | 'revision' (مراجعة قديم)
                                juz: 'amma',
                                surahName: targetCurrentSurah.name,
                                fromAyah: 1,
                                toAyah: Math.min(10, targetCurrentSurah.ayahs),
                                errors: idx % 3 === 0 ? 0 : 1,
                                tajweedNotes: idx % 2 === 0 ? 'إتقان ممتاز لمخارج الحروف والمدود' : 'انتبه لأحكام النون الساكنة والقلقلة',
                                rating: idx % 3 === 0 ? 'ممتاز متقن' : 'جيد جداً'
                            },
                            {
                                id: `qlog_${st.id}_2`,
                                date: yesterday,
                                sessionType: 'revision',
                                juz: 'amma',
                                surahName: targetRevSurah.name,
                                fromAyah: 1,
                                toAyah: targetRevSurah.ayahs,
                                errors: 0,
                                tajweedNotes: 'مراجعة متقنة وسرد مترابط بلا تردد',
                                rating: 'ممتاز متقن'
                            }
                        ] : []
                    };
                });

                return {
                    id,
                    name,
                    subject,
                    room,
                    schedule,
                    theme,
                    icon,
                    students,
                    attendance,
                    behaviorLogs,
                    assessments,
                    grades,
                    quranRecords
                };
            };

            const demo = {
                version: '3.0',
                lastUpdated: new Date().toISOString(),
                classes: [
                    createClassData(
                        'cls_1',
                        'حلقة الفجر',
                        'حفظ جزء عمّ للمبتدئين',
                        'المسجد - القاعة 1',
                        'الأحد - الثلاثاء - الخميس (الحصة 2)',
                        'indigo',
                        'fa-book-quran',
                        [
                            'عمر بن الخطاب الشمري',
                            'سارة بنت محمد العتيبي',
                            'عبدالله فهد القحطاني',
                            'ليان خالد الدوسري',
                            'يوسف أحمد الغامدي',
                            'نورة سلطان المالكي',
                            'زياد طارق الحربي',
                            'ريم عبدالرحمن الشهري',
                            'حمزة ماجد الزهراني',
                            'جنى وليد السبيعي'
                        ],
                        [
                            { id: 'a1', title: 'اختبار حفظ الشهر', maxScore: 20 },
                            { id: 'a2', title: 'التجويد', maxScore: 10 },
                            { id: 'a3', title: 'الآداب والانضباط', maxScore: 10 },
                            { id: 'a4', title: 'سرد جزء عمّ', maxScore: 60 }
                        ],
                        true
                    ),
                    createClassData(
                        'cls_2',
                        'حلقة الهدى',
                        'حفظ جزء تبارك ومراجعة عمّ',
                        'المسجد - القاعة 2',
                        'الإثنين - الأربعاء (الحصة 3)',
                        'emerald',
                        'fa-book-quran',
                        [
                            'سلطان عبدالعزيز العنزي',
                            'مريم حسن باوزير',
                            'ريان فيصل المطيري',
                            'دانة محمد الرشيدي',
                            'خالد وليد العجمي',
                            'فاطمة علي الحسن',
                            'بدر ناصر الخالدي',
                            'حلا سامي العمري',
                            'تركي فواز الجهني'
                        ],
                        [
                            { id: 'b1', title: 'اختبار حفظ الشهر', maxScore: 25 },
                            { id: 'b2', title: 'التجويد', maxScore: 15 },
                            { id: 'b3', title: 'الآداب والانضباط', maxScore: 10 },
                            { id: 'b4', title: 'سرد جزء تبارك', maxScore: 50 }
                        ],
                        true
                    ),
                    createClassData(
                        'cls_3',
                        'حلقة البيان',
                        'حفظ وتجويد للمتقدمين',
                        'المصلى الرئيسي',
                        'يومياً (الحصة 1)',
                        'amber',
                        'fa-book-quran',
                        [
                            'أنس إبراهيم السالم',
                            'معاذ عبدالملك التميمي',
                            'بلال سعيد الأنصاري',
                            'أسامة ياسر المقرن',
                            'صهيب خالد العريفي',
                            'سلمان فهد الفوزان',
                            'عاصم محمد الشنقيطي',
                            'حذيفة عمر البكري'
                        ],
                        [
                            { id: 'c1', title: 'الحفظ الجديد', maxScore: 40 },
                            { id: 'c2', title: 'المراجعة المتقنة', maxScore: 30 },
                            { id: 'c3', title: 'أحكام التجويد والنطق', maxScore: 20 },
                            { id: 'c4', title: 'الآداب والانضباط', maxScore: 10 }
                        ],
                        true
                    )
                ]
            };
            const sessionsOf = (id, days, start, end) => days.map(day => ({ id: `ses_${id}_${day}`, day, start, end }));
            demo.classes[0].sessions = sessionsOf('c1', [0, 2, 4], '08:00', '08:45');
            demo.classes[1].sessions = sessionsOf('c2', [1, 3], '09:00', '09:45');
            demo.classes[2].sessions = sessionsOf('c3', [0, 1, 2, 3, 4, 5, 6], '16:30', '17:30');
            demo.classes.forEach(c => { c.schedulePlan = { type: 'weekly', startDate: getTodayStr(-20) }; });
            demo.classes[1].schedulePlan = { type: 'monthly', startDate: getTodayStr(-40), monthly: { mode: 'weekday', weekday: 5, weeks: [1, 3], start: '09:00', end: '10:30' } };
            return demo;
        }

        /**
         * Main Application Controller
         */
        const app = {
            STORAGE_KEY: 'moallemkit_pro_data_v1',
            CLOUD_URL_KEY: 'moallemkit_google_cloud_url',
            CLOUD_AUTO_KEY: 'moallemkit_google_auto_sync',
            CLOUD_TOKEN_KEY: 'moallemkit_cloud_token',
            CLOUD_REV_KEY: 'moallemkit_cloud_revision',
            CLOUD_LAST_KEY: 'moallemkit_cloud_last_sync',
            CLOUD_DIRTY_KEY: 'moallemkit_cloud_dirty',
            SNAPSHOT_KEY: 'moallemkit_snapshots',
            THEME_KEY: 'moallemkit_theme',
            HOME_STYLE_KEY: 'moallemkit_home_style',
            homeStyle: 'drawn',
            ACCOUNT_REV_KEY: 'moallemkit_account_revision',
            ACCOUNT_UID_KEY: 'moallemkit_account_uid',
            ACCOUNT_LAST_KEY: 'moallemkit_account_last_sync',
            ACCOUNT_DIRTY_KEY: 'moallemkit_account_dirty',
            data: null,
            activeClassId: null,
            activeTab: 'seating',
            rearrangeMode: false,
            selectedLesson: 1,
            recite: null,
            quranText: null,
            quranLoading: null,
            pendingReciteAction: null,
            account: null,
            accountRevision: null,
            accountStatus: 'idle',
            accountError: '',
            accountBusy: false,
            accountTimer: null,
            pendingAccountCloud: null,
            circleView: 'list',
            sessionsFilter: 'upcoming',
            activeSessionKey: '',
            scheduleView: 'week',
            scheduleClass: '',
            scheduleLimit: 30,
            sessionEdit: false,
            planDraft: null,
            importState: null,
            classPhotoDraft: '',
            customizeKind: '',
            behaviorSelectMode: false,
            editBuilding: false,
            suppressSeatClick: false,
            studentPhotoDraft: '',
            renderedFloorSize: 0,
            selectedDate: getTodayStr(0),
            selectedSwapStudentId: null,
            selectedBehaviorStudentIds: [],
            rosterSearchQuery: '',
            // Quran Tracking State
            activeQuranStudentId: null,
            activeQuranJuz: 30, // 1 to 30, or 'all'
            quranSurahSearch: '',
            scheduleDay: null,
            sessionDraft: [],
            animateNext: true,
            themeMode: 'auto', // 'auto' | 'light' | 'dark'
            quranLogFilter: 'all', // 'all' | 'new' | 'revision'
            googleScriptUrl: '',
            autoCloudSync: false,
            cloudToken: '',
            cloudRevision: null,
            cloudLastSync: '',
            cloudStatus: 'idle',
            cloudLastError: '',
            cloudVerifiedUrl: '',
            cloudInFlight: false,
            cloudQueued: false,
            cloudTimer: null,
            cloudDebounceMs: CLOUD_DEBOUNCE_MS,
            pendingReplace: null,
            undoCandidate: null,
            startupWarning: '',
            lastFocused: null,

            init() {
                this.googleScriptUrl = localStorage.getItem(this.CLOUD_URL_KEY) || '';
                this.cloudToken = localStorage.getItem(this.CLOUD_TOKEN_KEY) || '';
                this.autoCloudSync = localStorage.getItem(this.CLOUD_AUTO_KEY) === 'true';
                const revision = localStorage.getItem(this.CLOUD_REV_KEY);
                this.cloudRevision = revision === null ? null : Number(revision);
                this.cloudLastSync = localStorage.getItem(this.CLOUD_LAST_KEY) || '';
                this.themeMode = localStorage.getItem(this.THEME_KEY) || 'auto';
                this.homeStyle = localStorage.getItem(this.HOME_STYLE_KEY) === 'antique' ? 'antique' : 'drawn';
                this.numeralStyle = localStorage.getItem('moallemkit_numerals') === 'indian' ? 'indian' : 'arabic';
                this.riwaya = localStorage.getItem('moallemkit_riwaya') === 'warsh' ? 'warsh' : 'hafs';
                this.applyTheme();
                this.updateThemeChoices();
                this.loadData();
                this.takeDailySnapshot();
                navigator.storage?.persist?.().catch(() => {});
                this.bindGlobalEvents();
                this.initAccount();
                if ('serviceWorker' in navigator && location.protocol === 'https:') {
                    navigator.serviceWorker.register('sw.js').catch(() => {});
                }
                this.showLockScreen();
                this.showDashboard();
                this.updateCloudFooterBadge();
                setInterval(() => this.tick(), 30000);
                if (this.startupWarning) this.showToast(this.startupWarning, 'error');
                else if (localStorage.getItem(this.CLOUD_DIRTY_KEY) === 'true') this.scheduleCloudSync();
            },

            loadData() {
                const raw = localStorage.getItem(this.STORAGE_KEY);
                if (!raw) {
                    this.data = sanitizeData(getInitialDemoData());
                    this.saveData(true);
                    localStorage.removeItem(this.CLOUD_DIRTY_KEY);
                    return;
                }
                try {
                    const parsed = JSON.parse(raw);
                    this.data = sanitizeData(parsed);
                    if (parsed.schemaVersion !== SCHEMA_VERSION) {
                        localStorage.setItem(`${this.STORAGE_KEY}_before_v${SCHEMA_VERSION}`, raw);
                    }
                } catch (e) {
                    console.error('Error loading saved data:', e);
                    // Keep the unreadable data aside and do not let the demo data reach the cloud.
                    try {
                        localStorage.setItem(`${this.STORAGE_KEY}_unreadable_${Date.now()}`, raw);
                    } catch (storageError) {
                        console.error('Could not keep the unreadable data:', storageError);
                    }
                    this.autoCloudSync = false;
                    this.startupWarning = 'تعذرت قراءة البيانات المحفوظة، وعُرضت بيانات تجريبية. استرجع نسخة من «النسخ التلقائية» أو من ملف احتياطي.';
                    this.data = sanitizeData(getInitialDemoData());
                }
            },

            saveData(silent = false) {
                try {
                    this.data.lastUpdated = new Date().toISOString();
                    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.data));
                    localStorage.setItem(this.CLOUD_DIRTY_KEY, 'true');
                    this.animateSaveBadge();
                    this.updateCloudFooterBadge();
                    if (!silent) {
                        this.scheduleCloudSync();
                        localStorage.setItem(this.ACCOUNT_DIRTY_KEY, 'true');
                        this.scheduleAccountSync();
                    }
                    return true;
                } catch (e) {
                    const txt = document.getElementById('saveStatusText');
                    if (txt) txt.textContent = 'فشل الحفظ';
                    this.showToast('تعذر حفظ البيانات في المتصفح. صدّر ملف JSON الآن حتى لا تضيع', 'error');
                    return false;
                }
            },

            animateSaveBadge() {
                const icon = document.getElementById('saveStatusIcon');
                const txt = document.getElementById('saveStatusText');
                if (!icon || !txt) return;
                icon.className = 'fa-solid fa-check-double text-emerald-600 score-bounce';
                txt.textContent = 'تم الحفظ تلقائياً';
                setTimeout(() => {
                    icon.className = 'fa-solid fa-cloud-arrow-up text-emerald-600';
                    txt.textContent = 'محفوظ تلقائياً';
                }, 1500);
            },

            manualSaveWithFeedback() {
                if (!this.saveData()) return;
                sfx.play('positive');
                this.showToast('تم حفظ جميع التغييرات في هذا المتصفح');
            },

            updateCloudFooterBadge() {
                const badge = document.getElementById('footerSyncBadge');
                if (!badge) return;
                const failing = ['error', 'conflict', 'needs_update'].includes(this.cloudStatus);
                const linked = this.cloudReady();
                badge.className = `inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold border ${
                    failing ? 'text-rose-700 bg-rose-50 border-rose-200'
                        : linked ? 'text-indigo-700 bg-indigo-50 border-indigo-200'
                            : 'text-emerald-600 bg-emerald-50 border-emerald-200'
                }`;
                badge.textContent = linked ? this.cloudStatusText() : 'محفوظ في هذا المتصفح فقط';
            },

            getActiveClass() {
                return this.data.classes.find(c => c.id === this.activeClassId) || null;
            },

            toggleSound() {
                sfx.enabled = !sfx.enabled;
                const btn = document.getElementById('soundToggleBtn');
                if (sfx.enabled) {
                    btn.innerHTML = '<i class="fa-solid fa-volume-high text-sm text-indigo-600"></i>';
                    sfx.play('click');
                    this.showToast('تم تفعيل المؤثرات الصوتية', 'info');
                } else {
                    btn.innerHTML = '<i class="fa-solid fa-volume-xmark text-sm text-slate-400"></i>';
                    this.showToast('تم كتم المؤثرات الصوتية', 'info');
                }
            },

            showToast(message, type = 'success') {
                const container = document.getElementById('toastContainer');
                const toast = document.createElement('div');
                const styles = {
                    success: 'bg-slate-900 text-white border-emerald-500',
                    error: 'bg-rose-600 text-white border-rose-300',
                    info: 'bg-indigo-600 text-white border-indigo-400'
                };
                const icons = {
                    success: 'fa-circle-check text-emerald-400',
                    error: 'fa-circle-exclamation text-white',
                    info: 'fa-circle-info text-indigo-200'
                };
                const undoJson = this.undoCandidate;

                toast.className = `flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border-r-4 text-xs sm:text-sm font-bold animate-pop pointer-events-auto ${styles[type] || styles.success}`;
                const icon = document.createElement('i');
                icon.className = `fa-solid ${icons[type] || icons.success} text-base`;
                const text = document.createElement('span');
                text.className = 'flex-1';
                text.textContent = message;
                toast.append(icon, text);
                if (undoJson) {
                    const undo = document.createElement('button');
                    undo.className = 'underline font-extrabold shrink-0 px-1';
                    undo.textContent = 'تراجع';
                    undo.onclick = () => {
                        toast.remove();
                        this.data = JSON.parse(undoJson);
                        this.saveData();
                        this.refreshView();
                        this.showToast('تم التراجع');
                    };
                    toast.append(undo);
                }
                container.appendChild(toast);
                setTimeout(() => {
                    toast.style.opacity = '0';
                    toast.style.transition = 'opacity 0.25s ease';
                    setTimeout(() => toast.remove(), 250);
                }, undoJson ? 8000 : (type === 'error' ? 6000 : 2800));
            },

            refreshView() {
                if (this.activeClassId) this.renderClassWorkspace();
                else this.renderDashboard();
            },

            /* ==========================================
               CALCULATIONS & ANALYTICS HELPERS
               ========================================== */
            getClassAttendanceRate(cls) {
                let counted = 0;
                let score = 0;
                Object.values(cls.attendance || {}).forEach(day => {
                    cls.students.forEach(st => {
                        const meaning = this.attendanceMeaning((day || {})[st.id]);
                        if (meaning === 'present') { counted++; score += 1; }
                        else if (meaning === 'late') { counted++; score += LATE_ATTENDANCE_WEIGHT; }
                        else if (meaning === 'absent') counted++;
                    });
                });
                return counted === 0 ? null : Math.round((score / counted) * 100);
            },

            getStudentAttendanceStats(cls, studentId) {
                const dates = Object.keys(cls.attendance || {}).sort().reverse();
                let present = 0, absent = 0, late = 0, excused = 0;
                dates.forEach(d => {
                    const status = this.attendanceMeaning((cls.attendance[d] || {})[studentId]);
                    if (status === 'present') present++;
                    else if (status === 'absent') absent++;
                    else if (status === 'late') late++;
                    else if (status === 'excused') excused++;
                });
                const total = present + absent + late + excused;
                const counted = present + absent + late;
                const rate = counted === 0 ? null : Math.round(((present + late * LATE_ATTENDANCE_WEIGHT) / counted) * 100);
                return { present, absent, late, excused, total, rate };
            },

            getStudentBehaviorStats(cls, studentId) {
                const logs = (cls.behaviorLogs || []).filter(l => l.studentId === studentId);
                let pos = 0, neg = 0;
                logs.forEach(l => {
                    if (l.points > 0) pos += l.points;
                    else neg += Math.abs(l.points);
                });
                return { positive: pos, negative: neg, net: pos - neg, logs };
            },

            getStudentGradeStats(cls, studentId) {
                const assessments = cls.assessments || [];
                const marks = (cls.grades || {})[studentId] || {};
                const categories = cls.categories || [];
                const weighted = categories.some(c => c.weight > 0);
                let totalMax = 0;
                let earned = 0;
                let gradedCount = 0;
                const perCategory = {};
                // Only recorded scores count: an assessment with no score is not a zero.
                assessments.forEach(a => {
                    const val = marks[a.id];
                    if (val === undefined || val === null || val === '') return;
                    totalMax += Number(a.maxScore) || 0;
                    earned += Number(val) || 0;
                    gradedCount++;
                    const bucket = perCategory[a.category] || (perCategory[a.category] = { earned: 0, max: 0 });
                    bucket.earned += Number(val) || 0;
                    bucket.max += Number(a.maxScore) || 0;
                });
                const totalAssessments = assessments.length;
                if (gradedCount === 0) {
                    return { earned, totalMax, gradedCount, totalAssessments, pct: null, label: 'لم يُقيَّم بعد', badgeClass: 'bg-slate-100 text-slate-600' };
                }
                let pct = Math.round((earned / totalMax) * 100);
                if (weighted) {
                    let weightSum = 0;
                    let score = 0;
                    categories.forEach(c => {
                        const bucket = perCategory[c.id];
                        if (!bucket || !c.weight || !bucket.max) return;
                        weightSum += c.weight;
                        score += c.weight * (bucket.earned / bucket.max);
                    });
                    if (weightSum) pct = Math.round((score / weightSum) * 100);
                }
                const level = this.gradeLevelFor(pct);
                return { earned, totalMax, gradedCount, totalAssessments, pct, label: level.label, badgeClass: level.badgeClass };
            },

            getClassAverageGrade(cls) {
                const graded = cls.students.map(st => this.getStudentGradeStats(cls, st.id).pct).filter(pct => pct !== null);
                if (!graded.length) return null;
                return Math.round(graded.reduce((sum, pct) => sum + pct, 0) / graded.length);
            },

            ensureStudentQuranRecord(cls, studentId) {
                if (!cls.quranRecords) cls.quranRecords = {};
                if (!cls.quranRecords[studentId]) {
                    cls.quranRecords[studentId] = {
                        surahStatus: {},
                        nextPlan: { newSurah: 'النبأ', newFrom: 1, newTo: 15, revSurah: 'الناس', revFrom: 1, revTo: 6 },
                        logs: []
                    };
                }
                return cls.quranRecords[studentId];
            },

            getStudentQuranStats(cls, studentId) {
                const rec = this.ensureStudentQuranRecord(cls, studentId);
                const statusMap = rec.surahStatus || {};
                const isDone = s => ['memorized', 'mastered'].includes(statusMap[s.num]);
                const doneSurahs = ALL_SURAHS.filter(isDone);
                const ammaCompleted = QURAN_SURAHS.amma.filter(isDone).length;
                const tabarakCompleted = QURAN_SURAHS.tabarak.filter(isDone).length;
                const ammaPct = Math.round((ammaCompleted / QURAN_SURAHS.amma.length) * 100);
                const tabarakPct = Math.round((tabarakCompleted / QURAN_SURAHS.tabarak.length) * 100);
                const memorizedAyahs = doneSurahs.reduce((sum, s) => sum + s.ayahs, 0);
                const juzProgress = {};
                for (let juz = 1; juz <= 30; juz++) {
                    const inJuz = surahsOfJuz(juz);
                    juzProgress[juz] = Math.round((inJuz.filter(isDone).length / inJuz.length) * 100);
                }
                const logs = rec.logs || [];
                const newLogsCount = logs.filter(l => l.sessionType === 'new').length;
                const revLogsCount = logs.filter(l => l.sessionType === 'revision').length;

                return {
                    ammaCompleted,
                    ammaTotal: QURAN_SURAHS.amma.length,
                    ammaPct,
                    tabarakCompleted,
                    tabarakTotal: QURAN_SURAHS.tabarak.length,
                    tabarakPct,
                    totalCompleted: doneSurahs.length,
                    masteredCount: ALL_SURAHS.filter(s => statusMap[s.num] === 'mastered').length,
                    memorizedAyahs,
                    quranPct: Math.round((memorizedAyahs / TOTAL_AYAHS) * 100),
                    juzProgress,
                    fullJuzCount: Object.values(juzProgress).filter(pct => pct === 100).length,
                    logs,
                    newLogsCount,
                    revLogsCount,
                    lastLog: logs.length > 0 ? logs[0] : null
                };
            },

            getInitials(name) {
                const parts = name.trim().split(/\s+/);
                if (parts.length >= 2) {
                    return parts[0][0] + ' ' + parts[parts.length - 1][0];
                }
                return name.slice(0, 2);
            },

            /* ==========================================
               NAVIGATION & VIEW SWITCHING
               ========================================== */
            showDashboard() {
                // Leaving a circle plays a short exit before the dashboard appears.
                const ws = document.getElementById('classWorkspaceView');
                if (this.activeClassId && ws && !ws.classList.contains('hidden') && !this.leavingCircle) {
                    this.leavingCircle = true;
                    ws.classList.add('leaving');
                    setTimeout(() => {
                        ws.classList.remove('leaving');
                        this.leavingCircle = false;
                        this.showDashboardNow();
                    }, 230);
                    return;
                }
                this.showDashboardNow();
            },

            showDashboardNow() {
                this.activeClassId = null;
                this.activeQuranStudentId = null;
                document.body.classList.remove('in-class', 'reciting');
                document.getElementById('scheduleView').classList.add('hidden');
                this.setNavActive('home');
                document.getElementById('dashboardView').classList.remove('hidden');
                document.getElementById('classWorkspaceView').classList.add('hidden');
                document.getElementById('headerBreadcrumb').classList.add('hidden');
                this.renderDashboard();
            },

            openClass(classId, tab = null) {
                this.activeClassId = classId;
                // Work goes to today's session, or to the one whose timer is running.
                this.selectedDate = getTodayStr(0);
                this.selectedLesson = Number(this.classTimer(classId).key?.split('~')[1] || 1);
                if (tab) this.activeTab = tab;
                this.selectedSwapStudentId = null;
                this.selectedBehaviorStudentIds = [];
                this.activeQuranStudentId = null;
                this.rearrangeMode = false;
                this.behaviorSelectMode = false;

                document.body.classList.add('in-class');
                this.animateNext = true;
                this.setNavActive('home');
                document.getElementById('scheduleView').classList.add('hidden');
                document.getElementById('dashboardView').classList.add('hidden');
                document.getElementById('classWorkspaceView').classList.remove('hidden');
                document.getElementById('headerBreadcrumb').classList.remove('hidden');
                document.getElementById('headerBreadcrumb').classList.add('flex');

                // The circle opens with a short entrance.
                const ws = document.getElementById('classWorkspaceView');
                ws.classList.remove('leaving');
                ws.classList.remove('entering');
                void ws.offsetWidth;
                ws.classList.add('entering');
                setTimeout(() => ws.classList.remove('entering'), 520);

                // Populate quick switcher
                const switcher = document.getElementById('quickClassSwitcher');
                switcher.innerHTML = this.activeClasses().map(c =>
                    `<option value="${c.id}" ${c.id === classId ? 'selected' : ''}>${esc(c.name)} (${esc(c.subject)})</option>`
                ).join('');

                this.renderClassWorkspace();
            },

            switchTab(tabName) {
                sfx.play('click');
                // Leaving an unsaved recitation asks first; the arch itself always opens the list of students.
                if (this.activeTab === 'recite' && this.recite?.studentId && this.reciteHasSelection()) {
                    this.guardRecite(() => {
                        this.recite = { ...this.recite, studentId: null, start: null, end: null, viewLog: null, marks: {}, savedMarks: '{}' };
                        this.switchTab(tabName);
                    });
                    return;
                }
                if (tabName === 'recite') {
                    this.startRecite();
                    return;
                }
                if (tabName === 'seating') this.circleView = 'list';
                if (this.activeTab !== tabName) this.prevTab = this.activeTab;
                this.activeTab = tabName;
                this.animateNext = true;
                this.rearrangeMode = false;
                this.behaviorSelectMode = false;
                this.selectedSwapStudentId = null;
                if (tabName !== 'quran') {
                    this.activeQuranStudentId = null;
                }
                this.renderClassWorkspace();
            },

            /* ==========================================
               TIMETABLE: SESSIONS OF CLASSES AND QURAN CIRCLES
               ========================================== */
            sessionLabel() {
                return 'حصة';
            },

            scheduleText(cls) {
                const sessions = cls.sessions || [];
                if (this.planOf(cls).type === 'monthly') return this.monthlyText(this.planOf(cls).monthly);
                if (!sessions.length) return cls.schedule || 'لا مواعيد بعد';
                const days = [...new Set(sessions.map(s => s.day))].map(d => WEEK_DAYS[d]);
                const first = [...sessions].sort((a, b) => a.start.localeCompare(b.start))[0];
                const dayText = days.length === 7 ? 'كل يوم' : days.join('، ');
                return `${dayText} • ${first.start}`;
            },

            allSessions() {
                return this.activeClasses().flatMap(cls => (cls.sessions || []).map(session => ({ ...session, cls })));
            },

            sessionsOfDay(day) {
                const today = new Date();
                const date = new Date(today);
                date.setDate(today.getDate() + (day - today.getDay()));
                const iso = dateToIso(date);
                return this.activeClasses()
                    .flatMap(cls => this.occurrences(cls, iso, iso).filter(o => !o.cancelled).map(o => ({ ...o, id: o.origKey, day, cls })))
                    .sort((a, b) => a.start.localeCompare(b.start));
            },

            hasConflict(session) {
                return this.sessionsOfDay(session.day).some(other =>
                    other.id !== session.id && other.start < session.end && session.start < other.end
                );
            },

            /** Places each of today's sessions in time: done, now, next or later. */
            todayTimeline(now = new Date()) {
                const minutes = now.getHours() * 60 + now.getMinutes();
                let nextTaken = false;
                return this.sessionsOfDay(now.getDay()).map(session => {
                    const start = minutesOf(session.start);
                    const end = minutesOf(session.end);
                    let state = 'later';
                    if (minutes >= end) state = 'done';
                    else if (minutes >= start) state = 'now';
                    else if (!nextTaken) {
                        state = 'next';
                        nextTaken = true;
                    }
                    return { ...session, state, startsIn: start - minutes, endsIn: end - minutes, progress: Math.round(((minutes - start) / (end - start)) * 100) };
                });
            },

            durationText(mins) {
                if (mins < 60) return `${mins} دقيقة`;
                const hours = Math.floor(mins / 60);
                const rest = mins % 60;
                return rest ? `${hours} س و${rest} د` : `${hours} ساعة`;
            },

            openSessionClass(classId) {
                const cls = this.data.classes.find(c => c.id === classId);
                if (!cls) return;
                const today = getTodayStr(0);
                const occurrence = this.occurrences(cls, today, today).find(o => !o.cancelled);
                this.openClass(classId, 'sessions');
                if (occurrence) this.openSession(occurrence.key, !this.isRecorded(cls, occurrence.key));
            },

            showSchedule() {
                if (!document.getElementById('scheduleView').classList.contains('hidden')) {
                    this.closeSchedule();
                    return;
                }
                this.scheduleOrigin = {
                    classId: this.activeClassId,
                    tab: this.activeTab,
                    studentId: this.activeQuranStudentId,
                    date: this.selectedDate,
                    lesson: this.selectedLesson,
                    scroll: window.scrollY
                };
                this.activeClassId = null;
                this.activeQuranStudentId = null;
                document.body.classList.remove('in-class', 'reciting');
                document.getElementById('dashboardView').classList.add('hidden');
                document.getElementById('classWorkspaceView').classList.add('hidden');
                document.getElementById('headerBreadcrumb').classList.add('hidden');
                document.getElementById('scheduleView').classList.remove('hidden');
                this.setNavActive('schedule');
                this.renderSchedule();
                window.scrollTo({ top: 0 });
            },

            closeSchedule() {
                const origin = this.scheduleOrigin;
                this.scheduleOrigin = null;
                if (origin?.classId && this.activeClasses().some(cls => cls.id === origin.classId)) {
                    // Resume without openClass resetting the date and student selection.
                    this.activeClassId = origin.classId;
                    this.activeTab = origin.tab;
                    this.activeQuranStudentId = origin.studentId;
                    this.selectedDate = origin.date;
                    this.selectedLesson = origin.lesson;
                    document.getElementById('scheduleView').classList.add('hidden');
                    document.getElementById('classWorkspaceView').classList.remove('hidden');
                    document.getElementById('headerBreadcrumb').classList.remove('hidden');
                    document.body.classList.add('in-class');
                    this.renderClassWorkspace();
                } else {
                    this.showDashboardNow();
                }
                window.scrollTo({ top: origin?.scroll || 0, behavior: 'instant' });
            },

            scheduleBackHtml() {
                const label = this.scheduleOrigin?.classId ? 'الرجوع إلى الحلقة' : 'الرجوع إلى الرئيسية';
                return `<button type="button" class="schedule-back no-print" onclick="app.closeSchedule()">
                    <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>${label}
                </button>`;
            },

            leaveCircleFor(view) {
                const navigate = () => view === 'schedule' ? this.showSchedule() : this.showDashboard();
                if (document.body.classList.contains('reciting')) this.guardRecite(navigate);
                else navigate();
            },

            setNavActive(view) {
                document.querySelectorAll('[data-nav]').forEach(btn => {
                    const active = btn.dataset.nav === view;
                    btn.classList.toggle('text-indigo-700', active);
                    btn.classList.toggle('text-slate-500', !active);
                    if (active) btn.setAttribute('aria-current', 'page');
                    else btn.removeAttribute('aria-current');
                });
            },

            renderSchedule() {
                const box = document.getElementById('scheduleView');
                const today = new Date().getDay();
                if (this.scheduleDay === null) this.scheduleDay = today;
                const view = this.scheduleView;
                const viewTabs = `
                    <div class="sch-tabs" role="tablist" aria-label="عرض الجدول">
                        ${[['held', 'السابقة'], ['week', 'الأسبوع'], ['upcoming', 'القادمة']].map(([key, label]) => `<button role="tab" aria-selected="${view === key}" onclick="app.scheduleView = '${key}'; app.scheduleLimit = 30; app.renderSchedule();" class="${view === key ? 'active' : ''}">${label}</button>`).join('')}
                    </div>`;
                if (view !== 'week') {
                    this.renderScheduleList(box, view, viewTabs);
                    return;
                }

                const day = this.scheduleDay;
                const isToday = day === today;
                const sessions = this.sessionsOfDay(day);
                const students = sessions.reduce((n, s) => n + s.cls.students.length, 0);
                const unscheduled = this.activeClasses().filter(c => this.planOf(c).type === 'weekly' && !(c.sessions || []).length);
                const card = s => {
                    const cls = s.cls;
                    const live = isToday && this.isRunning(cls, s.key);
                    const conflict = this.hasConflict(s);
                    return `
                        <article class="sch-card ${live ? 'is-live' : ''}">
                            <div class="sch-card-main">
                                <div class="sch-card-top">
                                    <h3>${esc(cls.name)}</h3>
                                    ${live ? '<span class="sch-live"><i aria-hidden="true"></i>جارية الآن</span>' : ''}
                                </div>
                                <div class="sch-meta">
                                    <span class="sch-time" dir="ltr"><i class="fa-regular fa-clock" aria-hidden="true"></i>${esc(s.start)} - ${esc(s.end)}</span>
                                    ${cls.teacher ? `<span>الشيخ: ${esc(cls.teacher)}</span>` : ''}
                                    <span>${this.studentCountText(cls.students.length)}</span>
                                </div>
                                ${cls.room ? `<span class="sch-room"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${esc(cls.room)}</span>` : ''}
                                ${cls.subject ? `<p class="sch-desc">${esc(cls.subject)}</p>` : ''}
                                ${conflict ? '<p class="sch-warn"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> تعارض في الوقت مع حلقة أخرى</p>' : ''}
                            </div>
                            <button class="sch-enter" onclick="${isToday ? `app.openClass('${cls.id}', 'seating')` : `app.openSessionClass('${cls.id}')`}">دخول الحلقة<i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button>
                        </article>`;
                };

                box.innerHTML = `
                    <div class="sch mode-week animate-pop">
                        ${this.scheduleBackHtml()}
                        <div class="sch-head">
                            <h1>الجدول الأسبوعي</h1>
                            <p>عرض وتنظيم مواعيد الحلقات الأسبوعية</p>
                        </div>
                        ${viewTabs}
                        <div class="sch-days" role="tablist" aria-label="أيام الأسبوع">
                            ${WEEK_DAYS.map((name, d) => `
                                <button role="tab" aria-selected="${d === day}" class="sch-daychip ${d === day ? 'on' : ''}" onclick="app.scheduleDay = ${d}; app.renderSchedule();">
                                    <span>${name}</span>${d === today ? '<small>اليوم</small>' : ''}
                                </button>`).join('')}
                        </div>
                        <h2 class="sch-sub"><i class="fa-regular fa-calendar" aria-hidden="true"></i>مواعيد يوم ${WEEK_DAYS[day]}${isToday ? ' (اليوم)' : ''}</h2>
                        ${sessions.length ? `<p class="sch-summary">${sessions.length} ${sessions.length === 1 ? 'حلقة' : 'حلقات'} • ${students} طالباً في هذا اليوم</p>` : ''}
                        <div class="sch-list">
                            ${sessions.length ? sessions.map(card).join('') : '<p class="sch-empty">لا حلقات مبرمجة في هذا اليوم.</p>'}
                        </div>
                        ${unscheduled.length ? `
                            <section class="sch-unsched">
                                <h2>حلقات بلا مواعيد</h2>
                                <p>توجد ${unscheduled.length} ${unscheduled.length === 1 ? 'حلقة غير مجدولة' : 'حلقات غير مجدولة'}</p>
                                <div class="sch-chips">
                                    ${unscheduled.map(c => `<button onclick="app.openClassModal('${c.id}')"><i class="fa-regular fa-calendar-plus" aria-hidden="true"></i>إضافة موعد لحلقة ${esc(c.name)}</button>`).join('')}
                                </div>
                            </section>` : ''}
                    </div>
                `;
            },

            /** Every circle's held sessions, newest first, or its planned ones, nearest first. */
            renderScheduleList(box, view, viewTabs) {
                const classes = this.activeClasses();
                if (!classes.some(c => c.id === this.scheduleClass)) this.scheduleClass = '';
                const held = view === 'held';
                const order = o => o.date + (o.start || '');
                const list = classes.filter(c => !this.scheduleClass || c.id === this.scheduleClass)
                    .flatMap(cls => this.sessionBuckets(cls)[view].filter(o => !o.cancelled).map(o => {
                        const real = held ? (cls.lessonTimes || {})[o.key] : null;
                        return { ...o, ...(real ? { start: real.start, end: real.end } : {}), real, cls };
                    }))
                    .sort((a, b) => (held ? order(b).localeCompare(order(a)) : order(a).localeCompare(order(b))));
                const today = getTodayStr(0);
                const row = o => {
                    const s = held ? this.sessionSummary(o.cls, o.key) : null;
                    const live = held && this.isRunning(o.cls, o.key);
                    const status = held
                        ? `<span class="sess-chip ${live ? 'live' : 'held'}">${live ? 'جارية الآن' : (o.extra ? 'حصة إضافية' : 'منعقدة')}</span>`
                        : `<span class="sess-chip ${o.moved ? 'moved' : 'planned'}">${o.date === today ? 'اليوم' : (o.moved ? 'موعد معدّل' : 'مقررة')}</span>`;
                    const action = held
                        ? `<button onclick="app.openHeldSession('${o.cls.id}', '${o.key}')" class="sch-enter">فتح السجل<i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button>`
                        : (o.date === today
                            ? `<button onclick="app.openClass('${o.cls.id}', 'seating')" class="sch-enter">دخول الحلقة<i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button>`
                            : `<button onclick="app.sessionsFilter = 'upcoming'; app.openClass('${o.cls.id}', 'sessions')" class="sch-enter ghost">تعديل</button>`);
                    return `
                        <article class="sch-card">
                            <div class="sch-card-main">
                                <div class="sch-card-top"><h3>${esc(o.cls.name)}</h3>${status}</div>
                                <div class="sch-meta">
                                    <span>${weekdayName(o.date)} ${fmtDate(o.date)}</span>
                                    ${o.start ? `<span class="sch-time" dir="ltr"><i class="fa-regular fa-clock" aria-hidden="true"></i>${esc(o.start)}${o.end ? ` - ${esc(o.end)}` : ''}</span>` : ''}
                                    ${held ? `<span>حضر ${s.present}/${s.total} • حفظ ${s.fresh} • مراجعة ${s.review}${this.lessonDuration(o.real)}</span>` : ''}
                                </div>
                            </div>
                            ${action}
                        </article>`;
                };
                box.innerHTML = `
                    <div class="sch mode-${view} space-y-4">
                        ${this.scheduleBackHtml()}
                        <div class="sch-head">
                            <h1>${held ? 'الحلقات السابقة' : 'الحلقات القادمة'}</h1>
                            <p>${held ? 'كل حلقة بدأتها أو سجلت فيها، من الأحدث إلى الأقدم.' : 'الحلقات المبرمجة، من الأقرب إلى الأبعد.'}</p>
                        </div>
                        ${viewTabs}
                        ${classes.length > 1 ? `
                            <select aria-label="الحلقة" onchange="app.scheduleClass = this.value; app.scheduleLimit = 30; app.renderSchedule();" class="sched-filter">
                                <option value="">كل الحلقات</option>
                                ${classes.map(c => `<option value="${c.id}" ${c.id === this.scheduleClass ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                            </select>` : ''}
                        <div class="sch-list">
                            ${list.slice(0, this.scheduleLimit).map(row).join('') || `<p class="sch-empty">${held ? 'لا حلقات سابقة بعد. ادخل الحلقة واضغط «بدء الحلقة» لتُسجَّل هنا.' : 'لا حلقات مبرمجة. أضف المواعيد من إعدادات الحلقة.'}</p>`}
                        </div>
                        ${list.length > this.scheduleLimit ? `<button onclick="app.scheduleLimit += 30; app.renderSchedule();" class="sch-enter ghost wide">عرض المزيد (${list.length - this.scheduleLimit})</button>` : ''}
                    </div>
                `;
            },

            openHeldSession(classId, key) {
                this.sessionsFilter = 'held';
                this.openClass(classId, 'sessions');
                this.openSession(key);
            },

            sessionRowsHtml() {
                const field = 'px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold';
                if (!this.sessionDraft.length) return '<p class="text-xs text-slate-500">لا توجد مواعيد بعد.</p>';
                return this.sessionDraft.map((s, i) => `
                    <div class="flex items-center gap-1.5">
                        <select aria-label="اليوم" onchange="app.updateSessionDraft(${i}, 'day', Number(this.value))" class="${field} flex-1 min-w-0">
                            ${WEEK_DAYS.map((name, day) => `<option value="${day}" ${day === s.day ? 'selected' : ''}>${name}</option>`).join('')}
                        </select>
                        <input type="time" aria-label="البداية" value="${esc(s.start)}" onchange="app.updateSessionDraft(${i}, 'start', this.value)" class="${field} w-[92px]" dir="ltr">
                        <input type="time" aria-label="النهاية" value="${esc(s.end)}" onchange="app.updateSessionDraft(${i}, 'end', this.value)" class="${field} w-[92px]" dir="ltr">
                        <button type="button" onclick="app.removeSessionDraft(${i})" title="حذف الموعد" class="w-9 h-9 rounded-xl bg-slate-100 text-rose-600 shrink-0"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                `).join('');
            },

            refreshSessionRows() {
                const box = document.getElementById('sessionRows');
                if (box) box.innerHTML = this.sessionRowsHtml();
            },

            addSessionDraft(day = null) {
                const last = this.sessionDraft[this.sessionDraft.length - 1];
                this.sessionDraft.push({
                    id: `ses_${Date.now()}_${this.sessionDraft.length}`,
                    day: day ?? (last ? (last.day + 1) % 7 : new Date().getDay()),
                    start: last?.start || '08:00',
                    end: last?.end || '08:45'
                });
                this.refreshSessionRows();
            },

            updateSessionDraft(index, key, value) {
                if (this.sessionDraft[index]) this.sessionDraft[index][key] = value;
            },

            removeSessionDraft(index) {
                this.sessionDraft.splice(index, 1);
                this.refreshSessionRows();
            },

            /* ==========================================
               THE SCHOOL BUILDING (HOME SCREEN)
               ========================================== */
            doorsPerFloor() {
                const width = document.getElementById('schoolBuilding')?.clientWidth || innerWidth;
                return width < 550 ? 2 : 3;
            },

            drawnOfficeHtml() {
                const frames = [
                    { icon: 'fa-gear', label: 'الإعدادات', action: 'app.openSettingsModal()' },
                    { icon: 'fa-calendar-days', label: 'الجدول', action: 'app.showSchedule()' },
                    { icon: 'fa-cloud', label: 'السحابة', action: 'app.openSettingsModal()' }
                ];
                const archivedCount = this.data.classes.filter(c => c.archived && !c.deletedAt).length;

                return `
                    <div class="floor floor-office">
                        ${this.lanternHtml()}
                        <button type="button" onclick="app.toggleTheme(event)" class="office-window" aria-label="تبديل الوضع الليلي والنهاري" title="تبديل الوضع الليلي والنهاري">
                            <span class="sky-disc"></span><span class="sky-star s1"></span><span class="sky-star s2"></span><span class="sky-star s3"></span>
                        </button>
                        <div class="mushaf-tile">
                            <button type="button" onclick="app.openMushafBook('hafs')" class="wall-frame mushaf-frame" title="المصحف" aria-label="المصحف"><span class="mushaf-icon" aria-hidden="true"></span></button>
                            <span class="mushaf-caption">المصحف</span>
                        </div>
                        <div class="office-frames">
                            ${frames.map(f => `
                                <button onclick="${f.action}" class="wall-frame" title="${f.label}" aria-label="${f.label}">
                                    <i class="fa-solid ${f.icon}"></i>
                                </button>
                            `).join('')}
                            <button onclick="app.openArchiveModal()" class="wall-frame archive-frame" title="أرشيف الحلقات" aria-label="أرشيف الحلقات"><i class="fa-solid fa-box-archive"></i>${archivedCount ? `<b>${archivedCount}</b>` : ''}</button>
                        </div>
                        <button onclick="app.openOfficeModal()" class="office-desk" title="مكتب الإدارة" aria-label="مكتب الإدارة">
                            <span class="desk-art" aria-hidden="true"></span>
                            <span class="office-sign">الإدارة</span>
                        </button>
                    </div>
                `;
            },

            /** Opens the mushaf from the admin office: the whole Quran, read one surah at a time; the reader can switch between Hafs and Warsh. */
            openMushafBook(riwaya = 'hafs') {
                const key = riwaya === 'warsh' ? 'warsh' : 'hafs';
                this.mushafBook = { riwaya: key, surah: this.mushafBook?.surah || 1 };
                sfx.play('click');
                this.openModal(key === 'warsh' ? 'مصحف ورش عن نافع' : 'مصحف حفص عن عاصم', '<div id="mushafBookBody" class="mushaf-loading">جاري فتح المصحف...</div>');
                this.loadQuran(key).then(() => this.renderMushafBook()).catch(() => {
                    const el = document.getElementById('mushafBookBody');
                    if (el) el.textContent = 'تعذر فتح المصحف في هذا المتصفح.';
                });
            },

            setMushafBookRiwaya(riwaya) {
                if (!this.mushafBook) return;
                const key = riwaya === 'warsh' ? 'warsh' : 'hafs';
                this.mushafBook.riwaya = key;
                document.getElementById('modalTitle').textContent = key === 'warsh' ? 'مصحف ورش عن نافع' : 'مصحف حفص عن عاصم';
                sfx.play('click');
                const body = document.getElementById('mushafBookBody');
                if (body) body.innerHTML = '<div class="mushaf-loading">جاري فتح المصحف...</div>';
                this.loadQuran(key).then(() => this.renderMushafBook()).catch(() => {});
            },

            renderMushafBook() {
                const b = this.mushafBook;
                const el = document.getElementById('mushafBookBody');
                const texts = this.quranTexts?.[b?.riwaya];
                if (!b || !el || !texts) return;
                const ayahs = texts.get(b.surah) || [];
                const toArabic = n => this.numeralStyle === 'indian' ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
                el.innerHTML = `
                    <div class="mushaf-book-riwaya" role="group" aria-label="الرواية">
                        <button type="button" onclick="app.setMushafBookRiwaya('hafs')" aria-pressed="${b.riwaya === 'hafs'}" class="home-style-btn">حفص عن عاصم</button>
                        <button type="button" onclick="app.setMushafBookRiwaya('warsh')" aria-pressed="${b.riwaya === 'warsh'}" class="home-style-btn">ورش عن نافع</button>
                    </div>
                    <div class="mushaf-book-bar">
                        <button type="button" onclick="app.mushafBookStep(-1)" class="icon-btn" ${b.surah <= 1 ? 'disabled' : ''}>السورة السابقة</button>
                        <select aria-label="اختر السورة" onchange="app.mushafBookGo(this.value)" class="surah-select">
                            ${ALL_SURAHS.map((s, i) => `<option value="${i + 1}" ${i + 1 === b.surah ? 'selected' : ''}>${i + 1}. ${esc(s.name)}</option>`).join('')}
                        </select>
                        <button type="button" onclick="app.mushafBookStep(1)" class="icon-btn" ${b.surah >= 114 ? 'disabled' : ''}>السورة التالية</button>
                    </div>
                    <article class="mushaf-page mushaf-book-page" style="--mushaf-size: 26px">
                        <p class="ayat" dir="rtl">${ayahs.map((t, i) => `<span class="ayah">${esc(t)}<span class="ayah-no">۝${toArabic(i + 1)}</span></span> `).join('')}</p>
                    </article>
                `;
            },

            mushafBookGo(value) {
                if (!this.mushafBook) return;
                this.mushafBook.surah = Math.min(114, Math.max(1, Number(value) || 1));
                this.renderMushafBook();
                document.getElementById('mushafBookBody')?.scrollIntoView({ block: 'start' });
            },

            mushafBookStep(delta) {
                if (!this.mushafBook) return;
                this.mushafBookGo(this.mushafBook.surah + delta);
            },

            lanternHtml(live = false, shortChain = false) {
                return `<svg class="hanging-light ${live ? 'on' : ''}" viewBox="${shortChain ? '0 17 40 69' : '0 0 40 86'}" aria-hidden="true" stroke="#432913" fill="#b57f40">
                    <path d="M20 0V25" stroke="#c79857" stroke-width="2" stroke-dasharray="3 1"/>
                    <circle cx="20" cy="27" r="3"/>
                    <path d="M5 42Q8 32 20 29Q32 32 35 42L33 69Q31 76 20 81Q9 76 7 69Z"/>
                    <path d="M12 41Q14 31 20 29Q25 32 27 41M12 70L20 80L27 70" fill="#e0b268"/>
                    <path d="M7 43H33L31 68H9Z" fill="#514132"/>
                    <path d="M15 66V51L20 45L25 51V66Z" fill="currentColor"/>
                    <path d="M10 65V49L13 46V66M30 65V49L27 46V66" fill="#c7995d"/>
                    <path d="M4 40H36V44H4ZM6 68H34V71H6Z" fill="#ddb06d"/>
                    <circle cx="20" cy="82" r="2"/>
                </svg>`;
            },

            plantSvg(variant) {
                const leaf = ['#7a973d', '#87a149', '#648839'][variant % 3];
                return `
                    <svg class="door-plant" viewBox="0 0 34 54" aria-hidden="true">
                        ${[-58, 53, -32, 29, 0].map((angle,i) => `
                            <g transform="translate(17 35) rotate(${angle}) scale(${.55+i*.11})">
                                <path d="M0 0Q-1 -11 0 -25" stroke="#45592d" fill="none"/>
                                <path d="M0 -10Q-10 -19 0 -32Q9 -19 0 -10" fill="${leaf}"/>
                                <path d="M0 -10Q-10 -19 0 -32Z" fill="#243f1d" opacity=".55"/>
                            </g>`).join('')}
                        <path d="M7 36H27L24 51Q17 54 10 51Z" fill="#aa5e39" stroke="#552e21"/>
                        <path d="M10 37L13 51H19L21 37Z" fill="#ce8050"/>
                        <rect x="5" y="33" width="24" height="5" rx="2" fill="#cd8051" stroke="#703d28"/>
                        <ellipse cx="17" cy="34" rx="10" ry="1.6" fill="#472c1d"/>
                    </svg>
                `;
            },

            doorHtml(cls, idx, timeline) {
                const live = timeline.find(s => s.cls.id === cls.id && s.state === 'now');
                const today = timeline.find(s => s.cls.id === cls.id && s.state !== 'done');
                return `
                    <div class="door-slot">
                        <div class="door-unit" data-wood="${esc(cls.theme || 'indigo')}" style="--hue:${DOOR_HUE[cls.theme] || 0}deg">
                            ${this.lanternHtml(live, true)}
                            <div class="door-room" aria-hidden="true"></div>
                            <button type="button" id="door_${cls.id}" onclick="app.openDoor('${cls.id}', event)" class="door-leaf" aria-label="فتح ${esc(cls.name)}" title="${esc(cls.name)}">
                                <span class="entry-name">
                                    ${this.classVisualHtml(cls, 'plate-photo')}
                                    <strong>${esc(cls.name)}</strong>
                                </span>
                            </button>
                            ${this.plantSvg(idx)}
                            ${live ? '<span class="door-badge now">الآن</span>' : (today ? `<span class="door-badge" dir="ltr">${esc(today.start)}</span>` : '')}
                            ${this.editBuilding ? '<span class="door-edit" aria-hidden="true"><i class="fa-solid fa-pen"></i></span>' : ''}
                        </div>
                    </div>
                `;
            },

            drawnBuildingHtml() {
                const classes = this.activeClasses();
                const trashCount = this.data.classes.filter(c => c.deletedAt).length;
                const timeline = this.todayTimeline();
                const perFloor = this.doorsPerFloor();
                const doors = classes.map((cls, i) => this.doorHtml(cls, i, timeline));
                doors.push(`
                    <div class="door-slot">
                        <button onclick="app.openClassModal()" class="door-new">
                            ${this.lanternHtml(false, true)}
                            <i class="fa-solid fa-plus"></i><span>حلقة جديدة</span>
                        </button>
                    </div>
                `);

                const floors = [];
                for (let i = 0; i < doors.length; i += perFloor) floors.push(doors.slice(i, i + perFloor));


                this.renderedFloorSize = perFloor;
                return `
                    <div class="school">
                        <div class="school-roof">
                            <span role="button" tabindex="0" class="roof-name" onclick="app.openCenterNameModal()" onkeydown="if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); app.openCenterNameModal(); }" aria-label="اسم المركز: ${esc(this.centerName())}">${esc(this.centerName())}</span>
                            <button onclick="app.toggleBuildingEdit()" class="roof-btn">${this.editBuilding ? 'تم' : 'تعديل'}</button>
                            <div class="roof-end">
                                <button onclick="app.openTrashModal()" class="roof-btn" title="الحذف وسلة المهملات" aria-label="الحذف وسلة المهملات"><span class="mac-trash" aria-hidden="true"></span> ${trashCount || ''}</button>
                            </div>
                        </div>
                        ${this.drawnOfficeHtml()}
                        ${floors.map((list, i) => `
                            <div class="floor" aria-label="الطابق ${i + 1}">
                                <div class="floor-doors" style="grid-template-columns: repeat(${perFloor}, minmax(0, 1fr))">${list.join('')}</div>
                            </div>
                        `).join('')}
                    </div>
                `;
            },

            /** One piece of the building picture, placed inside `box`. All numbers are in picture units (924 x 2000). */
            pictureStyle([x, y, w, h], box) {
                const pct = n => `${+n.toFixed(4)}%`;
                return [
                    `left:${pct(((x - box[0]) / box[2]) * 100)}`,
                    `top:${pct(((y - box[1]) / box[3]) * 100)}`,
                    `width:${pct((w / box[2]) * 100)}`,
                    `height:${pct((h / box[3]) * 100)}`,
                    `background-size:${pct((BUILDING.width / w) * 100)} ${pct((BUILDING.height / h) * 100)}`,
                    `background-position:${pct(w < BUILDING.width ? (x / (BUILDING.width - w)) * 100 : 0)} ${pct((y / (BUILDING.height - h)) * 100)}`
                ].join(';');
            },

            /** A horizontal band of the picture: the office, a floor with two doors, or the pavement. */
            bandHtml(band, extraClass, label, content) {
                const box = [0, band[0], BUILDING.width, band[1] - band[0]];
                return `
                    <div class="bld-band ${extraClass}" style="aspect-ratio:${box[2]} / ${box[3]}" ${label ? `role="group" aria-label="${label}"` : ''}>
                        <div class="bld-pic bld-back" style="${this.pictureStyle(box, box)}" aria-hidden="true"></div>
                        ${content}
                    </div>
                `;
            },

            officeHtml() {
                const frames = [
                    { icon: 'fa-gear', label: 'الإعدادات', action: 'app.openSettingsModal()' },
                    { icon: 'fa-calendar-days', label: 'الجدول', action: 'app.showSchedule()' },
                    { icon: 'fa-cloud', label: 'السحابة', action: 'app.openSettingsModal()' }
                ];
                const archivedCount = this.data.classes.filter(c => c.archived && !c.deletedAt).length;
                const trashCount = this.data.classes.filter(c => c.deletedAt).length;
                return this.bandHtml(BUILDING.office, 'bld-office', 'الإدارة', `
                    <div class="bld-title">
                        <button onclick="app.toggleBuildingEdit()" class="bld-btn">${this.editBuilding ? 'تم' : 'تعديل'}</button>
                        <span role="button" tabindex="0" class="${this.centerName().length > 14 ? 'long' : ''}" onclick="app.openCenterNameModal()" onkeydown="if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); app.openCenterNameModal(); }" aria-label="اسم المركز: ${esc(this.centerName())}، اضغط لتغييره">${esc(this.centerName())}${this.editBuilding ? ' <i class="fa-solid fa-pen bld-title-pen" aria-hidden="true"></i>' : ''}</span>
                        <div class="bld-title-end">
                            <button onclick="app.openTrashModal()" class="bld-btn" title="الحذف وسلة المهملات" aria-label="الحذف وسلة المهملات"><span class="mac-trash" aria-hidden="true"></span> ${trashCount || ''}</button>
                        </div>
                    </div>
                    <div class="bld-frames">
                        ${frames.map(f => `<button onclick="${f.action}" class="bld-frame" title="${f.label}" aria-label="${f.label}"><i class="fa-solid ${f.icon}"></i></button>`).join('')}
                    </div>
                    <div class="bld-frames under-calendar">
                        <button onclick="app.openArchiveModal()" class="bld-frame" title="أرشيف الحلقات" aria-label="أرشيف الحلقات"><i class="fa-solid fa-box-archive"></i>${archivedCount ? `<b>${archivedCount}</b>` : ''}</button>
                    </div>
                    <button type="button" onclick="app.toggleTheme(event)" class="bld-window" aria-label="تبديل الوضع الليلي والنهاري" title="تبديل الوضع الليلي والنهاري"></button>
                    <button onclick="app.openOfficeModal()" class="bld-desk" title="مكتب الإدارة" aria-label="مكتب الإدارة"><span>الإدارة</span></button>
                `);
            },

            /** A circle's picture: its own photo if it has one, otherwise its sticker. */
            classVisualHtml(cls, extra = '') {
                const sticker = STICKERS[cls.sticker] || STICKERS.quran;
                return `<span class="sticker ${extra}" aria-hidden="true">${sticker.svg}</span>`;
            },

            /** One doorway: the two leaves are cut from the picture itself, so closed doors look untouched. */
            doorwayHtml(door, band, cls, isNew, timeline) {
                const box = [0, band[0], BUILDING.width, band[1] - band[0]];
                const [x, y, w, h] = door.rect;
                const at = `left:${((x / box[2]) * 100).toFixed(4)}%;top:${(((y - box[1]) / box[3]) * 100).toFixed(4)}%;width:${((w / box[2]) * 100).toFixed(4)}%;height:${((h / box[3]) * 100).toFixed(4)}%`;
                const slot = `left:${(((x + w / 2 - 170) / box[2]) * 100).toFixed(4)}%;width:${((340 / box[2]) * 100).toFixed(4)}%`;
                const outline = (from, width) => `polygon(${door.shape.map(([px, py]) => `${(((px - from) / width) * 100).toFixed(2)}% ${((py / h) * 100).toFixed(2)}%`).join(',')})`;
                const lamp = [x + door.seam - 22, door.lamp, 44, 46];
                if (!cls) {
                    // No circle here yet: the doorway is walled up with the building's own stone and its lantern is out.
                    const right = x > BUILDING.width / 2;
                    const dark = [right ? 424 : 0, box[1], 500, box[3]];
                    // Courses of clean stone from the office wall, cut along their joints so they stack without a visible seam.
                    const courses = [[532, 180, 186, 132], [165, 180, 186, 130], [532, 227, 186, 85]];
                    const total = courses.reduce((sum, c) => sum + c[3], 0);
                    let top = 0;
                    const stones = courses.map(source => {
                        const html = `<span class="bld-pic" style="${this.pictureStyle(source, source)};top:${(top / total * 100).toFixed(2)}%;height:${(source[3] / total * 100 + 0.2).toFixed(2)}%"></span>`;
                        top += source[3];
                        return html;
                    }).join('');
                    return `
                        <div class="bld-pic bld-off bld-unlit ${right ? 'right' : 'left'}" style="${this.pictureStyle(dark, box)}" aria-hidden="true"></div>
                        <div class="bld-door" style="${at}" aria-hidden="true">
                            <span class="bld-wall" style="clip-path:${outline(0, w)}">${stones}</span>
                            <span class="bld-pic bld-off bld-lamp" style="${this.pictureStyle(lamp, door.rect)}"></span>
                        </div>
                        ${isNew ? `
                            <div class="bld-slot" style="${slot}">
                                <button onclick="app.openClassModal()" class="bld-enter" aria-label="حلقة جديدة">
                                    <span class="bld-plate new"><i class="fa-solid fa-plus"></i><strong>حلقة جديدة</strong></span>
                                </button>
                            </div>
                        ` : ''}
                    `;
                }

                const theme = CLASS_THEMES[cls.theme] || CLASS_THEMES.indigo;
                const live = timeline.find(s => s.cls.id === cls.id && s.state === 'now');
                const today = timeline.find(s => s.cls.id === cls.id && s.state !== 'done');
                const leaf = (side, from, width) => `<span class="bld-pic bld-leaf ${side}" style="${this.pictureStyle([x + from, y, width, h], door.rect)};clip-path:${outline(from, width)}"></span>`;
                return `
                    <div class="bld-door" id="door_${cls.id}" style="${at}" aria-hidden="true">
                        <span class="bld-room" style="clip-path:${outline(0, w)}"></span>
                        ${leaf('left', 0, door.seam)}
                        ${leaf('right', door.seam, w - door.seam)}
                        <span class="bld-pic bld-lamp" style="${this.pictureStyle(lamp, door.rect)}"></span>
                    </div>
                    <div class="bld-slot" style="${slot}">
                        ${live ? '<span class="bld-glow" aria-hidden="true"></span>' : ''}
                        <button onclick="app.openDoor('${cls.id}', event)" class="bld-enter" aria-label="فتح ${esc(cls.name)}">
                            <span class="bld-plate">
                                ${this.classVisualHtml(cls, 'bld-sticker')}
                                <strong class="circle-name">${esc(cls.name)}</strong>
                                <small>${esc(cls.subject)}</small>
                            </span>
                        </button>
                        ${live ? '<span class="bld-badge now">الآن</span>' : (today ? `<span class="bld-badge" dir="ltr">${esc(today.start)}</span>` : '')}
                        ${this.editBuilding ? '<span class="door-edit" aria-hidden="true"><i class="fa-solid fa-pen"></i></span>' : ''}
                    </div>
                `;
            },

            centerName() {
                return this.data.settings?.centerName || 'مركز التحفيظ';
            },

            openCenterNameModal() {
                this.openModal('اسم المركز', `
                    <form onsubmit="event.preventDefault(); app.saveCenterName();" class="space-y-3">
                        <label for="centerNameInput" class="block text-xs font-bold text-slate-700">الاسم الذي يظهر أعلى المبنى</label>
                        <input id="centerNameInput" type="text" maxlength="40" value="${esc(this.data.settings?.centerName || '')}" placeholder="مركز التحفيظ" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base">
                        <p class="text-xs text-slate-500">اتركه فارغًا ليعود إلى «مركز التحفيظ».</p>
                        <button type="submit" class="w-full p-3 rounded-xl bg-indigo-600 text-white text-sm font-bold">حفظ الاسم</button>
                    </form>
                `);
                setTimeout(() => document.getElementById('centerNameInput')?.select(), 50);
            },

            saveCenterName() {
                this.data.settings.centerName = document.getElementById('centerNameInput').value.trim().slice(0, 40);
                this.saveData();
                this.closeModal();
                this.renderDashboard();
                this.showToast('تم حفظ اسم المركز');
            },

            renderHomeHero() {
                const box = document.getElementById('schoolBuilding');
                // A door that is opening must not be redrawn under the teacher's finger.
                if (!box || this.doorOpening) return;
                box.classList.toggle('pictured', this.homeStyle === 'antique');
                box.innerHTML = this.homeStyle === 'antique' ? this.antiqueBuildingHtml() : this.drawnBuildingHtml();
            },

            /** The home page design is a choice of this device, like the day and night mode. */
            setRiwaya(riwaya) {
                this.riwaya = riwaya === 'hafs' ? 'hafs' : 'warsh';
                localStorage.setItem('moallemkit_riwaya', this.riwaya);
                sfx.play('click');
                document.querySelectorAll('[data-riwaya]').forEach(btn => {
                    btn.setAttribute('aria-pressed', String(btn.dataset.riwaya === this.riwaya));
                });
                this.loadQuran(this.riwaya).then(() => this.renderClassWorkspace?.()).catch(() => {});
            },

            setNumeralStyle(style) {
                this.numeralStyle = style === 'indian' ? 'indian' : 'arabic';
                localStorage.setItem('moallemkit_numerals', this.numeralStyle);
                sfx.play('click');
                document.querySelectorAll('[data-numeral-style]').forEach(btn => {
                    btn.setAttribute('aria-pressed', String(btn.dataset.numeralStyle === this.numeralStyle));
                });
            },

            setHomeStyle(style) {
                this.homeStyle = style === 'antique' ? 'antique' : 'drawn';
                localStorage.setItem(this.HOME_STYLE_KEY, this.homeStyle);
                sfx.play('click');
                this.renderHomeHero();
                document.querySelectorAll('[data-home-style]').forEach(btn => {
                    btn.setAttribute('aria-pressed', String(btn.dataset.homeStyle === this.homeStyle));
                });
            },

            antiqueBuildingHtml() {
                const classes = this.activeClasses();
                const timeline = this.todayTimeline();
                // Two doors on every floor, and always one free doorway for a new circle.
                const floorCount = Math.max(2, Math.ceil((classes.length + 1) / 2));
                const floors = Array.from({ length: floorCount }, (_, i) => {
                    const floor = BUILDING.floors[i % BUILDING.floors.length];
                    const doors = floor.doors.map((door, j) => {
                        const n = i * 2 + j;
                        return this.doorwayHtml(door, floor.band, classes[n], n === classes.length, timeline);
                    });
                    return this.bandHtml(floor.band, 'bld-floor', `الطابق ${i + 1}`, doors.join(''));
                });
                return `<div class="bld">${this.officeHtml()}${floors.join('')}${this.bandHtml(BUILDING.pavement, 'bld-pavement', '', '')}</div>`;
            },

            toggleBuildingEdit() {
                this.editBuilding = !this.editBuilding;
                this.renderHomeHero();
            },

            /** Everything that can be done to a circle from the home page, reached through "تعديل". */
            openClassActions(classId) {
                const cls = this.data.classes.find(c => c.id === classId);
                if (!cls) return;
                const actions = [
                    ['fa-pen', 'تعديل الحلقة', 'الاسم والمواعيد والصورة', `app.openClassModal('${cls.id}')`],
                    ['fa-share-nodes', 'إرسال الحلقة', 'ملف فيه طلابها وسجلاتها لمحفّظ آخر أو جهاز آخر', `app.confirmSendClass('${cls.id}')`],
                    ['fa-copy', 'نسخ الحلقة', 'نسخة بالطلاب والإعدادات دون السجلات', `app.closeModal(); app.duplicateClass('${cls.id}')`],
                    ['fa-box-archive', 'أرشفة الحلقة', 'تُخفى من الواجهة وتبقى في الأرشيف', `app.archiveClass('${cls.id}')`],
                    ['fa-trash', 'حذف الحلقة', 'تُنقل إلى سلة المهملات ويمكن استعادتها', `app.confirmTrashClass('${cls.id}')`]
                ];
                this.openModal(esc(cls.name), `
                    <div class="space-y-2">
                        ${actions.map(([icon, title, text, action]) => `
                            <button onclick="${action}" class="w-full flex items-center gap-3 text-right p-3 rounded-xl border ${icon === 'fa-trash' ? 'bg-rose-50 border-rose-200' : 'bg-slate-50 border-slate-200'}">
                                <span class="w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0 ${icon === 'fa-trash' ? 'bg-rose-600' : 'bg-indigo-600'}"><i class="fa-solid ${icon}"></i></span>
                                <span><strong class="block text-sm ${icon === 'fa-trash' ? 'text-rose-700' : 'text-slate-900'}">${title}</strong><span class="text-xs text-slate-500">${text}</span></span>
                            </button>
                        `).join('')}
                    </div>
                `);
            },

            confirmSendClass(classId) {
                const cls = this.data.classes.find(c => c.id === classId);
                if (!cls) return;
                this.openModal('إرسال الحلقة', `
                    <div class="space-y-4 text-sm text-slate-600">
                        <p>سيُجهَّز ملف فيه <b>${esc(cls.name)}</b> كاملة: ${cls.students.length} طلاب مع هواتف أوليائهم وصورهم وسجلاتهم. أرسله إلى من تثق به فقط.</p>
                        <p class="text-xs text-slate-500">من يستلمه يفتح التطبيق، ثم الإعدادات، ثم يستورد الملف، فتُضاف الحلقة إلى حلقاته دون أن يتغير شيء عنده.</p>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button onclick="app.sendClass('${cls.id}')" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">إرسال الملف</button>
                        </div>
                    </div>
                `);
            },

            /** Opens the phone's share sheet with the file, or downloads it where sharing files is not possible. */
            async sendClass(classId) {
                const cls = this.data.classes.find(c => c.id === classId);
                if (!cls) return;
                const text = JSON.stringify({ kind: CLASS_FILE_KIND, class: cls });
                const name = `${cls.name.replace(/[\s/\\:*?"<>|]+/g, '_')}`;
                this.closeModal();
                // Some browsers share text files but not JSON; the content is the same.
                const files = [['json', 'application/json'], ['txt', 'text/plain']].map(([ext, type]) => new File([text], `${name}.${ext}`, { type }));
                const file = files.find(f => navigator.canShare?.({ files: [f] }));
                if (file) {
                    try {
                        await navigator.share({ files: [file], title: cls.name });
                        return;
                    } catch (e) {
                        if (e.name === 'AbortError') return;
                    }
                }
                this.downloadBlob(text, 'application/json', `${name}.json`);
                this.showToast('حُمّل ملف الحلقة، أرسله من تنزيلاتك');
            },

            /** A received circle is added beside the others; nothing already here is replaced. */
            confirmReceiveClass(raw) {
                const [cls] = sanitizeData({ classes: [raw] }).classes;
                if (this.data.classes.some(c => c.id === cls.id)) cls.id = `cls_${Date.now()}`;
                Object.assign(cls, { archived: false, deletedAt: '' });
                this.receivedClass = cls;
                this.openModal('إضافة حلقة مستلمة', `
                    <div class="space-y-4">
                        <p class="text-sm text-slate-600">ستُضاف <b>${esc(cls.name)}</b> وفيها ${cls.students.length} طلاب إلى حلقاتك. لن يتغير شيء من بياناتك الحالية.</p>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button onclick="app.receiveClass()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">إضافة الحلقة</button>
                        </div>
                    </div>
                `);
            },

            receiveClass() {
                if (!this.receivedClass) return;
                this.data.classes.push(this.receivedClass);
                this.receivedClass = null;
                this.saveData();
                this.closeModal();
                this.showDashboard();
                this.showToast('أُضيفت الحلقة');
            },

            /** Both leaves swing inward from the middle while the view moves through the doorway. */
            openDoor(classId, event) {
                if (this.doorOpening) return;
                sfx.play('click');
                if (this.editBuilding) {
                    this.openClassActions(classId);
                    return;
                }
                const door = document.getElementById(`door_${classId}`);
                const building = door?.closest('.bld');
                const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (!door || reduced || document.visibilityState !== 'visible') {
                    this.openClass(classId, 'seating');
                    return;
                }
                this.doorOpening = true;
                if (!building) {
                    // The drawn building: one leaf swings on its hinge, then the building zooms in on the door, as in the antique one.
                    const school = door.closest('.school');
                    if (school) {
                        const d = door.getBoundingClientRect();
                        const s = school.getBoundingClientRect();
                        school.style.transformOrigin = `${d.left - s.left + d.width / 2}px ${d.top - s.top + d.height * 0.6}px`;
                        school.classList.add('entering-door');
                    }
                    door.classList.add('open');
                    setTimeout(() => {
                        this.doorOpening = false;
                        this.openClass(classId, 'seating');
                    }, 850);
                    return;
                }
                const d = door.getBoundingClientRect();
                const b = building.getBoundingClientRect();
                building.style.transformOrigin = `${d.left - b.left + d.width / 2}px ${d.top - b.top + d.height * 0.6}px`;
                door.classList.add('open');
                door.nextElementSibling?.classList.add('opening');
                building.classList.add('entering-door');
                setTimeout(() => {
                    this.doorOpening = false;
                    this.openClass(classId, 'seating');
                }, 850);
            },

            openOfficeModal() {
                const classes = this.data.classes;
                const students = classes.reduce((sum, c) => sum + c.students.length, 0);
                const rates = classes.map(c => this.getClassAttendanceRate(c)).filter(r => r !== null);
                const average = rates.length ? Math.round(rates.reduce((a, b) => a + b, 0) / rates.length) : null;
                const logs = classes.reduce((sum, c) => sum + (c.behaviorLogs || []).length, 0);
                const tiles = [
                    ['الحلقات', classes.length, 'fa-door-open'],
                    ['الطلاب', students, 'fa-user-graduate'],
                    ['متوسط الحضور', fmtPct(average), 'fa-calendar-check'],
                    ['سجلات السلوك', logs, 'fa-medal']
                ];
                this.openModal('مكتب الإدارة', `
                    <div class="grid grid-cols-2 gap-3">
                        ${tiles.map(([label, value, icon]) => `
                            <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                                <i class="fa-solid ${icon} text-indigo-600"></i>
                                <div class="text-2xl font-extrabold text-slate-900 mt-1">${value}</div>
                                <div class="text-xs font-bold text-slate-500">${label}</div>
                            </div>
                        `).join('')}
                    </div>
                    <button onclick="app.openArchiveModal()" class="mt-3 w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-800"><span><i class="fa-solid fa-box-archive text-indigo-600 ml-2"></i>أرشيف الحلقات</span><span class="text-xs text-slate-500">${this.data.classes.filter(c => c.archived && !c.deletedAt).length}</span></button>
                `);
            },

            /* ==========================================
               INSIDE THE CLASSROOM: DESKS ON THE FLOOR
               ========================================== */
            /** Boys in blue, girls in pink: used for the frame and the default picture. */
            genderClass(st) {
                return st.gender === 'ذكر' ? 'g-male' : (st.gender === 'أنثى' ? 'g-female' : '');
            },

            photoHtml(st) {
                if (st.photo) return `<img src="${esc(st.photo)}" alt="">`;
                const [bg, body] = st.gender === 'ذكر' ? ['#dbeafe', '#3b82f6'] : (st.gender === 'أنثى' ? ['#fce7f3', '#db2777'] : ['#dfe3e0', '#9aa5a1']);
                return `
                    <svg viewBox="0 0 60 60" aria-hidden="true">
                        <rect width="60" height="60" fill="${bg}"></rect>
                        <circle cx="30" cy="24" r="12" fill="${body}"></circle>
                        <path d="M9 60c0-14 9-21 21-21s21 7 21 21z" fill="${body}"></path>
                    </svg>
                `;
            },

            seatPlan(cls) {
                const occupied = {};
                cls.students.forEach(st => {
                    if (st.seatIndex === undefined || occupied[st.seatIndex]) st.seatIndex = this.nextFreeSeat(cls);
                    occupied[st.seatIndex] = st;
                });
                const highest = cls.students.reduce((max, st) => Math.max(max, st.seatIndex), -1);
                const rows = Math.max(3, Math.ceil(Math.max(cls.students.length, highest + 1) / DESKS_PER_ROW));
                return { occupied, total: rows * DESKS_PER_ROW };
            },

            shortName(name) {
                const parts = name.trim().split(/\s+/);
                return parts.length > 2 ? `${parts[0]} ${parts[parts.length - 1]}` : name;
            },

            deskHtml(cls, st, options = {}) {
                const att = this.getStudentAttendanceStats(cls, st.id);
                const beh = this.getStudentBehaviorStats(cls, st.id);
                const behaviorLevel = Math.max(8, Math.min(100, 50 + beh.net * 6));
                return `
                    <div class="desk-cell ${options.selected ? 'selected' : ''} ${this.genderClass(st)}" data-seat="${st.seatIndex}" data-student="${st.id}"
                        role="button" tabindex="0" onclick="${options.action}" aria-label="${esc(st.name)}${options.ribbonText ? `: ${options.ribbonText}` : ''}">
                        <div class="desk">
                            <div class="desk-name">${esc(this.shortName(st.name))}</div>
                            <div class="desk-top">
                                <div class="desk-photo ${this.genderClass(st)}">${this.photoHtml(st)}</div>
                                ${options.ribbonText ? '' : `
                                    <div class="desk-bars" aria-hidden="true">
                                        <span class="bar" title="الحضور"><i class="good" style="height: ${att.rate ?? 0}%"></i></span>
                                        <span class="bar" title="السلوك"><i class="${beh.net >= 0 ? 'good' : 'warn'}" style="height: ${behaviorLevel}%"></i></span>
                                    </div>
                                `}
                            </div>
                        </div>
                        ${options.ribbonText
                            ? `<div class="desk-ribbon ${options.ribbonClass || ''}" ${options.ribbonColor ? `style="background:${options.ribbonColor}"` : ''}>${esc(options.ribbonText)}</div>`
                            : '<div class="desk-stool" aria-hidden="true"></div>'}
                        ${options.badge ? `<span class="desk-badge">${esc(options.badge)}</span>` : ''}
                    </div>
                `;
            },

            floorHtml(cls, makeDesk, emptyAction = null) {
                const { occupied, total } = this.seatPlan(cls);
                if (!cls.students.length) {
                    return `
                        <div class="class-floor empty-floor">
                            <i class="fa-solid fa-chair"></i>
                            <p>الحلقة فارغة، أضف طلابك ليجلسوا هنا</p>
                            <button onclick="app.openBulkStudentsModal()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">إضافة الطلاب</button>
                        </div>
                    `;
                }
                return `
                    <div class="class-floor ${emptyAction ? 'rearranging' : ''}">
                        <div class="desk-grid">
                            ${Array.from({ length: total }, (_, seat) => {
                                const st = occupied[seat];
                                if (st) return makeDesk(st);
                                return emptyAction
                                    ? `<div class="desk-empty" data-seat="${seat}" role="button" tabindex="0" onclick="${emptyAction(seat)}" aria-label="مقعد فارغ ${seat + 1}"><i class="fa-solid fa-plus"></i></div>`
                                    : '<div class="desk-gap" aria-hidden="true"></div>';
                            }).join('')}
                        </div>
                    </div>
                `;
            },

            classToolbar(buttons) {
                return `<div class="class-toolbar no-print">${buttons}</div>`;
            },

            renderSeatingTab(cls, container) {
                const rearranging = this.rearrangeMode;
                const source = this.selectedSwapStudentId;
                const makeDesk = st => this.deskHtml(cls, st, {
                    selected: source === st.id,
                    action: rearranging ? `app.pickSeat('${st.id}')` : `app.openStudentProfileModal('${st.id}')`
                });

                container.innerHTML = `
                    <div class="animate-pop">
                        ${this.classToolbar(`
                            <button onclick="app.toggleRearrange()" class="tool-btn ${rearranging ? 'active' : ''}"><i class="fa-solid fa-up-down-left-right"></i><span>${rearranging ? 'تم' : 'ترتيب المقاعد'}</span></button>
                            ${rearranging ? `
                                <button onclick="app.randomizeSeating()" class="tool-btn"><i class="fa-solid fa-shuffle"></i><span>عشوائي</span></button>
                                <button onclick="app.resetSeatingOrder()" class="tool-btn"><i class="fa-solid fa-arrow-down-a-z"></i><span>أبجدي</span></button>
                            ` : `
                                <button onclick="app.openMessageMenu()" class="tool-btn"><i class="fa-solid fa-envelope"></i><span>مراسلة</span></button>
                            `}
                        `)}
                        ${rearranging ? '<p class="floor-hint no-print">اسحب المقعد إلى مكان آخر، أو اضغط طالبًا ثم اضغط المكان الجديد</p>' : ''}
                        ${this.floorHtml(cls, makeDesk, rearranging ? seat => `app.moveStudentToDesk(${seat})` : null)}
                    </div>
                `;
                if (rearranging) this.bindSeatDrag(container);
            },

            toggleRearrange() {
                this.rearrangeMode = !this.rearrangeMode;
                this.selectedSwapStudentId = null;
                this.renderClassWorkspace();
            },

            pickSeat(studentId) {
                if (this.selectedSwapStudentId && this.selectedSwapStudentId !== studentId) {
                    const target = this.getActiveClass().students.find(s => s.id === studentId);
                    this.moveStudentToDesk(target.seatIndex);
                    return;
                }
                this.startSeatSwap(studentId);
            },

            /** Dragging works with mouse and touch through pointer events. */
            bindSeatDrag(container) {
                const floor = container.querySelector('.class-floor');
                if (!floor) return;
                let drag = null;
                floor.addEventListener('pointerdown', event => {
                    const cell = event.target.closest('.desk-cell');
                    if (!cell) return;
                    drag = { cell, id: cell.dataset.student, x: event.clientX, y: event.clientY, moved: false };
                    cell.setPointerCapture(event.pointerId);
                });
                floor.addEventListener('pointermove', event => {
                    if (!drag) return;
                    const dx = event.clientX - drag.x;
                    const dy = event.clientY - drag.y;
                    if (!drag.moved && Math.hypot(dx, dy) < 8) return;
                    drag.moved = true;
                    drag.cell.classList.add('dragging');
                    drag.cell.style.transform = `translate(${dx}px, ${dy}px) scale(1.06)`;
                });
                const finish = event => {
                    if (!drag) return;
                    const { cell, id, moved } = drag;
                    drag = null;
                    if (!moved) return;
                    cell.style.visibility = 'hidden';
                    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-seat]');
                    cell.style.visibility = '';
                    cell.style.transform = '';
                    cell.classList.remove('dragging');
                    this.suppressSeatClick = true;
                    setTimeout(() => { this.suppressSeatClick = false; }, 50);
                    if (target && Number(target.dataset.seat) !== Number(cell.dataset.seat)) {
                        this.selectedSwapStudentId = id;
                        this.moveStudentToDesk(Number(target.dataset.seat));
                    }
                };
                floor.addEventListener('pointerup', finish);
                floor.addEventListener('pointercancel', finish);
                floor.addEventListener('click', event => {
                    if (this.suppressSeatClick) {
                        event.stopPropagation();
                        event.preventDefault();
                    }
                }, true);
            },

            toggleBehaviorSelect() {
                this.behaviorSelectMode = !this.behaviorSelectMode;
                this.selectedBehaviorStudentIds = [];
                this.renderClassWorkspace();
            },

            /** Photos are reduced to a small square so hundreds fit in browser storage. */
            onStudentPhotoChosen(event) {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (!file) return;
                const fail = () => this.showToast('تعذر قراءة الصورة', 'error');
                const reader = new FileReader();
                reader.onerror = fail;
                reader.onload = () => {
                    const image = new Image();
                    image.onerror = fail;
                    image.onload = () => {
                        const size = 120;
                        const side = Math.min(image.width, image.height);
                        const canvas = document.createElement('canvas');
                        canvas.width = size;
                        canvas.height = size;
                        canvas.getContext('2d').drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
                        this.studentPhotoDraft = canvas.toDataURL('image/jpeg', 0.72);
                        this.refreshPhotoPreview();
                    };
                    image.src = reader.result;
                };
                reader.readAsDataURL(file);
            },

            refreshPhotoPreview() {
                const box = document.getElementById('stuPhotoPreview');
                if (box) box.innerHTML = this.photoHtml({ photo: this.studentPhotoDraft });
            },

            removeStudentPhoto() {
                this.studentPhotoDraft = '';
                this.refreshPhotoPreview();
            },

            /* ==========================================
               SETTINGS THE TEACHER CAN CUSTOMIZE
               ========================================== */
            settings() {
                if (!this.data.settings) this.data.settings = cleanSettings({});
                return this.data.settings;
            },

            attendanceTypes() {
                return this.settings().attendanceTypes;
            },

            attendanceType(id) {
                return this.attendanceTypes().find(t => t.id === id) || null;
            },

            /** What a status means for the attendance rate: present, absent, late or excused. */
            attendanceMeaning(status) {
                return this.attendanceType(status)?.countsAs || null;
            },

            behaviorTypes() {
                return this.settings().behaviorTypes;
            },

            gradeLevelFor(pct) {
                const levels = [...this.settings().gradeLevels].sort((a, b) => b.min - a.min);
                const index = levels.findIndex(l => pct >= l.min);
                const level = levels[index === -1 ? levels.length - 1 : index];
                const tones = ['bg-emerald-100 text-emerald-700', 'bg-indigo-100 text-indigo-700', 'bg-sky-100 text-sky-700', 'bg-amber-100 text-amber-800', 'bg-rose-100 text-rose-700'];
                const position = levels.length > 1 ? Math.round((Math.max(index, 0) / (levels.length - 1)) * (tones.length - 1)) : 0;
                return { label: level?.label || '', badgeClass: tones[position] };
            },

            attendanceKey() {
                return this.selectedLesson > 1 ? `${this.selectedDate}~${this.selectedLesson}` : this.selectedDate;
            },

            shiftAttendanceDate(days) {
                const [y, m, d] = this.selectedDate.split('-').map(Number);
                const date = new Date(y, m - 1, d + days);
                this.selectedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
                this.renderClassWorkspace();
            },

            editorRow(content) {
                return `<div class="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2">${content}</div>`;
            },

            openCustomizeModal(kind) {
                const field = 'px-2 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold';
                const removeBtn = index => `<button type="button" onclick="app.removeCustomRow('${kind}', ${index})" title="حذف" class="w-9 h-9 rounded-lg bg-white border border-slate-200 text-rose-600 shrink-0"><i class="fa-solid fa-xmark"></i></button>`;
                const s = this.settings();
                const config = {
                    attendance: {
                        title: 'أنواع الحضور',
                        hint: 'لكل نوع اسم ولون، ويُحتسب في النسبة كحاضر أو غائب أو متأخر أو مستأذن.',
                        rows: s.attendanceTypes.map((t, i) => this.editorRow(`
                            <input type="color" aria-label="اللون" value="${esc(t.color)}" onchange="app.updateCustomRow('attendance', ${i}, 'color', this.value)" class="w-9 h-9 rounded-lg border border-slate-200 shrink-0">
                            <input type="text" aria-label="الاسم" value="${esc(t.label)}" onchange="app.updateCustomRow('attendance', ${i}, 'label', this.value)" class="${field} flex-1 min-w-0">
                            <select aria-label="يُحتسب" onchange="app.updateCustomRow('attendance', ${i}, 'countsAs', this.value)" class="${field}">
                                ${[['present', 'حاضر'], ['absent', 'غائب'], ['late', 'متأخر'], ['excused', 'مستأذن']].map(([v, l]) => `<option value="${v}" ${t.countsAs === v ? 'selected' : ''}>${l}</option>`).join('')}
                            </select>
                            ${removeBtn(i)}
                        `))
                    },
                    behavior: {
                        title: 'أنواع السلوك',
                        hint: 'السلوك الإيجابي بنقاط موجبة، والسلبي بنقاط سالبة.',
                        rows: s.behaviorTypes.map((t, i) => this.editorRow(`
                            <select aria-label="الأيقونة" onchange="app.updateCustomRow('behavior', ${i}, 'icon', this.value)" class="${field} w-16">
                                ${BEHAVIOR_ICONS.map(ic => `<option value="${ic}" ${t.icon === ic ? 'selected' : ''}>${BEHAVIOR_ICON_NAMES[ic] || ic}</option>`).join('')}
                            </select>
                            <input type="text" aria-label="الاسم" value="${esc(t.label)}" onchange="app.updateCustomRow('behavior', ${i}, 'label', this.value)" class="${field} flex-1 min-w-0">
                            <input type="number" aria-label="النقاط" value="${t.points}" min="-10" max="10" onchange="app.updateCustomRow('behavior', ${i}, 'points', this.value)" class="${field} w-16 text-center">
                            ${removeBtn(i)}
                        `))
                    },
                    levels: {
                        title: 'مستويات التقدير',
                        hint: 'التقدير الذي يأخذه الطالب حين تبلغ نسبته الحد الأدنى أو أكثر، مثل ممتاز أو A.',
                        rows: s.gradeLevels.map((l, i) => this.editorRow(`
                            <input type="text" aria-label="التقدير" value="${esc(l.label)}" onchange="app.updateCustomRow('levels', ${i}, 'label', this.value)" class="${field} flex-1 min-w-0">
                            <span class="text-xs font-bold text-slate-500 shrink-0">من</span>
                            <input type="number" aria-label="الحد الأدنى" value="${l.min}" min="0" max="100" onchange="app.updateCustomRow('levels', ${i}, 'min', this.value)" class="${field} w-20 text-center">
                            <span class="text-xs font-bold text-slate-500">%</span>
                            ${removeBtn(i)}
                        `))
                    },
                    fields: {
                        title: 'حقول الطالب المخصصة',
                        hint: 'حقول إضافية تظهر في بطاقة كل طالب، مثل فصيلة الدم أو رقم الحافلة.',
                        rows: s.studentFields.map((f, i) => this.editorRow(`
                            <input type="text" aria-label="اسم الحقل" value="${esc(f.label)}" onchange="app.updateCustomRow('fields', ${i}, 'label', this.value)" class="${field} flex-1 min-w-0">
                            ${removeBtn(i)}
                        `))
                    }
                }[kind];

                this.customizeKind = kind;
                this.openModal(config.title, `
                    <div class="space-y-3">
                        <p class="text-xs text-slate-500">${config.hint}</p>
                        <div class="space-y-2">${config.rows.join('') || '<p class="text-xs text-slate-500">لا توجد عناصر.</p>'}</div>
                        <div class="flex justify-between gap-2 pt-2">
                            <button onclick="app.addCustomRow('${kind}')" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">+ إضافة</button>
                            <button onclick="app.openSettingsModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">رجوع</button>
                        </div>
                    </div>
                `);
            },

            customList(kind) {
                const s = this.settings();
                return { attendance: s.attendanceTypes, behavior: s.behaviorTypes, levels: s.gradeLevels, fields: s.studentFields }[kind];
            },

            updateCustomRow(kind, index, key, value) {
                const row = this.customList(kind)[index];
                if (!row) return;
                row[key] = ['points', 'min'].includes(key) ? Number(value) || 0 : value;
                if (kind === 'behavior' && key === 'points') row.type = row.points < 0 ? 'negative' : 'positive';
                this.data.settings = cleanSettings(this.data.settings);
                this.saveData();
            },

            addCustomRow(kind) {
                const id = `${kind.slice(0, 3)}_${Date.now()}`;
                const row = {
                    attendance: { id, label: 'نوع جديد', color: '#7a5c7e', countsAs: 'present' },
                    behavior: { id, label: 'سلوك جديد', points: 1, type: 'positive', icon: 'fa-star' },
                    levels: { label: 'تقدير جديد', min: 50 },
                    fields: { id, label: 'حقل جديد' }
                }[kind];
                this.customList(kind).push(row);
                this.saveData();
                this.openCustomizeModal(kind);
            },

            removeCustomRow(kind, index) {
                const list = this.customList(kind);
                if (list.length <= 1 && kind !== 'fields') {
                    this.showToast('يجب أن يبقى عنصر واحد على الأقل', 'error');
                    return;
                }
                list.splice(index, 1);
                this.saveData();
                this.openCustomizeModal(kind);
            },

            /* ==========================================
               PASSCODE LOCK
               ========================================== */
            async hashPasscode(code) {
                const text = `moallemkit:${code}`;
                if (crypto?.subtle) {
                    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
                    return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
                }
                // Fallback for browsers without Web Crypto on local files.
                let hash = 2166136261;
                for (const ch of text) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619);
                return `fnv${(hash >>> 0).toString(16)}`;
            },

            openPasscodeModal() {
                const hasCode = Boolean(this.settings().passcodeHash);
                this.openModal('رمز الدخول', `
                    <form onsubmit="event.preventDefault(); app.savePasscode();" class="space-y-3">
                        <p class="text-xs text-slate-500">يُطلب الرمز عند فتح التطبيق. يمنع الاطلاع العابر على الجهاز، لكنه لا يشفّر البيانات.</p>
                        ${hasCode ? '<input type="password" inputmode="numeric" id="pinOld" required placeholder="الرمز الحالي" class="w-full px-3 py-2 border border-slate-300 rounded-xl text-center tracking-widest">' : ''}
                        <input type="password" inputmode="numeric" id="pinNew" pattern="[0-9]{4,8}" placeholder="${hasCode ? 'الرمز الجديد (اتركه فارغًا للإلغاء)' : 'رمز من 4 إلى 8 أرقام'}" ${hasCode ? '' : 'required'} class="w-full px-3 py-2 border border-slate-300 rounded-xl text-center tracking-widest">
                        <input type="password" inputmode="numeric" id="pinRepeat" placeholder="أعد كتابة الرمز" class="w-full px-3 py-2 border border-slate-300 rounded-xl text-center tracking-widest">
                        <div class="flex justify-end gap-2">
                            <button type="button" onclick="app.openSettingsModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">رجوع</button>
                            <button type="submit" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">حفظ</button>
                        </div>
                    </form>
                `);
            },

            async savePasscode() {
                const s = this.settings();
                const value = id => document.getElementById(id)?.value.trim() || '';
                if (s.passcodeHash && await this.hashPasscode(value('pinOld')) !== s.passcodeHash) {
                    this.showToast('الرمز الحالي غير صحيح', 'error');
                    return;
                }
                const next = value('pinNew');
                if (next && !/^\d{4,8}$/.test(next)) {
                    this.showToast('الرمز من 4 إلى 8 أرقام', 'error');
                    return;
                }
                if (next !== value('pinRepeat')) {
                    this.showToast('الرمزان غير متطابقين', 'error');
                    return;
                }
                s.passcodeHash = next ? await this.hashPasscode(next) : '';
                this.saveData();
                this.showToast(next ? 'تم تفعيل رمز الدخول' : 'تم إلغاء رمز الدخول');
                this.openSettingsModal();
            },

            showLockScreen() {
                if (!this.settings().passcodeHash || document.getElementById('lockScreen')) return;
                document.body.insertAdjacentHTML('beforeend', `
                    <div id="lockScreen" class="lock-screen" role="dialog" aria-modal="true" aria-label="أدخل رمز الدخول">
                        <form onsubmit="event.preventDefault(); app.unlock();" class="lock-card">
                            <i class="fa-solid fa-lock text-2xl text-indigo-600"></i>
                            <h2 class="text-lg font-extrabold text-slate-900">أدخل رمز الدخول</h2>
                            <input id="lockInput" type="password" inputmode="numeric" autocomplete="off" aria-label="رمز الدخول" class="w-full px-3 py-3 border border-slate-300 rounded-xl text-center text-xl tracking-[0.5em]">
                            <button type="submit" class="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-bold">فتح</button>
                            <p id="lockError" class="text-xs font-bold text-rose-600 min-h-[1rem]"></p>
                        </form>
                    </div>
                `);
                setTimeout(() => document.getElementById('lockInput')?.focus(), 50);
            },

            async unlock() {
                const input = document.getElementById('lockInput');
                if (await this.hashPasscode(input.value.trim()) === this.settings().passcodeHash) {
                    document.getElementById('lockScreen')?.remove();
                    return;
                }
                input.value = '';
                document.getElementById('lockError').textContent = 'الرمز غير صحيح';
            },

            /* ==========================================
               CLASSES: PHOTO, ARCHIVE, COPY
               ========================================== */
            activeClasses() {
                return this.data.classes.filter(c => !c.archived && !c.deletedAt);
            },

            onClassPhotoChosen(event) {
                this.readPhoto(event, url => {
                    this.classPhotoDraft = url;
                    const box = document.getElementById('clsPhotoPreview');
                    if (box) box.innerHTML = url ? `<img src="${esc(url)}" alt="">` : '<i class="fa-regular fa-image text-xl text-slate-400"></i>';
                });
            },

            /** Shared by student and class photos: a small square JPEG kept inside the data. */
            readPhoto(event, done) {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (!file) return;
                const fail = () => this.showToast('تعذر قراءة الصورة', 'error');
                const reader = new FileReader();
                reader.onerror = fail;
                reader.onload = () => {
                    const image = new Image();
                    image.onerror = fail;
                    image.onload = () => {
                        const size = 120;
                        const side = Math.min(image.width, image.height);
                        const canvas = document.createElement('canvas');
                        canvas.width = size;
                        canvas.height = size;
                        canvas.getContext('2d').drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
                        done(canvas.toDataURL('image/jpeg', 0.72));
                    };
                    image.src = reader.result;
                };
                reader.readAsDataURL(file);
            },

            archiveClass(classId, archived = true) {
                const cls = this.data.classes.find(c => c.id === classId);
                if (!cls) return;
                cls.archived = archived;
                this.saveData();
                this.closeModal();
                this.showDashboard();
                this.showToast(archived ? 'نُقلت الحلقة إلى الأرشيف' : 'أُعيدت الحلقة من الأرشيف');
            },

            duplicateClass(classId) {
                const source = this.data.classes.find(c => c.id === classId);
                if (!source) return;
                const stamp = Date.now();
                const copy = JSON.parse(JSON.stringify(source));
                Object.assign(copy, {
                    id: `cls_${stamp}`,
                    name: `نسخة من ${source.name}`,
                    archived: false,
                    attendance: {},
                    behaviorLogs: [],
                    grades: {},
                    quranRecords: {},
                    archivedStudents: [],
                    sessions: (source.sessions || []).map((s, i) => ({ ...s, id: `ses_${stamp}_${i}` })),
                    students: source.students.map((st, i) => ({ ...st, id: `stu_${stamp}_${i}` }))
                });
                this.data.classes.push(copy);
                this.saveData();
                this.renderDashboard();
                this.showToast('تم نسخ الحلقة بطلابه وإعداداته، دون السجلات');
            },

            /* ===== Classroom tools: a random picker, groups, a timer and a letters card. Nothing here is saved. ===== */
            openClassTools(classId) {
                this.toolsClassId = classId;
                this.classTool = null;
                this.toolTimer = this.toolTimer || { total: 300, left: 300, running: false, handle: null };
                this.openModal('أدوات الحصة', '<div id="classToolsBody"></div>');
                this.renderClassTools();
            },

            toolsClass() {
                return this.data.classes.find(c => c.id === this.toolsClassId) || null;
            },

            renderClassTools() {
                const body = document.getElementById('classToolsBody');
                const cls = this.toolsClass();
                if (!body || !cls) return;
                const back = '<button type="button" onclick="app.classTool = null; app.renderClassTools()" class="cbtn">رجوع إلى الأدوات</button>';
                const tools = [
                    ['pick', 'fa-dice', 'اختيار عشوائي', 'يختار طالبًا لم يُختر بعد'],
                    ['groups', 'fa-people-group', 'تقسيم المجموعات', 'يوزّع الطلاب على فرق'],
                    ['timer', 'fa-stopwatch', 'المؤقت', 'للأنشطة والتسميع'],
                    ['letters', 'fa-font', 'بطاقة الحروف', 'حرف عشوائي مع كلمات']
                ];
                let inner;
                if (!this.classTool) {
                    inner = `<div class="grid grid-cols-2 gap-2">${tools.map(([key, icon, label, hint]) => `
                        <button type="button" onclick="app.classTool = '${key}'; app.renderClassTools()" class="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-right">
                            <i class="fa-solid ${icon} text-4xl text-indigo-600 w-12 text-center shrink-0"></i>
                            <span class="min-w-0">
                                <span class="block text-sm font-extrabold text-slate-800">${label}</span>
                                <span class="block text-[11px] text-slate-500">${hint}</span>
                            </span>
                        </button>`).join('')}</div>`;
                } else if (this.classTool === 'pick') {
                    const names = cls.students.map(st => ({ id: st.id, name: st.name }));
                    const pool = (this.pickPool || []).filter(id => names.some(n => n.id === id));
                    if (!this.pickPool || !pool.length) this.pickPool = names.map(n => n.id);
                    const last = this.pickLast ? names.find(n => n.id === this.pickLast) : null;
                    inner = `${back}
                        <div class="text-center py-4 space-y-3">
                            <div class="text-2xl font-extrabold text-slate-900 min-h-[2.5rem]">${last ? esc(last.name) : 'اضغط للاختيار'}</div>
                            <button type="button" onclick="app.pickStudentTool()" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold" ${names.length ? '' : 'disabled'}>اختر طالبًا</button>
                            <p class="text-xs text-slate-500">بقي ${this.pickPool.length} من ${names.length} لم يُختاروا بعد</p>
                        </div>`;
                } else if (this.classTool === 'groups') {
                    const count = Math.min(10, Math.max(2, Number(this.groupsCount) || 3));
                    const ids = this.shuffle(cls.students.map(st => st.id));
                    const groups = Array.from({ length: count }, () => []);
                    ids.forEach((id, i) => groups[i % count].push(cls.students.find(st => st.id === id)));
                    inner = `${back}
                        <div class="flex items-center gap-2 mb-3">
                            <label class="text-xs font-bold text-slate-700">عدد المجموعات</label>
                            <input type="number" min="2" max="10" value="${count}" onchange="app.groupsCount = Number(this.value); app.renderClassTools()" class="w-20 p-2 border border-slate-300 rounded-lg text-sm">
                            <button type="button" onclick="app.renderClassTools()" class="cbtn">خلط من جديد</button>
                        </div>
                        <div class="grid grid-cols-2 gap-2">${groups.map((g, i) => `
                            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                                <div class="text-xs font-extrabold text-indigo-700 mb-1">المجموعة ${i + 1}</div>
                                ${g.map(st => `<div class="text-sm text-slate-800">${esc(st.name)}</div>`).join('') || '<div class="text-xs text-slate-400">لا أحد</div>'}
                            </div>`).join('')}</div>`;
                } else if (this.classTool === 'timer') {
                    const t = this.toolTimer;
                    const mm = String(Math.floor(t.left / 60)).padStart(2, '0');
                    const ss = String(t.left % 60).padStart(2, '0');
                    inner = `${back}
                        <div class="text-center py-3 space-y-3">
                            <div class="text-5xl font-extrabold tabular-nums text-slate-900" dir="ltr">${mm}:${ss}</div>
                            <div class="flex justify-center items-center gap-2">
                                <label class="text-sm font-bold text-slate-700">عدد الدقائق</label>
                                <input type="number" min="1" max="600" value="${Math.round(t.total / 60)}" ${t.running ? 'disabled' : ''} onchange="app.toolTimerMinutes(this.value)" class="w-24 p-2 border border-slate-300 rounded-lg text-center text-lg font-bold">
                            </div>
                            <div class="flex justify-center gap-2">
                                <button type="button" onclick="app.toolTimerToggle()" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold">${t.running ? 'إيقاف' : 'ابدأ العد التنازلي'}</button>
                                <button type="button" onclick="app.toolTimerReset()" class="px-5 py-2.5 rounded-xl bg-slate-200 text-slate-800 font-bold">إعادة</button>
                            </div>
                        </div>`;
                } else if (this.classTool === 'letters') {
                    const card = this.letterCard || LETTER_CARDS[0];
                    inner = `${back}
                        <div class="text-center space-y-3 py-2">
                            <div class="text-7xl font-extrabold text-indigo-700">${card.letter}</div>
                            <div class="text-sm text-slate-700">${card.words.map(esc).join(' • ')}</div>
                            <button type="button" onclick="app.nextLetterCard()" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold">حرف آخر</button>
                        </div>`;
                }
                body.innerHTML = inner;
            },

            shuffle(list) {
                const a = [...list];
                for (let i = a.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [a[i], a[j]] = [a[j], a[i]];
                }
                return a;
            },

            pickStudentTool() {
                const cls = this.toolsClass();
                if (!cls || !cls.students.length) return;
                if (!this.pickPool || !this.pickPool.length) this.pickPool = cls.students.map(st => st.id);
                const i = Math.floor(Math.random() * this.pickPool.length);
                this.pickLast = this.pickPool.splice(i, 1)[0];
                sfx.play('click');
                this.renderClassTools();
            },

            toolTimerSet(seconds) {
                const t = this.toolTimer;
                clearInterval(t.handle);
                Object.assign(t, { total: seconds, left: seconds, running: false, handle: null });
                this.renderClassTools();
            },

            toolTimerToggle() {
                const t = this.toolTimer;
                if (t.running) {
                    clearInterval(t.handle);
                    Object.assign(t, { running: false, handle: null });
                } else {
                    if (t.left <= 0) t.left = t.total;
                    Object.assign(t, {
                        running: true,
                        handle: setInterval(() => {
                            t.left -= 1;
                            if (t.left <= 0) {
                                clearInterval(t.handle);
                                Object.assign(t, { running: false, handle: null, left: 0 });
                                sfx.play('positive');
                                this.showToast('انتهى الوقت');
                            }
                            if (this.classTool === 'timer') this.renderClassTools();
                        }, 1000)
                    });
                }
                this.renderClassTools();
            },

            toolTimerMinutes(value) {
                const minutes = Math.min(600, Math.max(1, Math.round(Number(value) || 1)));
                this.toolTimerSet(minutes * 60);
            },

            toolTimerReset() {
                this.toolTimerSet(this.toolTimer.total);
            },

            nextLetterCard() {
                const others = LETTER_CARDS.filter(c => c !== this.letterCard);
                this.letterCard = others[Math.floor(Math.random() * others.length)];
                this.renderClassTools();
            },

            openArchiveModal() {
                const archived = this.data.classes.filter(c => c.archived && !c.deletedAt);
                this.openModal('أرشيف الحلقات', archived.length ? `
                    <div class="space-y-2">
                        ${archived.map(c => `
                            <div class="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                                <span class="text-sm font-bold text-slate-800 truncate">${esc(c.name)}</span>
                                <div class="flex gap-2 shrink-0">
                                    <button onclick="app.archiveClass('${c.id}', false)" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">إعادة</button>
                                    <button onclick="app.confirmDeleteClass('${c.id}')" class="px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-700 text-xs font-bold">حذف</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : '<p class="text-sm text-slate-500">لا توجد حلقات مؤرشفة.</p>');
            },

            /* ==========================================
               STUDENTS: FULL RECORD, IMPORT, MESSAGES
               ========================================== */
            studentDetailsHtml(st) {
                const rows = [
                    ['رقم الطالب', st.studentNumber], ['الجنس', st.gender], ['تاريخ الميلاد', st.birthDate],
                    ['البريد', st.email], ['الجوال', st.phone], ['ولي الأمر', st.parentName],
                    ['جوال ولي الأمر', st.guardianPhone], ['بريد ولي الأمر', st.parentEmail], ['العنوان', st.address],
                    ...this.settings().studentFields.map(f => [f.label, st.custom?.[f.id]])
                ].filter(([, v]) => v);
                if (!rows.length) return '';
                return `
                    <div class="grid grid-cols-2 gap-x-4 gap-y-1 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 mb-4">
                        ${rows.map(([k, v]) => `<span class="text-slate-500">${esc(k)}</span><span class="font-bold text-slate-800 truncate">${esc(v)}</span>`).join('')}
                    </div>
                `;
            },

            studentFieldsFormHtml(st) {
                const field = 'w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm';
                const input = (id, label, value, type = 'text', extra = '') => `
                    <div>
                        <label for="${id}" class="block text-xs font-bold text-slate-700 mb-1">${label}</label>
                        <input type="${type}" id="${id}" value="${esc(value || '')}" ${extra} class="${field}">
                    </div>
                `;
                return `
                    <details class="bg-white border border-slate-200 rounded-xl p-3" ${st && (st.email || st.parentName) ? 'open' : ''}>
                        <summary class="text-xs font-extrabold text-slate-700 cursor-pointer">بيانات إضافية وأولياء الأمور</summary>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                            ${input('stuNumberInput', 'رقم الطالب', st?.studentNumber)}
                            <div><label class="block text-xs font-bold text-slate-700 mb-1">تاريخ الميلاد</label>${this.dateInputHtml('stuBirthInput', st?.birthDate)}</div>
                            ${input('stuEmailInput', 'بريد الطالب', st?.email, 'email', 'dir="ltr"')}
                            ${input('stuOwnPhoneInput', 'جوال الطالب', st?.phone, 'tel', 'dir="ltr"')}
                            ${input('stuParentInput', 'اسم ولي الأمر', st?.parentName)}
                            ${input('stuParentEmailInput', 'بريد ولي الأمر', st?.parentEmail, 'email', 'dir="ltr"')}
                            ${input('stuAddressInput', 'العنوان', st?.address)}
                            ${this.settings().studentFields.map(f => input(`stuCustom_${f.id}`, esc(f.label), st?.custom?.[f.id])).join('')}
                        </div>
                    </details>
                `;
            },

            readStudentExtraFields() {
                const value = id => document.getElementById(id)?.value.trim() || '';
                const custom = {};
                this.settings().studentFields.forEach(f => {
                    const v = value(`stuCustom_${f.id}`);
                    if (v) custom[f.id] = v;
                });
                return {
                    studentNumber: value('stuNumberInput'),
                    gender: value('stuGenderInput'),
                    birthDate: parseDMY(value('stuBirthInput')) || '',
                    email: value('stuEmailInput'),
                    phone: value('stuOwnPhoneInput'),
                    parentName: value('stuParentInput'),
                    parentEmail: value('stuParentEmailInput'),
                    address: value('stuAddressInput'),
                    custom
                };
            },

            openAddStudentMenu() {
                const option = (icon, title, text, action) => `
                    <button onclick="${action}" class="w-full flex items-center gap-3 text-right p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200">
                        <span class="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0"><i class="fa-solid ${icon}"></i></span>
                        <span><strong class="block text-sm text-slate-900">${title}</strong><span class="text-xs text-slate-500">${text}</span></span>
                    </button>
                `;
                this.openModal('إضافة طلاب', `
                    <div class="space-y-2">
                        ${option('fa-user-plus', 'طالب جديد', 'إدخال بيانات طالب واحد مع صورته', 'app.openStudentModal()')}
                        ${option('fa-people-arrows', 'طالب من حلقة أخرى', 'نسخ طلاب موجودين في حلقاتك الأخرى', 'app.openExistingStudentsModal()')}
                        ${option('fa-list', 'قائمة أسماء', 'لصق الأسماء، اسم في كل سطر', 'app.openBulkStudentsModal()')}
                        ${option('fa-file-excel', 'استيراد من Excel', 'ملف xlsx أو csv مع معاينة قبل الإضافة', 'app.openImportModal()')}
                        <input type="file" id="studentsCsvInput" accept=".csv,text/csv" onchange="app.importStudentsCsv(event)" class="hidden">
                    </div>
                `);
            },

            openExistingStudentsModal() {
                const current = this.getActiveClass();
                const names = new Set(current.students.map(s => s.name));
                const others = this.data.classes.filter(c => c.id !== current.id && c.students.length);
                this.openModal('طالب من حلقة أخرى', others.length ? `
                    <form onsubmit="event.preventDefault(); app.copyExistingStudents();" class="space-y-3">
                        ${others.map(c => `
                            <div>
                                <div class="text-xs font-extrabold text-slate-600 mb-1">${esc(c.name)}</div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                    ${c.students.map(st => `
                                        <label class="flex items-center gap-2 text-sm bg-slate-50 rounded-lg p-2 ${names.has(st.name) ? 'opacity-50' : ''}">
                                            <input type="checkbox" name="copyStudent" value="${c.id}|${st.id}" ${names.has(st.name) ? 'disabled' : ''}>
                                            <span class="truncate">${esc(st.name)}</span>
                                        </label>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                        <div class="flex justify-end"><button type="submit" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">إضافة المحددين</button></div>
                    </form>
                ` : '<p class="text-sm text-slate-500">لا يوجد طلاب في حلقات أخرى.</p>');
            },

            copyExistingStudents() {
                const cls = this.getActiveClass();
                const picked = [...document.querySelectorAll('input[name="copyStudent"]:checked')].map(i => i.value.split('|'));
                picked.forEach(([classId, studentId], i) => {
                    const source = this.data.classes.find(c => c.id === classId)?.students.find(s => s.id === studentId);
                    if (!source) return;
                    cls.students.push({ ...JSON.parse(JSON.stringify(source)), id: `stu_${Date.now()}_${i}`, seatIndex: this.nextFreeSeat(cls) });
                });
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast(`تمت إضافة ${picked.length} طالب`);
            },

            parseCsv(text) {
                const rows = [];
                let row = [];
                let cell = '';
                let quoted = false;
                for (let i = 0; i < text.length; i++) {
                    const ch = text[i];
                    if (quoted) {
                        if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
                        else if (ch === '"') quoted = false;
                        else cell += ch;
                    } else if (ch === '"') quoted = true;
                    else if (ch === ',' || ch === ';' || ch === '\t') { row.push(cell); cell = ''; }
                    else if (ch === '\n' || ch === '\r') {
                        if (ch === '\r' && text[i + 1] === '\n') i++;
                        row.push(cell); rows.push(row); row = []; cell = '';
                    } else cell += ch;
                }
                if (cell || row.length) { row.push(cell); rows.push(row); }
                return rows.map(r => r.map(c => c.trim())).filter(r => r.some(Boolean));
            },

            importStudentsCsv(event) {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                    const rows = this.parseCsv(String(reader.result).replace(/^﻿/, ''));
                    if (!rows.length) return this.showToast('الملف فارغ', 'error');
                    const header = rows[0].map(h => h.toLowerCase());
                    const find = words => header.findIndex(h => words.some(w => h.includes(w)));
                    const hasHeader = find(['اسم', 'name']) !== -1;
                    const col = {
                        name: hasHeader ? find(['اسم', 'name']) : 0,
                        phone: find(['ولي', 'parent phone', 'guardian']),
                        email: find(['بريد', 'email', 'mail']),
                        number: find(['رقم الطالب', 'id', 'number'])
                    };
                    const cls = this.getActiveClass();
                    let added = 0;
                    rows.slice(hasHeader ? 1 : 0).forEach((r, i) => {
                        const name = (r[col.name] || '').slice(0, 200);
                        if (!name) return;
                        cls.students.push({
                            id: `stu_${Date.now()}_${i}`,
                            name,
                            guardianPhone: col.phone >= 0 ? r[col.phone] || '' : '',
                            email: col.email >= 0 ? r[col.email] || '' : '',
                            studentNumber: col.number >= 0 ? r[col.number] || '' : '',
                            notes: '',
                            avatarColor: AVATAR_COLORS[cls.students.length % AVATAR_COLORS.length],
                            seatIndex: this.nextFreeSeat(cls)
                        });
                        added++;
                    });
                    this.data = sanitizeData(this.data);
                    this.saveData();
                    this.closeModal();
                    this.renderClassWorkspace();
                    this.showToast(`تم استيراد ${added} طالب`);
                };
                reader.onerror = () => this.showToast('تعذر قراءة الملف', 'error');
                reader.readAsText(file);
            },

            openMessageMenu() {
                const cls = this.getActiveClass();
                const students = cls.students.filter(s => s.email).length;
                const parents = cls.students.filter(s => s.parentEmail).length;
                this.openModal('مراسلة', `
                    <div class="space-y-2">
                        <button onclick="app.emailClass('students')" class="w-full p-3 rounded-xl bg-indigo-600 text-white text-sm font-bold">إرسال إلى الطلاب (${students})</button>
                        <button onclick="app.emailClass('parents')" class="w-full p-3 rounded-xl bg-white border border-indigo-300 text-indigo-700 text-sm font-bold">إرسال إلى أولياء الأمور (${parents})</button>
                        <p class="text-xs text-slate-500">يفتح برنامج البريد في جهازك برسالة جديدة، والعناوين في خانة «نسخة مخفية».</p>
                    </div>
                `);
            },

            emailClass(target) {
                const cls = this.getActiveClass();
                const emails = cls.students.map(s => (target === 'parents' ? s.parentEmail : s.email)).filter(e => /^[^\s@]+@[^\s@]+$/.test(e || ''));
                if (!emails.length) {
                    this.showToast('لا توجد عناوين بريد مسجلة', 'error');
                    return;
                }
                this.closeModal();
                window.location.href = `mailto:?bcc=${encodeURIComponent(emails.join(','))}&subject=${encodeURIComponent(cls.name)}`;
            },

            /* ==========================================
               GRADEBOOK WITH CATEGORIES
               ========================================== */
            renderGradesTab(cls, container) {
                const categories = cls.categories || [];
                const groups = [
                    ...categories.map(c => ({ cat: c, items: cls.assessments.filter(a => a.category === c.id) })),
                    { cat: null, items: cls.assessments.filter(a => !categories.some(c => c.id === a.category)) }
                ].filter(g => g.items.length);
                const ordered = groups.flatMap(g => g.items);
                const weighted = categories.some(c => c.weight > 0);

                container.innerHTML = `
                    <div class="animate-pop space-y-3">
                        ${this.classToolbar(`
                            <button onclick="app.openAssessmentModal()" class="tool-btn active"><i class="fa-solid fa-plus"></i><span>تقييم</span></button>
                            <button onclick="app.openCategoriesModal()" class="tool-btn"><i class="fa-solid fa-layer-group"></i><span>الفئات${weighted ? ' والأوزان' : ''}</span></button>
                        `)}
                        ${weighted ? '<p class="floor-hint">النسبة محسوبة بأوزان الفئات</p>' : ''}
                        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <div class="overflow-x-auto">
                                <table class="w-full text-right border-collapse grade-table">
                                    <thead>
                                        <tr class="text-xs font-extrabold">
                                            <th rowspan="2" class="sticky right-0 z-10 bg-slate-50 py-3 px-3 min-w-[130px] border-l border-slate-200">الطالب</th>
                                            ${groups.map(g => `<th colspan="${g.items.length}" class="py-2 px-2 text-center border-l border-slate-200 bg-indigo-50 text-indigo-800">${g.cat ? esc(g.cat.name) + (g.cat.weight ? ` (${g.cat.weight}%)` : '') : 'دون فئة'}</th>`).join('')}
                                            <th rowspan="2" class="py-3 px-3 text-center bg-slate-50 min-w-[90px]">المجموع</th>
                                            <th rowspan="2" class="py-3 px-3 text-center bg-slate-50 min-w-[110px]">التقدير</th>
                                        </tr>
                                        <tr class="text-[11px] font-bold text-slate-600 bg-slate-50">
                                            ${ordered.map(a => `
                                                <th class="py-2 px-2 text-center border-l border-slate-200 min-w-[96px]">
                                                    <button onclick="app.openAssessmentModal('${a.id}')" class="font-extrabold text-slate-800 hover:text-indigo-700 underline decoration-dotted">${esc(a.title)}</button>
                                                    <div class="text-[10px] text-slate-500">من ${a.maxScore}${a.date ? ` • ${fmtDate(a.date)}` : ''}</div>
                                                </th>
                                            `).join('')}
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-slate-200 text-sm">
                                        ${cls.students.map((st, row) => {
                                            const stats = this.getStudentGradeStats(cls, st.id);
                                            const marks = (cls.grades || {})[st.id] || {};
                                            return `
                                                <tr>
                                                    <td class="sticky right-0 z-10 bg-white py-2 px-3 border-l border-slate-200 font-bold text-slate-800 max-w-[150px] truncate">${esc(st.name)}</td>
                                                    ${ordered.map((a, colIndex) => `
                                                        <td class="p-1.5 text-center border-l border-slate-100">
                                                            <input type="number" inputmode="decimal" min="0" step="any" max="${esc(a.maxScore)}" value="${esc(marks[a.id] ?? '')}"
                                                                data-row="${row}" data-col="${colIndex}" aria-label="${esc(st.name)}: ${esc(a.title)}"
                                                                onchange="app.updateStudentScore('${st.id}', '${a.id}', this, ${a.maxScore})" onkeydown="app.gradeKey(event)"
                                                                class="w-16 text-center font-bold py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white">
                                                        </td>
                                                    `).join('')}
                                                    <td id="grade_sum_${st.id}" class="py-2 px-3 text-center font-extrabold">${this.gradeSumHtml(stats)}</td>
                                                    <td id="grade_pct_${st.id}" class="py-2 px-3 text-center">${this.gradeBadgeHtml(stats)}</td>
                                                </tr>
                                            `;
                                        }).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        ${!ordered.length ? '<p class="text-center text-sm text-slate-500 py-6">أضف أول تقييم لبدء الرصد</p>' : ''}
                    </div>
                `;
            },

            /** Enter moves down the column, the way teachers fill a paper gradebook. */
            gradeKey(event) {
                if (event.key !== 'Enter') return;
                event.preventDefault();
                const input = event.target;
                input.dispatchEvent(new Event('change'));
                const next = document.querySelector(`input[data-row="${Number(input.dataset.row) + 1}"][data-col="${input.dataset.col}"]`);
                next?.focus();
                next?.select();
            },

            openAssessmentModal(assId = null) {
                const cls = this.getActiveClass();
                const existing = assId ? cls.assessments.find(a => a.id === assId) : null;
                const field = 'w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm';
                this.openModal(existing ? 'تعديل التقييم' : 'تقييم جديد', `
                    <form onsubmit="event.preventDefault(); app.saveAssessment('${assId || ''}');" class="space-y-3">
                        <div>
                            <label for="newAssTitle" class="block text-xs font-bold text-slate-700 mb-1">العنوان</label>
                            <input type="text" id="newAssTitle" required value="${esc(existing?.title || '')}" placeholder="مثال: اختبار قصير" class="${field}">
                        </div>
                        <div class="grid grid-cols-2 gap-3">
                            <div>
                                <label for="newAssMax" class="block text-xs font-bold text-slate-700 mb-1">الدرجة العظمى</label>
                                <input type="number" id="newAssMax" required min="1" max="1000" value="${existing?.maxScore ?? 20}" class="${field}">
                            </div>
                            <div>
                                <label for="newAssDate" class="block text-xs font-bold text-slate-700 mb-1">التاريخ</label>
                                ${this.dateInputHtml('newAssDate', existing?.date || getTodayStr(0))}
                            </div>
                        </div>
                        <div>
                            <label for="newAssCategory" class="block text-xs font-bold text-slate-700 mb-1">الفئة</label>
                            <select id="newAssCategory" class="${field}">
                                <option value="">دون فئة</option>
                                ${(cls.categories || []).map(c => `<option value="${c.id}" ${existing?.category === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                            </select>
                        </div>
                        <div class="flex justify-between gap-2 pt-2">
                            ${existing ? `<button type="button" onclick="app.confirmDeleteAssessment('${assId}')" class="px-4 py-2 rounded-xl bg-white border border-rose-300 text-rose-700 text-xs font-bold">حذف</button>` : '<span></span>'}
                            <button type="submit" class="px-5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">حفظ</button>
                        </div>
                    </form>
                `);
            },

            saveAssessment(assId) {
                const cls = this.getActiveClass();
                const title = document.getElementById('newAssTitle').value.trim();
                const maxScore = Number(document.getElementById('newAssMax').value) || 10;
                const date = this.readDateInput('newAssDate', 'تاريخ التقييم');
                if (date === null) return;
                const category = document.getElementById('newAssCategory').value;
                if (!title) return;
                if (assId) {
                    Object.assign(cls.assessments.find(a => a.id === assId) || {}, { title, maxScore, date, category });
                } else {
                    cls.assessments.push({ id: `ass_${Date.now()}`, title, maxScore, date, category });
                }
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast(assId ? 'تم تحديث التقييم' : 'تمت إضافة التقييم');
            },

            openCategoriesModal() {
                const cls = this.getActiveClass();
                const field = 'px-2 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold';
                const total = (cls.categories || []).reduce((s, c) => s + (Number(c.weight) || 0), 0);
                this.openModal('فئات التقييم وأوزانها', `
                    <div class="space-y-3">
                        <p class="text-xs text-slate-500">مثل: الاختبارات 50%، الواجبات 30%، المشاركة 20%. اترك الأوزان صفرًا ليُحسب المجموع بالدرجات مباشرة.</p>
                        <div class="space-y-2">
                            ${(cls.categories || []).map((c, i) => this.editorRow(`
                                <input type="text" aria-label="اسم الفئة" value="${esc(c.name)}" onchange="app.updateCategory(${i}, 'name', this.value)" class="${field} flex-1 min-w-0">
                                <input type="number" aria-label="الوزن" min="0" max="100" value="${c.weight}" onchange="app.updateCategory(${i}, 'weight', this.value)" class="${field} w-20 text-center">
                                <span class="text-xs font-bold text-slate-500">%</span>
                                <button onclick="app.removeCategory(${i})" title="حذف الفئة" class="w-9 h-9 rounded-lg bg-white border border-slate-200 text-rose-600 shrink-0"><i class="fa-solid fa-xmark"></i></button>
                            `)).join('') || '<p class="text-xs text-slate-500">لا توجد فئات بعد.</p>'}
                        </div>
                        ${total && total !== 100 ? `<p class="text-xs font-bold text-amber-700">مجموع الأوزان ${total}%، ويُعاد توزيعه نسبيًا عند الحساب.</p>` : ''}
                        <div class="flex justify-between gap-2">
                            <button onclick="app.addCategory()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">+ فئة</button>
                            <button onclick="app.closeModal(); app.renderClassWorkspace();" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تم</button>
                        </div>
                    </div>
                `);
            },

            addCategory() {
                const cls = this.getActiveClass();
                cls.categories = [...(cls.categories || []), { id: `cat_${Date.now()}`, name: 'فئة جديدة', weight: 0 }];
                this.saveData();
                this.openCategoriesModal();
            },

            updateCategory(index, key, value) {
                const cat = this.getActiveClass().categories?.[index];
                if (!cat) return;
                cat[key] = key === 'weight' ? Math.max(0, Math.min(100, Number(value) || 0)) : value.slice(0, 80);
                this.saveData();
            },

            removeCategory(index) {
                const cls = this.getActiveClass();
                const [removed] = cls.categories.splice(index, 1);
                cls.assessments.forEach(a => { if (a.category === removed?.id) a.category = ''; });
                this.saveData();
                this.openCategoriesModal();
            },

            /* ==========================================
               REPORT CHARTS
               ========================================== */
            donutSvg(parts) {
                const total = parts.reduce((s, p) => s + p.value, 0);
                if (!total) return '<div class="text-xs text-slate-500 py-8 text-center">لا توجد بيانات</div>';
                const r = 15.915;
                let offset = 25;
                return `
                    <svg viewBox="0 0 42 42" class="w-28 h-28 shrink-0" role="img" aria-label="${parts.map(p => `${p.label} ${p.value}`).join('، ')}">
                        <circle cx="21" cy="21" r="${r}" fill="none" stroke="rgb(var(--bg-slate-200))" stroke-width="6"></circle>
                        ${parts.filter(p => p.value).map(p => {
                            const len = (p.value / total) * 100;
                            const seg = `<circle cx="21" cy="21" r="${r}" fill="none" stroke="${p.color}" stroke-width="6" stroke-dasharray="${len} ${100 - len}" stroke-dashoffset="${offset}"></circle>`;
                            offset -= len;
                            return seg;
                        }).join('')}
                    </svg>
                `;
            },

            reportChartsHtml(cls) {
                const types = this.attendanceTypes();
                const counts = Object.fromEntries(types.map(t => [t.id, 0]));
                Object.values(cls.attendance || {}).forEach(day => {
                    cls.students.forEach(st => { if (day?.[st.id] in counts) counts[day[st.id]]++; });
                });
                const attParts = types.map(t => ({ label: t.label, value: counts[t.id], color: t.color }));

                let positive = 0;
                let negative = 0;
                (cls.behaviorLogs || []).forEach(l => { if (l.points > 0) positive++; else negative++; });

                const levels = [...this.settings().gradeLevels].sort((a, b) => b.min - a.min);
                const levelCounts = levels.map(l => ({ label: l.label, value: 0 }));
                cls.students.forEach(st => {
                    const stats = this.getStudentGradeStats(cls, st.id);
                    if (stats.pct === null) return;
                    const hit = levelCounts.find(l => l.label === stats.label);
                    if (hit) hit.value++;
                });
                const maxLevel = Math.max(1, ...levelCounts.map(l => l.value));

                const card = (title, body) => `<div class="bg-white rounded-2xl border border-slate-200 p-4"><h3 class="text-sm font-extrabold text-slate-900 mb-3">${title}</h3>${body}</div>`;
                return `
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                        ${card('الحضور', `
                            <div class="flex items-center gap-4">
                                ${this.donutSvg(attParts)}
                                <div class="space-y-1 text-xs">
                                    ${attParts.map(p => `<div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full" style="background:${p.color}"></span><span class="text-slate-700">${esc(p.label)}</span><strong class="text-slate-900">${p.value}</strong></div>`).join('')}
                                </div>
                            </div>
                        `)}
                        ${card('السلوك', `
                            <div class="grid grid-cols-2 gap-3 text-center">
                                <div class="rounded-xl bg-emerald-50 border border-emerald-200 p-3"><i class="fa-solid fa-thumbs-up text-emerald-600"></i><div class="text-2xl font-extrabold text-emerald-700">${positive}</div><div class="text-[11px] text-slate-600">إيجابي</div></div>
                                <div class="rounded-xl bg-rose-50 border border-rose-200 p-3"><i class="fa-solid fa-thumbs-down text-rose-600"></i><div class="text-2xl font-extrabold text-rose-700">${negative}</div><div class="text-[11px] text-slate-600">سلبي</div></div>
                            </div>
                        `)}
                        ${card('توزيع التقديرات', `
                            <div class="flex items-end gap-2 h-32" role="img" aria-label="${levelCounts.map(l => `${l.label} ${l.value}`).join('، ')}">
                                ${levelCounts.map(l => `
                                    <div class="flex-1 flex flex-col items-center justify-end h-full gap-1 min-w-0">
                                        <span class="text-[11px] font-extrabold text-slate-800">${l.value}</span>
                                        <div class="w-full rounded-t-md bg-gradient-to-t from-indigo-600 to-indigo-400" style="height: ${(l.value / maxLevel) * 80}%; min-height: 3px"></div>
                                        <span class="text-[10px] font-bold text-slate-600 truncate max-w-full">${esc(l.label)}</span>
                                    </div>
                                `).join('')}
                            </div>
                        `)}
                    </div>
                `;
            },

            /* ==========================================
               CLASS WEEK CALENDAR
               ========================================== */
            renderCalendarTab(cls, container) {
                const sessions = cls.sessions || [];
                const startHour = Math.min(7, ...sessions.map(s => Math.floor(minutesOf(s.start) / 60)));
                const endHour = Math.max(19, ...sessions.map(s => Math.ceil(minutesOf(s.end) / 60)));
                const hours = endHour - startHour;
                const hourHeight = 44;
                const today = new Date().getDay();
                const theme = CLASS_THEMES[cls.theme] || CLASS_THEMES.indigo;

                container.innerHTML = `
                    <div class="animate-pop space-y-3">
                        ${this.classToolbar(`<button onclick="app.openClassModal('${cls.id}')" class="tool-btn active"><i class="fa-regular fa-calendar-plus"></i><span>تعديل المواعيد</span></button>`)}
                        <div class="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                            <div class="week-grid" style="--hours: ${hours}; --hour-h: ${hourHeight}px">
                                <div class="week-head"></div>
                                ${WEEK_DAYS.map((d, i) => `<div class="week-head ${i === today ? 'today' : ''}">${d}</div>`).join('')}
                                <div class="week-hours">
                                    ${Array.from({ length: hours }, (_, i) => `<div style="height: ${hourHeight}px" dir="ltr">${String(startHour + i).padStart(2, '0')}:00</div>`).join('')}
                                </div>
                                ${WEEK_DAYS.map((_, day) => `
                                    <div class="week-col ${day === today ? 'today' : ''}" style="height: ${hours * hourHeight}px">
                                        ${sessions.filter(s => s.day === day).map(s => {
                                            const top = ((minutesOf(s.start) - startHour * 60) / 60) * hourHeight;
                                            const height = Math.max(22, ((minutesOf(s.end) - minutesOf(s.start)) / 60) * hourHeight);
                                            return `<button onclick="app.openSessionClass('${cls.id}')" class="week-event bg-gradient-to-l ${theme.bgGrad}" style="top: ${top}px; height: ${height}px"><span dir="ltr">${esc(s.start)}</span> ${esc(this.sessionLabel(cls))}</button>`;
                                        }).join('')}
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        ${sessions.length ? '' : '<p class="text-center text-sm text-slate-500">لم تُحدد مواعيد لهذه الحلقة بعد</p>'}
                    </div>
                `;
            },

            /* ==========================================
               DATES (always DD/MM/YYYY on screen, YYYY-MM-DD in storage)
               ========================================== */
            dateInputHtml(id, iso, extra = '') {
                return `
                    <span class="date-field">
                        <input type="text" id="${id}" inputmode="numeric" dir="ltr" autocomplete="off" placeholder="DD/MM/YYYY" maxlength="10" value="${esc(fmtDate(iso))}" ${extra}>
                        <button type="button" onclick="app.pickDate('${id}')" aria-label="اختيار التاريخ من التقويم" title="اختيار من التقويم"><i class="fa-regular fa-calendar"></i></button>
                        <input type="date" class="date-native" tabindex="-1" aria-hidden="true" value="${esc(iso || '')}"
                            onchange="const t = document.getElementById('${id}'); t.value = fmtDate(this.value); t.dispatchEvent(new Event('change'));">
                    </span>
                `;
            },

            pickDate(id) {
                const text = document.getElementById(id);
                const native = text?.parentElement.querySelector('.date-native');
                if (!native) return;
                native.value = parseDMY(text.value) || getTodayStr(0);
                try {
                    native.showPicker();
                } catch (e) {
                    native.focus();
                    native.click();
                }
            },

            /** Returns YYYY-MM-DD, '' when empty, or null (with a message) when the text is not a real date. */
            readDateInput(id, label) {
                const raw = (document.getElementById(id)?.value || '').trim();
                if (!raw) return '';
                const iso = parseDMY(raw);
                if (!iso) this.showToast(`${label}: اكتب التاريخ بالشكل يوم/شهر/سنة، مثل 05/11/2026`, 'error');
                return iso;
            },

            onAttendanceDateText(value) {
                const iso = parseDMY(value);
                if (!iso) {
                    this.showToast('اكتب التاريخ بالشكل يوم/شهر/سنة', 'error');
                    return;
                }
                this.selectedDate = iso;
                this.selectedLesson = 1;
                this.renderClassWorkspace();
            },

            /* ==========================================
               DAY AND NIGHT SWITCH
               ========================================== */
            chooseTheme(mode, event) {
                if (this.wantsDark() === (mode === 'dark')) {
                    this.themeMode = mode;
                    localStorage.setItem(this.THEME_KEY, mode);
                    this.updateThemeChoices();
                    return;
                }
                this.themeMode = mode;
                localStorage.setItem(this.THEME_KEY, mode);
                sfx.play('click');
                this.switchTheme(event);
                this.updateThemeChoices();
            },

            /* ==========================================
               SCHEDULE: WEEKLY OR MONTHLY, AND EACH SESSION
               ========================================== */
            planOf(cls) {
                return cls.schedulePlan || cleanPlan({});
            },

            /** The sessions the plan creates between two dates, before single-session changes. */
            baseOccurrences(cls, fromIso, toIso) {
                const plan = this.planOf(cls);
                const result = [];
                let day = isoToDate(fromIso > (plan.startDate || '') ? fromIso : plan.startDate);
                const end = isoToDate(toIso);
                for (let guard = 0; day <= end && guard < 800; guard++) {
                    const iso = dateToIso(day);
                    const slots = [];
                    if (plan.type === 'monthly') {
                        const m = plan.monthly;
                        const dom = day.getDate();
                        const lastDom = new Date(day.getFullYear(), day.getMonth() + 1, 0).getDate();
                        const week = Math.floor((dom - 1) / 7) + 1;
                        const hit = m.mode === 'dates'
                            ? m.days.includes(dom)
                            : day.getDay() === m.weekday && (m.weeks.includes(week) || (m.weeks.includes(-1) && dom + 7 > lastDom));
                        if (hit) slots.push({ start: m.start, end: m.end });
                    } else {
                        (cls.sessions || []).filter(s => s.day === day.getDay()).forEach(s => slots.push({ start: s.start, end: s.end }));
                    }
                    slots.sort((a, b) => a.start.localeCompare(b.start)).forEach(s => {
                        result.push({ origKey: `${iso}@${s.start}`, date: iso, start: s.start, end: s.end });
                    });
                    day.setDate(day.getDate() + 1);
                }
                return result;
            },

            /** Sessions in a date range after cancellations and moves, each with the key its records use. */
            occurrences(cls, fromIso, toIso) {
                const widen = (iso, days) => {
                    const d = isoToDate(iso);
                    d.setDate(d.getDate() + days);
                    return dateToIso(d);
                };
                const overrides = cls.lessonOverrides || {};
                const list = this.baseOccurrences(cls, widen(fromIso, -62), widen(toIso, 62)).map(o => {
                    const change = overrides[o.origKey];
                    if (change?.cancelled) return { ...o, cancelled: true };
                    if (change?.date) return { ...o, date: change.date, start: change.start || o.start, end: change.end || o.end, moved: true };
                    return o;
                }).filter(o => o.date >= fromIso && o.date <= toIso);

                list.sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
                const perDay = {};
                list.forEach(o => {
                    if (o.cancelled) return;
                    perDay[o.date] = (perDay[o.date] || 0) + 1;
                    o.key = lessonKeyOf(o.date, perDay[o.date]);
                });
                list.forEach(o => { if (o.cancelled) o.key = lessonKeyOf(o.date, 1); });
                return list;
            },

            /** A session counts as held once anything was recorded for it. */
            isRecorded(cls, key) {
                const date = key.split('~')[0];
                if (Object.keys((cls.attendance || {})[key] || {}).length) return true;
                if ((cls.lessonTimes || {})[key] || (cls.lessonNotes || {})[key]) return true;
                return Object.values(cls.quranRecords || {}).some(rec => (rec.logs || []).some(l =>
                    l.lessonKey ? l.lessonKey === key : (key === date && l.date === date)
                ));
            },

            recordedKeys(cls) {
                const keys = new Set(Object.keys(cls.attendance || {}).filter(k => Object.keys(cls.attendance[k] || {}).length));
                Object.keys({ ...cls.lessonNotes, ...cls.lessonTimes }).forEach(k => keys.add(k));
                Object.values(cls.quranRecords || {}).forEach(rec => (rec.logs || []).forEach(l => keys.add(l.lessonKey || l.date)));
                return [...keys].filter(k => /^\d{4}-\d{2}-\d{2}(~\d{1,2})?$/.test(k));
            },

            /** Upcoming, past (held), missed and cancelled sessions of one circle. */
            sessionBuckets(cls) {
                const now = new Date();
                const today = getTodayStr(0);
                const nowTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
                const plan = this.planOf(cls);
                const recorded = this.recordedKeys(cls);
                const earliestRecord = recorded.map(k => k.split('~')[0]).sort()[0];
                const back = new Date();
                back.setDate(back.getDate() - 120);
                const from = [plan.startDate, cls.termStart, earliestRecord, dateToIso(back)].filter(Boolean).sort().reverse()
                    .find(d => d <= today) || dateToIso(back);
                const ahead = new Date();
                ahead.setDate(ahead.getDate() + 90);

                const all = this.occurrences(cls, from < dateToIso(back) ? dateToIso(back) : from, dateToIso(ahead));
                const times = cls.lessonTimes || {};
                const isPast = o => o.date < today || (o.date === today && (o.end <= nowTime || (!o.cancelled && Boolean(times[o.key]))));
                const upcoming = all.filter(o => !isPast(o)).slice(0, 40);
                const pastScheduled = all.filter(isPast);
                const held = [];
                const missed = [];
                const cancelled = pastScheduled.filter(o => o.cancelled);
                pastScheduled.filter(o => !o.cancelled).forEach(o => (this.isRecorded(cls, o.key) ? held : missed).push(o));
                // Records on days without a scheduled session are extra sessions.
                recorded.filter(k => !all.some(o => o.key === k && !o.cancelled)).forEach(k => {
                    if (k.split('~')[0] <= today) held.push({ key: k, date: k.split('~')[0], start: times[k]?.start || '', end: times[k]?.end || '', extra: true });
                });
                const byDateDesc = (a, b) => (b.date + (b.start || '')).localeCompare(a.date + (a.start || ''));
                return { upcoming, held: held.sort(byDateDesc), missed: missed.sort(byDateDesc), cancelled: cancelled.sort(byDateDesc) };
            },

            sessionSummary(cls, key) {
                const day = (cls.attendance || {})[key] || {};
                const present = cls.students.filter(st => ['present', 'late'].includes(this.attendanceMeaning(day[st.id]))).length;
                let fresh = 0;
                let review = 0;
                Object.values(cls.quranRecords || {}).forEach(rec => (rec.logs || []).forEach(l => {
                    if ((l.lessonKey || l.date) !== key) return;
                    if (l.sessionType === 'new') fresh++;
                    else review++;
                }));
                return { present, total: cls.students.length, fresh, review };
            },

            renderSessionsTab(cls, container) {
                const buckets = this.sessionBuckets(cls);
                const filter = this.sessionsFilter;
                const today = getTodayStr(0);
                const todays = buckets.upcoming.find(o => o.date === today && !o.cancelled) || buckets.missed.find(o => o.date === today);
                const plan = this.planOf(cls);
                const planText = plan.type === 'monthly' ? `جدول شهري: ${this.monthlyText(plan.monthly)}` : `جدول أسبوعي: ${this.scheduleText(cls)}`;
                const chip = (label, cls2) => `<span class="sess-chip ${cls2}">${label}</span>`;
                const row = (o, kind) => {
                    const real = kind === 'held' && (cls.lessonTimes || {})[o.key];
                    if (real) o = { ...o, start: real.start, end: real.end };
                    const when = `${weekdayName(o.date)} ${fmtDate(o.date)}${o.start ? ` • <span dir="ltr">${esc(o.start)}${o.end ? ` - ${esc(o.end)}` : ''}</span>` : ''}`;
                    let status = '';
                    let actions = '';
                    if (kind === 'upcoming') {
                        status = o.cancelled ? chip('ملغاة', 'cancelled') : (o.moved ? chip('موعد معدّل', 'moved') : chip('مقررة', 'planned'));
                        actions = o.cancelled
                            ? `<button onclick="app.restoreOccurrence('${o.origKey}')" class="sess-btn">استعادة</button>`
                            : `${o.date === today ? `<button onclick="app.openSession('${o.key}', true)" class="sess-btn primary">تسجيل</button>` : ''}
                               <button onclick="app.openRescheduleModal('${o.origKey}')" class="sess-btn">تعديل الموعد</button>
                               <button onclick="app.confirmCancelOccurrence('${o.origKey}')" class="sess-btn danger">إلغاء</button>`;
                    } else if (kind === 'held') {
                        const s = this.sessionSummary(cls, o.key);
                        status = `${this.isRunning(cls, o.key) ? chip('جارية الآن', 'live') : chip(o.extra ? 'حصة إضافية' : 'منعقدة', 'held')}<span class="sess-meta">حضر ${s.present}/${s.total} • حفظ ${s.fresh} • مراجعة ${s.review}${this.lessonDuration(real)}</span>`;
                        actions = `<button onclick="app.openSession('${o.key}')" class="sess-btn primary">فتح السجل</button>${real && !this.isRunning(cls, o.key) ? `<button onclick="app.confirmRemoveLessonTime('${o.key}')" class="sess-btn">حذف التوقيت</button>` : ''}`;
                    } else if (kind === 'missed') {
                        status = chip('لم تُسجَّل', 'missed');
                        actions = `<button onclick="app.openSession('${o.key}', true)" class="sess-btn primary">تسجيلها</button>
                                   <button onclick="app.confirmCancelOccurrence('${o.origKey}')" class="sess-btn">لم تنعقد</button>`;
                    } else {
                        status = chip('ملغاة', 'cancelled');
                        actions = `<button onclick="app.restoreOccurrence('${o.origKey}')" class="sess-btn">استعادة</button>`;
                    }
                    return `
                        <div class="sess-row ${o.cancelled ? 'is-cancelled' : ''}">
                            <div class="min-w-0">
                                <div class="sess-when">${when}</div>
                                <div class="flex flex-wrap items-center gap-1.5 mt-1">${status}</div>
                            </div>
                            <div class="sess-actions">${actions}</div>
                        </div>
                    `;
                };
                const tabs = [
                    ['upcoming', 'القادمة', buckets.upcoming.length],
                    ['held', 'السابقة', buckets.held.length],
                    ['missed', 'الفائتة دون تسجيل', buckets.missed.length],
                    ['cancelled', 'الملغاة', buckets.cancelled.length]
                ];
                const list = buckets[filter] || [];

                container.innerHTML = `
                    <div class="animate-pop space-y-3">
                        ${this.classToolbar(`
                            <button onclick="app.openSession('${todays ? todays.key : today}', true)" class="tool-btn active"><i class="fa-solid fa-pen-to-square"></i><span>تسجيل حصة اليوم</span></button>
                            <button onclick="app.openClassModal('${cls.id}', 'schedule')" class="tool-btn"><i class="fa-regular fa-calendar"></i><span>تعديل الجدول</span></button>
                        `)}
                        <p class="floor-hint">${esc(planText)}${plan.startDate ? ` • يبدأ من ${fmtDate(plan.startDate)}` : ''}</p>
                        <div class="sess-tabs" role="tablist">
                            ${tabs.map(([key, label, n]) => `<button role="tab" aria-selected="${filter === key}" onclick="app.sessionsFilter = '${key}'; app.renderClassWorkspace();" class="${filter === key ? 'active' : ''} ${key === 'missed' && n ? 'warn' : ''}">${label} <b>${n}</b></button>`).join('')}
                        </div>
                        <div class="sess-list">
                            ${list.length ? list.map(o => row(o, filter)).join('') : `<p class="text-center text-sm text-slate-500 py-8">${{
                                upcoming: 'لا توجد حصص قادمة. حدد أيام الحلقة ومواعيدها من «تعديل الجدول».',
                                held: 'لم تُسجَّل أي حصة بعد.',
                                missed: 'لا توجد حصص فائتة، أحسنت.',
                                cancelled: 'لا توجد حصص ملغاة.'
                            }[filter]}</p>`}
                        </div>
                    </div>
                `;
            },

            monthlyText(m) {
                if (m.mode === 'dates') return `أيام ${m.days.join('، ')} من كل شهر • ${m.start}`;
                const names = { 1: 'الأول', 2: 'الثاني', 3: 'الثالث', 4: 'الرابع', 5: 'الخامس', '-1': 'الأخير' };
                return `${WEEK_DAYS[m.weekday]} ${m.weeks.map(w => names[w]).join(' و')} من كل شهر • ${m.start}`;
            },

            confirmCancelOccurrence(origKey) {
                const date = origKey.split('@')[0];
                this.openModal('إلغاء حصة', `
                    <div class="space-y-4">
                        <p class="text-sm text-slate-600">ستُلغى حصة ${weekdayName(date)} ${fmtDate(date)} فقط، ولا تتأثر بقية الحصص. يمكنك استعادتها لاحقًا.</p>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button onclick="app.cancelOccurrence('${origKey}')" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">نعم، ألغِ هذه الحصة</button>
                        </div>
                    </div>
                `);
            },

            cancelOccurrence(origKey) {
                const cls = this.getActiveClass();
                cls.lessonOverrides = { ...(cls.lessonOverrides || {}), [origKey]: { cancelled: true } };
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast('أُلغيت الحصة، وبقيت بقية الجدول كما هي');
            },

            restoreOccurrence(origKey) {
                const cls = this.getActiveClass();
                delete (cls.lessonOverrides || {})[origKey];
                this.saveData();
                this.renderClassWorkspace();
                this.showToast('أُعيدت الحصة إلى الجدول');
            },

            openRescheduleModal(origKey) {
                const cls = this.getActiveClass();
                const [date, start] = origKey.split('@');
                const current = (cls.lessonOverrides || {})[origKey] || {};
                const base = this.baseOccurrences(cls, date, date).find(o => o.origKey === origKey) || { start, end: start };
                this.openModal('تعديل موعد هذه الحصة', `
                    <form onsubmit="event.preventDefault(); app.saveReschedule('${origKey}');" class="space-y-3">
                        <p class="text-xs text-slate-500">الموعد الأصلي: ${weekdayName(date)} ${fmtDate(date)} • <span dir="ltr">${esc(base.start)}</span>. التعديل يخص هذه الحصة وحدها.</p>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">التاريخ الجديد</label>
                            ${this.dateInputHtml('reschDate', current.date || date)}
                        </div>
                        <div class="grid grid-cols-2 gap-3">
                            <div><label for="reschStart" class="block text-xs font-bold text-slate-700 mb-1">البداية</label><input type="time" id="reschStart" dir="ltr" value="${esc(current.start || base.start)}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"></div>
                            <div><label for="reschEnd" class="block text-xs font-bold text-slate-700 mb-1">النهاية</label><input type="time" id="reschEnd" dir="ltr" value="${esc(current.end || base.end)}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"></div>
                        </div>
                        <div class="flex justify-end gap-2">
                            <button type="button" onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button type="submit" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">حفظ الموعد</button>
                        </div>
                    </form>
                `);
            },

            saveReschedule(origKey) {
                const cls = this.getActiveClass();
                const date = this.readDateInput('reschDate', 'التاريخ');
                const start = document.getElementById('reschStart').value;
                const end = document.getElementById('reschEnd').value;
                if (!date) {
                    if (date === '') this.showToast('اكتب التاريخ الجديد', 'error');
                    return;
                }
                if (!start || !end || start >= end) {
                    this.showToast('يجب أن تكون البداية قبل النهاية', 'error');
                    return;
                }
                cls.lessonOverrides = { ...(cls.lessonOverrides || {}), [origKey]: { date, start, end } };
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast(`نُقلت الحصة إلى ${fmtDate(date)}`);
            },

            /* ==========================================
               SESSION RECORD: EACH STUDENT'S NEW MEMORIZATION, REVISION, BEHAVIOR
               ========================================== */
            openSession(key, edit = false) {
                this.activeSessionKey = key;
                this.sessionEdit = edit;
                this.activeTab = 'session';
                this.animateNext = true;
                this.renderClassWorkspace();
                window.scrollTo({ top: 0 });
            },

            sessionEntry(cls, stId, key, type) {
                return (cls.quranRecords?.[stId]?.logs || []).find(l => l.sessionType === type && (l.lessonKey ? l.lessonKey === key : (l.date === key)));
            },

            renderSessionPage(cls, container) {
                const key = this.activeSessionKey;
                const [date, lessonPart] = key.split('~');
                const lesson = Number(lessonPart || 1);
                const occ = this.occurrences(cls, date, date).filter(o => !o.cancelled)[lesson - 1];
                const day = (cls.attendance || {})[key] || {};
                const notes = (cls.lessonNotes || {})[key] || '';
                const studentNotes = (cls.lessonStudentNotes || {})[key] || {};
                const behaviorOf = stId => (cls.behaviorLogs || []).filter(l => l.studentId === stId && (l.lessonKey ? l.lessonKey === key : l.date === date));
                const recorded = this.isRecorded(cls, key);
                const real = (cls.lessonTimes || {})[key];
                const when = real ? `${real.start}${real.end ? ` - ${real.end}` : ''}` : (occ ? `${occ.start} - ${occ.end}` : '');
                const title = `${weekdayName(date)} ${fmtDate(date)}${when ? ` • ${when}` : ''}${lesson > 1 ? ` • الحصة ${lesson}` : ''}`;
                const entryText = e => (e ? `${esc(e.surahName)} (${e.fromAyah}-${e.toAyah})${e.reviewKind ? ` <span class="text-[10px] text-slate-500">${quranTypeLabel(e)}</span>` : ''}` : '<span class="text-slate-400">—</span>');
                const ratingChip = e => (e ? `<span class="rate-chip">${esc(e.rating)}${e.errors ? ` • ${e.errors} أخطاء` : ''}</span>` : '');

                const header = `
                    <div class="session-head">
                        <button onclick="app.activeTab = 'sessions'; app.renderClassWorkspace();" class="tool-btn" aria-label="رجوع إلى الحصص"><i class="fa-solid fa-arrow-right"></i><span>الحصص</span></button>
                        <div class="min-w-0">
                            <h2 class="text-lg font-extrabold text-slate-900">سجل الحصة</h2>
                            <p class="text-xs font-bold text-slate-600">${esc(title)}${recorded ? '' : ' • لم تُسجَّل بعد'}</p>
                        </div>
                        ${this.sessionEdit ? '' : `<button onclick="app.sessionEdit = true; app.renderClassWorkspace();" class="tool-btn active"><i class="fa-solid fa-pen"></i><span>${recorded ? 'تعديل التسجيل' : 'تسجيل الحصة'}</span></button>`}
                    </div>
                `;

                if (!this.sessionEdit) {
                    container.innerHTML = `
                        <div class="animate-pop space-y-3">
                            ${header}
                            ${notes ? `<div class="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-sm text-slate-800"><b>ملاحظات الحصة:</b> ${esc(notes)}</div>` : ''}
                            <div class="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                                <table class="w-full text-right text-sm session-table">
                                    <thead><tr><th>الطالب</th><th>الحضور</th><th>التسميع الجديد</th><th>تقييم الجديد</th><th>المراجعة</th><th>تقييم المراجعة</th><th>السلوك والملاحظات</th></tr></thead>
                                    <tbody>
                                        ${cls.students.map(st => {
                                            const type = this.attendanceType(day[st.id]);
                                            const fresh = this.sessionEntry(cls, st.id, key, 'new');
                                            const review = this.sessionEntry(cls, st.id, key, 'revision');
                                            const beh = behaviorOf(st.id);
                                            return `
                                                <tr>
                                                    <td class="font-bold"><button onclick="app.openStudentFile('${st.id}')" class="hover:underline text-right">${esc(st.name)}</button></td>
                                                    <td>${type ? `<span class="att-pill" style="background:${type.color}">${esc(type.label)}</span>` : '<span class="text-slate-400">لم يُرصد</span>'}</td>
                                                    <td>${entryText(fresh)}</td>
                                                    <td>${ratingChip(fresh)}</td>
                                                    <td>${entryText(review)}</td>
                                                    <td>${ratingChip(review)}</td>
                                                    <td class="text-xs">${beh.map(l => `<span class="${l.points > 0 ? 'text-emerald-700' : 'text-rose-600'} font-bold">${esc(l.label)}</span>${l.note ? ` (${esc(l.note)})` : ''}`).join('، ')}${studentNotes[st.id] ? `<div class="text-slate-600">${esc(studentNotes[st.id])}</div>` : ''}${!beh.length && !studentNotes[st.id] ? '<span class="text-slate-400">—</span>' : ''}</td>
                                                </tr>
                                            `;
                                        }).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    `;
                    return;
                }

                const field = 'w-full px-2 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold';
                const types = this.attendanceTypes();
                const ratings = ['ممتاز متقن', 'جيد جداً', 'جيد', 'يحتاج إعادة'];
                const quranFields = (st, kind, e) => {
                    const rec = this.ensureStudentQuranRecord(cls, st.id);
                    const plan = rec.nextPlan || {};
                    const surah = e?.surahName || '';
                    const hint = kind === 'new' ? `${plan.newSurah} ${plan.newFrom}-${plan.newTo}` : `${plan.revSurah} ${plan.revFrom}-${plan.revTo}`;
                    const p = `s_${st.id}_${kind}`;
                    return `
                        <fieldset class="rec-box ${kind}">
                            <legend>${kind === 'new' ? 'التسميع الجديد' : 'المراجعة'}</legend>
                            <select id="${p}_surah" aria-label="السورة" class="${field}" onchange="app.onSessionSurah('${p}')">
                                <option value="">— لم يُسمِّع — (المقترح: ${esc(hint)})</option>
                                ${this.surahOptionsHtml(surah)}
                            </select>
                            <div class="grid grid-cols-3 gap-1.5 mt-1.5">
                                <input id="${p}_from" type="number" min="1" aria-label="من الآية" placeholder="من" value="${e?.fromAyah ?? ''}" class="${field} text-center">
                                <input id="${p}_to" type="number" min="1" aria-label="إلى الآية" placeholder="إلى" value="${e?.toAyah ?? ''}" class="${field} text-center">
                                <input id="${p}_err" type="number" min="0" aria-label="الأخطاء" placeholder="أخطاء" value="${e?.errors ?? ''}" class="${field} text-center">
                            </div>
                            <select id="${p}_rating" aria-label="التقييم" class="${field} mt-1.5">
                                ${ratings.map(r => `<option value="${r}" ${(e?.rating || 'جيد جداً') === r ? 'selected' : ''}>${r}</option>`).join('')}
                            </select>
                            <button type="button" onclick="app.fillSuggested('${p}', '${st.id}', '${kind}')" class="mt-1.5 text-[11px] font-bold text-indigo-700 underline">استخدام المقترح</button>
                        </fieldset>
                    `;
                };

                container.innerHTML = `
                    <div class="animate-pop space-y-3">
                        ${header}
                        <div class="flex flex-wrap gap-2">
                            ${types.slice(0, 2).map(t => `<button type="button" onclick="app.sessionMarkAll('${t.id}')" class="tool-btn"><span>${esc(t.label)} للجميع</span></button>`).join('')}
                        </div>
                        <div>
                            <label for="sessNotes" class="block text-xs font-bold text-slate-700 mb-1">ملاحظات عامة عن الحصة</label>
                            <textarea id="sessNotes" rows="2" class="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm">${esc(notes)}</textarea>
                        </div>
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
                            ${cls.students.map(st => {
                                const beh = behaviorOf(st.id)[0];
                                return `
                                    <div class="rec-card">
                                        <div class="flex items-center gap-2 mb-2">
                                            <div class="rec-photo ${this.genderClass(st)}">${this.photoHtml(st)}</div>
                                            <strong class="flex-1 min-w-0 truncate text-slate-900">${esc(st.name)}</strong>
                                            <select id="s_${st.id}_att" aria-label="الحضور" class="${field} w-32 att-select">
                                                <option value="">لم يُرصد</option>
                                                ${types.map(t => `<option value="${t.id}" ${day[st.id] === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
                                            </select>
                                        </div>
                                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            ${quranFields(st, 'new', this.sessionEntry(cls, st.id, key, 'new'))}
                                            ${quranFields(st, 'revision', this.sessionEntry(cls, st.id, key, 'revision'))}
                                        </div>
                                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                                            <select id="s_${st.id}_beh" aria-label="السلوك" class="${field}">
                                                <option value="">السلوك: —</option>
                                                ${this.behaviorTypes().map(b => `<option value="${b.id}" ${beh?.badgeId === b.id ? 'selected' : ''}>${esc(b.label)} (${b.points > 0 ? '+' : ''}${b.points})</option>`).join('')}
                                            </select>
                                            <input id="s_${st.id}_note" type="text" aria-label="ملاحظة المعلم" placeholder="ملاحظة المعلم على الطالب" value="${esc(studentNotes[st.id] || '')}" class="${field} font-normal">
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                        <div class="sticky-save">
                            <button onclick="app.saveSessionRecord()" class="w-full py-3 rounded-xl bg-indigo-600 text-white font-extrabold"><i class="fa-solid fa-floppy-disk ml-1"></i> حفظ سجل الحصة</button>
                        </div>
                    </div>
                `;
            },

            onSessionSurah(prefix) {
                const sel = document.getElementById(`${prefix}_surah`);
                const surah = surahByName(sel.value);
                const from = document.getElementById(`${prefix}_from`);
                const to = document.getElementById(`${prefix}_to`);
                if (!surah) return;
                if (!from.value) from.value = 1;
                if (!to.value || Number(to.value) > surah.ayahs) to.value = surah.ayahs;
                to.max = surah.ayahs;
                from.max = surah.ayahs;
            },

            fillSuggested(prefix, stId, kind) {
                const plan = this.ensureStudentQuranRecord(this.getActiveClass(), stId).nextPlan;
                const isNew = kind === 'new';
                document.getElementById(`${prefix}_surah`).value = isNew ? plan.newSurah : plan.revSurah;
                document.getElementById(`${prefix}_from`).value = isNew ? plan.newFrom : plan.revFrom;
                document.getElementById(`${prefix}_to`).value = isNew ? plan.newTo : plan.revTo;
            },

            sessionMarkAll(typeId) {
                document.querySelectorAll('.att-select').forEach(sel => { sel.value = typeId; });
            },

            /** Applies one recitation to the student's surah map and next plan, as the student page does. */
            applyQuranProgress(rec, surah, entry) {
                const isNew = entry.sessionType === 'new';
                const repeat = entry.rating === 'يحتاج إعادة';
                if (isNew) {
                    if (entry.toAyah >= surah.ayahs && !repeat) rec.surahStatus[surah.num] = entry.rating === 'ممتاز متقن' ? 'mastered' : 'memorized';
                    else if (!['memorized', 'mastered'].includes(rec.surahStatus[surah.num])) rec.surahStatus[surah.num] = 'in_progress';
                } else if (entry.rating === 'ممتاز متقن' && entry.toAyah >= surah.ayahs) {
                    rec.surahStatus[surah.num] = 'mastered';
                }
                const plan = repeat ? { surah, from: entry.fromAyah, to: entry.toAyah } : this.planNextSession(rec, surah, entry.fromAyah, entry.toAyah, isNew);
                if (isNew) Object.assign(rec.nextPlan, { newSurah: plan.surah.name, newFrom: plan.from, newTo: plan.to });
                else Object.assign(rec.nextPlan, { revSurah: plan.surah.name, revFrom: plan.from, revTo: plan.to });
            },

            saveSessionRecord() {
                const cls = this.getActiveClass();
                const key = this.activeSessionKey;
                const date = key.split('~')[0];
                const value = id => document.getElementById(id)?.value.trim() || '';
                const entries = [];
                // Validate everything first, so nothing is half saved.
                for (const st of cls.students) {
                    for (const kind of ['new', 'revision']) {
                        const p = `s_${st.id}_${kind}`;
                        const surahName = value(`${p}_surah`);
                        if (!surahName) {
                            entries.push({ st, kind, remove: true });
                            continue;
                        }
                        const surah = surahByName(surahName);
                        const from = Number(value(`${p}_from`)) || 1;
                        const to = Number(value(`${p}_to`)) || surah.ayahs;
                        if (from < 1 || to > surah.ayahs || from > to) {
                            this.showToast(`${st.name}: آيات سورة ${surah.name} من 1 إلى ${surah.ayahs}`, 'error');
                            document.getElementById(`${p}_from`)?.focus();
                            return;
                        }
                        entries.push({ st, kind, surah, from, to, errors: Math.max(0, Number(value(`${p}_err`)) || 0), rating: value(`${p}_rating`) });
                    }
                }

                const att = { ...((cls.attendance || {})[key] || {}) };
                cls.students.forEach(st => {
                    const status = value(`s_${st.id}_att`);
                    if (status) att[st.id] = status;
                    else delete att[st.id];
                });
                if (!cls.attendance) cls.attendance = {};
                if (Object.keys(att).length) cls.attendance[key] = att;
                else delete cls.attendance[key];

                entries.forEach(e => {
                    const rec = this.ensureStudentQuranRecord(cls, e.st.id);
                    const existing = this.sessionEntry(cls, e.st.id, key, e.kind);
                    if (e.remove) {
                        if (existing) rec.logs = rec.logs.filter(l => l !== existing);
                        return;
                    }
                    const entry = {
                        id: existing?.id || `qlog_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                        date,
                        lessonKey: key,
                        sessionType: e.kind,
                        surahName: e.surah.name,
                        fromAyah: e.from,
                        toAyah: e.to,
                        errors: e.errors,
                        tajweedNotes: existing?.tajweedNotes || '',
                        rating: e.rating
                    };
                    const changed = !existing || existing.surahName !== entry.surahName || existing.fromAyah !== entry.fromAyah || existing.toAyah !== entry.toAyah || existing.rating !== entry.rating;
                    if (existing) Object.assign(existing, entry);
                    else rec.logs.unshift(entry);
                    if (changed) this.applyQuranProgress(rec, e.surah, entry);
                });

                cls.lessonStudentNotes = cls.lessonStudentNotes || {};
                const notesForKey = {};
                cls.students.forEach(st => {
                    const note = value(`s_${st.id}_note`);
                    if (note) notesForKey[st.id] = note.slice(0, 500);

                    const chosen = value(`s_${st.id}_beh`);
                    const old = (cls.behaviorLogs || []).find(l => l.studentId === st.id && l.lessonKey === key);
                    const type = this.behaviorTypes().find(b => b.id === chosen);
                    if (!type) {
                        if (old) cls.behaviorLogs = cls.behaviorLogs.filter(l => l !== old);
                        return;
                    }
                    const log = { id: old?.id || `beh_${Date.now()}_${st.id}`, studentId: st.id, badgeId: type.id, label: type.label, points: type.points, type: type.type, date, note: '', lessonKey: key };
                    if (old) Object.assign(old, log);
                    else (cls.behaviorLogs = cls.behaviorLogs || []).push(log);
                });
                if (Object.keys(notesForKey).length) cls.lessonStudentNotes[key] = notesForKey;
                else delete cls.lessonStudentNotes[key];

                cls.lessonNotes = cls.lessonNotes || {};
                const general = value('sessNotes');
                if (general) cls.lessonNotes[key] = general.slice(0, 2000);
                else delete cls.lessonNotes[key];

                this.saveData();
                this.sessionEdit = false;
                this.renderClassWorkspace();
                sfx.play('positive');
                this.showToast('تم حفظ سجل الحصة');
            },

            /* ==========================================
               CIRCLE HOME: SEATS OR LIST, AND MANAGEMENT BUTTONS
               ========================================== */
            /* ==========================================
               CIRCLE PAGE: HEADER, TIMER, FIVE ARCHES
               ========================================== */
            TIMER_KEY: 'moallemkit_class_timers_v3',

            classTimers() {
                try {
                    return JSON.parse(localStorage.getItem(this.TIMER_KEY)) || {};
                } catch (e) {
                    return {};
                }
            },

            /** Each circle has its own timer. It waits for the teacher to start the circle, and is cleared every day. */
            classTimer(classId) {
                const all = this.classTimers();
                const today = getTodayStr(0);
                const saved = all[classId];
                return saved?.day === today && saved.key ? saved : { day: today, key: '', ms: 0, since: 0 };
            },

            saveClassTimer(classId, timer) {
                const today = getTodayStr(0);
                const all = Object.fromEntries(Object.entries(this.classTimers()).filter(([, t]) => t?.day === today));
                all[classId] = timer;
                try {
                    localStorage.setItem(this.TIMER_KEY, JSON.stringify(all));
                } catch (e) { /* the timer is a convenience: a full storage must not stop the page */ }
            },

            classTimerText(classId) {
                const t = this.classTimer(classId);
                const total = Math.floor(this.timerMs(t) / 1000);
                return [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60].map(n => String(n).padStart(2, '0')).join(':');
            },

            timerMs(t) {
                return Math.max(0, t.ms + (t.since ? Date.now() - t.since : 0));
            },

            isRunning(cls, key) {
                return this.classTimer(cls.id).key === key;
            },

            lessonDuration(time) {
                const mins = Math.round((time?.ms || 0) / 60000);
                return mins ? ` • المدة ${this.durationText(mins)}` : '';
            },

            clockNow() {
                const now = new Date();
                return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            },

            /** Starting a circle records today's session with its real time. */
            startCircle(fresh = false) {
                const cls = this.getActiveClass();
                const today = getTodayStr(0);
                const times = cls.lessonTimes = cls.lessonTimes || {};
                const done = Object.keys(times).filter(k => k.split('~')[0] === today)
                    .sort((a, b) => Number(a.split('~')[1] || 1) - Number(b.split('~')[1] || 1));
                if (done.length && !fresh) {
                    const last = done[done.length - 1];
                    this.openModal('بدء الحلقة', `
                        <div class="space-y-3">
                            <p class="text-sm text-slate-600 leading-7">سُجلت حلقة اليوم وبدأت <bdi dir="ltr">${esc(times[last].start)}</bdi>. هل تتابعها أم تبدأ حلقة أخرى؟</p>
                            <button onclick="app.closeModal(); app.runCircle('${last}')" class="w-full p-3 rounded-xl bg-indigo-600 text-white text-sm font-bold">متابعة الحلقة نفسها</button>
                            <button onclick="app.closeModal(); app.startCircle(true)" class="w-full p-3 rounded-xl bg-white border border-indigo-300 text-indigo-700 text-sm font-bold">بدء حلقة جديدة</button>
                        </div>
                    `);
                    return;
                }
                // The session planned for this hour, else the next free one of the day.
                const planned = this.occurrences(cls, today, today).filter(o => !o.cancelled && !times[o.key]);
                const now = this.clockNow();
                let key = (planned.find(o => o.end > now) || planned[0])?.key;
                for (let n = 1; !key; n++) if (!times[lessonKeyOf(today, n)]) key = lessonKeyOf(today, n);
                times[key] = { start: now, end: '', ms: 0 };
                this.runCircle(key);
                this.undoCandidate = null;
                this.showToast(`بدأت الحلقة ${now} وسُجلت في الجدول`);
            },

            runCircle(key) {
                const cls = this.getActiveClass();
                const time = cls.lessonTimes[key];
                time.end = '';
                this.saveClassTimer(cls.id, { day: getTodayStr(0), key, ms: time.ms || 0, since: Date.now() });
                this.selectedDate = getTodayStr(0);
                this.selectedLesson = Number(key.split('~')[1] || 1);
                this.saveData();
                this.refreshAfterTimer();
            },

            /** An open mushaf keeps its place and its marks: only the header changes. */
            refreshAfterTimer() {
                const cls = this.getActiveClass();
                if (this.activeTab === 'recite' || (this.activeTab === 'session' && this.sessionEdit)) this.renderClassHead(cls);
                else this.renderClassWorkspace();
            },

            /** The clock stops at once; the teacher then goes on, or ends the circle. */
            pauseCircle() {
                const cls = this.getActiveClass();
                const t = this.classTimer(cls.id);
                if (!t.key) return;
                if (t.since) {
                    const ms = this.timerMs(t);
                    this.saveClassTimer(cls.id, { ...t, ms, since: 0 });
                    cls.lessonTimes = cls.lessonTimes || {};
                    cls.lessonTimes[t.key] = { start: cls.lessonTimes[t.key]?.start || this.clockNow(), end: this.clockNow(), ms };
                    this.saveData();
                    this.renderClassHead(cls);
                }
                this.openModal('الحلقة متوقفة', `
                    <div class="space-y-3 text-center">
                        <p class="text-3xl font-extrabold text-slate-900" dir="ltr">${this.classTimerText(cls.id)}</p>
                        <button onclick="app.closeModal(); app.runCircle('${t.key}')" class="w-full p-3 rounded-xl bg-indigo-600 text-white text-sm font-bold">متابعة الحلقة</button>
                        <button onclick="app.endCircle()" class="w-full p-3 rounded-xl bg-white border border-indigo-300 text-indigo-700 text-sm font-bold">إنهاء الحلقة</button>
                        <button onclick="app.cancelCircleStart()" class="w-full p-2 text-xs font-bold text-rose-600">بدأتها بالخطأ، احذف توقيتها</button>
                    </div>
                `);
            },

            endCircle() {
                const cls = this.getActiveClass();
                this.saveClassTimer(cls.id, { day: getTodayStr(0), key: '', ms: 0, since: 0 });
                this.closeModal();
                this.refreshAfterTimer();
                this.undoCandidate = null;
                this.showToast('انتهت الحلقة، وتجدها في الجدول ضمن السابقة');
            },

            cancelCircleStart() {
                const cls = this.getActiveClass();
                delete (cls.lessonTimes || {})[this.classTimer(cls.id).key];
                this.saveClassTimer(cls.id, { day: getTodayStr(0), key: '', ms: 0, since: 0 });
                this.saveData();
                this.closeModal();
                this.refreshAfterTimer();
                this.undoCandidate = null;
                this.showToast('حُذف توقيت الحلقة، وبقي الحضور والتسميع كما هما', 'info');
            },

            confirmRemoveLessonTime(key) {
                const date = key.split('~')[0];
                this.openModal('حذف التوقيت', `
                    <div class="space-y-4">
                        <p class="text-sm text-slate-600 leading-7">سيُحذف وقت بدء حلقة ${weekdayName(date)} ${fmtDate(date)} ومدتها. الحضور والتسميع المسجلان فيها لا يُحذفان.</p>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button onclick="app.removeLessonTime('${key}')" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">حذف التوقيت</button>
                        </div>
                    </div>
                `);
            },

            removeLessonTime(key) {
                delete (this.getActiveClass().lessonTimes || {})[key];
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast('حُذف التوقيت', 'info');
            },

            /** A circle lasts two hours at most: a forgotten one ends by itself, at its two hours. */
            CIRCLE_LIMIT_MS: 2 * 60 * 60 * 1000,

            /** "08:15" plus minutes, as "10:15". */
            addMinutesClock(hhmm, mins) {
                const [h, m] = String(hhmm || '').split(':').map(Number);
                if (Number.isNaN(h) || Number.isNaN(m)) return '';
                const total = (h * 60 + m + mins) % 1440;
                return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
            },

            /** Ends every running circle that reached its limit, also one left open while the page was closed. */
            endExpiredCircles() {
                let ended = false;
                Object.entries(this.classTimers()).forEach(([classId, t]) => {
                    if (!t?.key) return;
                    const ms = Math.max(0, (t.ms || 0) + (t.since ? Date.now() - t.since : 0));
                    if (ms < this.CIRCLE_LIMIT_MS) return;
                    const cls = this.data.classes.find(c => c.id === classId);
                    if (cls) {
                        cls.lessonTimes = cls.lessonTimes || {};
                        const start = cls.lessonTimes[t.key]?.start || '';
                        cls.lessonTimes[t.key] = { start, end: this.addMinutesClock(start, this.CIRCLE_LIMIT_MS / 60000), ms: this.CIRCLE_LIMIT_MS };
                        this.saveData();
                    }
                    this.saveClassTimer(classId, { day: t.day, key: '', ms: 0, since: 0 });
                    if (classId === this.activeClassId) ended = true;
                });
                if (ended) {
                    this.refreshAfterTimer();
                    this.showToast('انتهت الحلقة تلقائياً بعد ساعتين');
                }
                return ended;
            },

            /** Recording controls in a circle that has not started do nothing; they are shown dimmed. */
            bindCirclePulse() {
                if (this.circlePulseBound) return;
                this.circlePulseBound = true;
                // Recording controls stay visible but do nothing until the circle is started.
                document.addEventListener('click', e => {
                    if (!document.body.classList.contains('circle-idle')) return;
                    const rec = e.target.closest?.('.cpanel .spill, .cpanel .sgo, .cpanel .spick, .cpanel [data-rec]');
                    if (!rec) return;
                    e.preventDefault();
                    e.stopPropagation();
                    this.showToast('ابدأ الحلقة أولاً لتسجيل الحضور والتسميع والتقييم', 'info');
                }, true);
            },

            tickClassTimer() {
                if (this.timerTick) return;
                this.endExpiredCircles();
                this.timerTick = setInterval(() => {
                    if (this.endExpiredCircles()) return;
                    const el = document.getElementById('classTimerText');
                    if (el && this.activeClassId) el.textContent = this.classTimerText(this.activeClassId);
                }, 1000);
            },

            studentCountText(n) {
                if (n === 0) return 'لا طلاب بعد';
                if (n === 1) return 'طالب واحد';
                if (n === 2) return 'طالبان';
                const rest = n % 100;
                if (rest >= 3 && rest <= 10) return `${n} طلاب`;
                return rest >= 11 ? `${n} طالباً` : `${n} طالب`;
            },

            /** The arch that stays lit for each screen; inner screens belong to the students' arch. */
            currentArch() {
                return ['recite', 'behavior', 'grades', 'reports'].includes(this.activeTab) ? this.activeTab : 'seating';
            },

            renderClassHead(cls) {
                const timer = this.classTimer(cls.id);
                const running = Boolean(timer.since);
                const parts = [cls.subject ? `<span>${esc(cls.subject)}</span>` : '', `<span>${this.studentCountText(cls.students.length)}</span>`].filter(Boolean);
                const startedAt = timer.key ? (cls.lessonTimes?.[timer.key]?.start || '') : '';
                const state = !timer.key
                    ? `<span class="chead-chip wait">بانتظار البدء</span>`
                    : (running ? `<span class="chead-chip live"><i aria-hidden="true"></i>جارية الآن</span>` : `<span class="chead-chip paused">متوقفة مؤقتاً</span>`);

                document.body.classList.toggle('circle-live', running);
                document.body.classList.toggle('circle-idle', !timer.key);
                this.bindCirclePulse();
                document.getElementById('classHead').innerHTML = `
                    <div class="chead">
                        ${!timer.key ? `<div class="start-wrap"><button class="chead-start" aria-describedby="start-hint" onclick="app.startCircle()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z" fill="currentColor"></path></svg><span>بدء الحلقة</span></button><span id="start-hint">اضغط لبدء التعديل</span></div>` : `<div class="start-wrap">
                            <button class="chead-start" onclick="app.pauseCircle()" aria-label="${running ? 'إيقاف الحلقة أو إنهاؤها' : 'متابعة الحلقة أو إنهاؤها'}">
                                <i class="fa-solid ${running ? 'fa-pause' : 'fa-play'}" aria-hidden="true"></i>
                                ${running ? 'إيقاف' : 'متابعة'}
                            </button>
                            ${startedAt ? `<span class="chead-started">بدأت ${esc(startedAt)}</span>` : ''}
                        </div>`}
                        <div class="circle-summary">
                            <h1>${esc(cls.name)}</h1>
                            <p>${parts.join('<i aria-hidden="true">•</i>')}</p>
                        </div>
                        <div class="chead-datecol">
                            <button class="chead-date" dir="ltr" onclick="app.openClassOptions()" aria-label="تاريخ الحصة ${fmtDate(this.selectedDate)}، اضغط لتغييره">${fmtDate(this.selectedDate)}</button>
                            <div class="chead-state" role="status">
                                ${state}
                                ${timer.key ? `<span id="classTimerText" dir="ltr" role="timer">${this.classTimerText(cls.id)}</span>` : '<span dir="ltr" class="chead-idle-time">00:00:00</span>'}
                            </div>
                        </div>
                    </div>
                `;
                const info = document.getElementById('headerClassInfo');
                if (info) info.textContent = `${this.studentCountText(cls.students.length)} ▪ ${this.scheduleText(cls)}`;
            },

            renderArches() {
                const now = this.currentArch();
                document.getElementById('classTabs').innerHTML = CLASS_ARCHES.map(a => `
                    <button aria-label="${a.label}" class="ctab ${a.id === now ? 'on' : ''}" data-tab="${a.id}" onclick="app.switchTab('${a.id}')" ${a.id === now ? 'aria-current="page"' : ''}>
                        <span class="ctab-icon"><i aria-hidden="true" class="fa-solid ${a.tabIcon}"></i></span>
                        <span class="ctab-label">${a.shortLabel}</span>
                    </button>
                `).join('');
            },

            /** One step back: from a page inside the circle to its list, and from the list to the circles. */
            classBack() {
                const r = this.recite;
                if (this.activeTab === 'recite' && r?.studentId) {
                    if (r.viewLog) this.guardRecite(() => this.openStudentFile(r.studentId));
                    else this.cancelRecite();
                } else if (this.activeTab === 'quran') this.closeStudentFile();
                else if (this.activeTab === 'session') this.switchTab('sessions');
                else if (this.activeTab === 'sessions') this.switchTab('seating');
                else if (this.activeTab === 'seating' && this.circleView === 'seats') this.setCircleView('list');
                else this.showDashboard();
            },

            /** Everything about the circle that is not one of the five arches: filter, day, seats, sessions, messages. */
            openClassOptions() {
                const cls = this.getActiveClass();
                const lessons = Math.max(this.selectedLesson, ...Object.keys(cls.attendance || {})
                    .filter(k => k.startsWith(this.selectedDate))
                    .map(k => Number(k.split('~')[1] || 1)));
                const filters = [['', 'الكل'], ...this.attendanceTypes().map(t => [t.id, t.label]), ['none', 'لم يُرصد']];
                const link = (icon, text, action) => `<button onclick="app.closeModal(); ${action}" class="opt-link"><i class="fa-solid ${icon}"></i><span>${text}</span></button>`;
                this.openModal('خيارات الحلقة', `
                    <div class="class-options">
                        <h4>عرض الطلاب حسب الحضور</h4>
                        <div class="opt-chips">
                            ${filters.map(([id, label]) => `<button onclick="app.rosterFilter = '${id}'; app.closeModal(); app.switchTab('seating');" aria-pressed="${(this.rosterFilter || '') === id}">${esc(label)}</button>`).join('')}
                        </div>
                        <h4>يوم الحضور</h4>
                        <div class="opt-day">
                            <button onclick="app.shiftAttendanceDate(-1); app.openClassOptions();" aria-label="اليوم السابق"><i class="fa-solid fa-chevron-right"></i></button>
                            ${this.dateInputHtml('attDateInput', this.selectedDate, 'aria-label="تاريخ الحصة" onchange="app.onAttendanceDateText(this.value); app.openClassOptions();"')}
                            <button onclick="app.shiftAttendanceDate(1); app.openClassOptions();" aria-label="اليوم التالي"><i class="fa-solid fa-chevron-left"></i></button>
                            <button onclick="app.selectedDate = getTodayStr(0); app.selectedLesson = 1; app.renderClassWorkspace(); app.openClassOptions();" class="wide">اليوم</button>
                            <select aria-label="الحصة" onchange="app.selectedLesson = Number(this.value); app.renderClassWorkspace();">
                                ${Array.from({ length: lessons + 1 }, (_, i) => i + 1).map(n => `<option value="${n}" ${n === this.selectedLesson ? 'selected' : ''}>${n > lessons ? 'حصة أخرى' : `الحصة ${n}`}</option>`).join('')}
                            </select>
                        </div>
                        <h4>الحلقة</h4>
                        <div class="opt-links">
                            ${link('fa-calendar-check', 'الحصص', "app.switchTab('sessions')")}
                            ${link('fa-chair', 'المقاعد', "app.activeTab = 'seating'; app.setCircleView('seats')")}
                            ${link('fa-envelope', 'مراسلة', 'app.openMessageMenu()')}
                            ${link('fa-gear', 'إعدادات الحلقة', `app.openClassModal('${cls.id}')`)}
                            ${link('fa-rotate-left', 'مسح حضور اليوم', 'app.clearDayAttendance()')}
                            ${this.classTimer(cls.id).key ? link('fa-clock', 'إنهاء الحلقة', 'app.pauseCircle()') : link('fa-clock', 'بدء الحلقة', 'app.startCircle()')}
                        </div>
                    </div>
                `);
            },

            /** One student in any of the five lists: picture, two lines of text, and the action on the left. */
            studentRow(st, { sub = '', sub2 = '', action, end = '', cls = '' }) {
                return `
                    <div class="srow ${cls} ${this.genderClass(st)}">
                        <button class="srow-main" onclick="${action}">
                            <span class="srow-photo">${this.photoHtml(st)}</span>
                            <span class="srow-text"><strong>${esc(st.name)}</strong>${sub ? `<small>${sub}</small>` : ''}${sub2 ? `<small>${sub2}</small>` : ''}</span>
                        </button>
                        ${end}
                    </div>
                `;
            },

            emptyCircleHtml() {
                return `<div class="cempty"><p>الحلقة فارغة. أضف طلابك ليظهروا هنا.</p><button onclick="app.openAddStudentMenu()" class="cbtn">إضافة الطلاب</button></div>`;
            },

            /** A surah with its verses never breaks across two lines. */
            keepTogether(text) {
                return `<span class="nw">${esc(text)}</span>`;
            },

            planLine(plan, type) {
                return type === 'new' ? `${plan.newSurah} ${plan.newFrom}-${plan.newTo}` : `${plan.revSurah} ${plan.revFrom}-${plan.revTo}`;
            },

            renderCircleHome(cls, container) {
                if (this.circleView === 'seats') {
                    container.innerHTML = `${this.innerBackHtml('رجوع إلى قائمة الطلاب')}<div class="csheet" id="circleBody"></div>`;
                    this.renderSeatingTab(cls, container.querySelector('#circleBody'));
                    return;
                }
                this.renderRosterTab(cls, container);
                this.renderArchivedStudents(cls, container);
            },

            innerBackHtml(text) {
                return `<button onclick="app.classBack()" class="cbtn inner-back no-print"><i class="fa-solid fa-arrow-right"></i><span>${text}</span></button>`;
            },

            renderRosterTab(cls, container) {
                const q = (this.rosterSearchQuery || '').trim().toLowerCase();
                const day = (cls.attendance || {})[this.attendanceKey()] || {};
                const types = this.attendanceTypes();
                const filter = this.rosterFilter || '';
                const shown = cls.students.filter(s => (!q || s.name.toLowerCase().includes(q))
                    && (!filter || (filter === 'none' ? !this.attendanceType(day[s.id]) : day[s.id] === filter)));
                const filterLabel = filter === 'none' ? 'لم يُرصد' : this.attendanceType(filter)?.label;

                const row = st => {
                    const type = this.attendanceType(day[st.id]);
                    const rec = this.ensureStudentQuranRecord(cls, st.id);
                    const last = rec.logs[0];
                    const sub = last ? `سورة ${esc(last.surahName)} - ${esc(quranTypeLabel(last))}` : `المقرر: ${esc(this.planLine(rec.nextPlan, 'new'))}`;
                    const mark = type?.countsAs === 'present'
                        ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.500 8.500l3.500 3.500 7.500-8" fill="none" stroke="#5fe3a1" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
                        : `<b style="${type ? `background:${esc(type.color)}` : ''}"></b>`;
                    return this.studentRow(st, {
                        sub,
                        action: `app.openStudentFile('${st.id}')`,
                        end: `<button class="spill ${type ? `is-${type.countsAs}` : 'is-none'}" onclick="app.CycleStudentAttendance('${st.id}')" aria-label="حضور ${esc(st.name)}: ${esc(type?.label || 'لم يُرصد')}، اضغط لتغييره">${mark}<span>${esc(type?.label || 'لم يُرصد')}</span></button>`
                    });
                };

                container.innerHTML = `
                    <div class="chead-row">
                        <h2>قائمة الطلاب والحضور <small>(${this.studentCountText(cls.students.length)})</small></h2>
                        <div class="cbtns">
                            <button onclick="app.openClassTools('${cls.id}')" class="cbtn">أدوات الحصة</button>
                            <button data-rec onclick="app.markAllAttendance('${types[0].id}')" class="cbtn">حضور جماعي</button>
                        </div>
                    </div>
                    <div class="csearch">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <input type="search" id="rosterSearchInput" value="${esc(this.rosterSearchQuery)}" oninput="app.onRosterSearch(this.value)" placeholder="ابحث عن طالب..." aria-label="ابحث عن طالب">
                        <button onclick="app.openClassOptions()" class="${filter ? 'filtered' : ''}" aria-label="تصفية وخيارات"><i class="fa-solid fa-sliders"></i></button>
                    </div>
                    ${filterLabel ? `<button class="cfilter" onclick="app.rosterFilter = ''; app.renderClassWorkspace();">${esc(filterLabel)} (${shown.length})<i class="fa-solid fa-xmark"></i></button>` : ''}
                    ${!cls.students.length ? this.emptyCircleHtml() : (shown.length ? `<div class="srows">${shown.map(row).join('')}</div>` : '<p class="cempty">لا يوجد طالب مطابق</p>')}
                    <div class="cfab"><button onclick="app.openAddStudentMenu()"><i class="fa-solid fa-plus"></i><span>إضافة طالب جديد</span></button></div>
                `;
            },

            renderRecitePicker(cls, container) {
                const type = this.recite?.type || 'new';
                const types = [['new', 'تسميع جديد', 'fa-circle-check'], ['near', 'مراجعة قريبة', 'fa-book-open'], ['far', 'مراجعة بعيدة', 'fa-clock-rotate-left']];
                container.innerHTML = `
                    <div class="cbox">
                        <h2>جلسة التسميع</h2>
                        <p>اختر نوع التسميع، ثم الطالب الذي تستمع إليه</p>
                        <div class="ctypes" role="group" aria-label="نوع التسميع">
                            ${types.map(([k, l, icon]) => `<button data-type="${k}" onclick="app.recite = { ...(app.recite || {}), type: '${k}' }; app.renderClassWorkspace();" aria-pressed="${type === k}"><i class="fa-solid ${icon}"></i><span>${l}</span></button>`).join('')}
                        </div>
                    </div>
                    ${cls.students.length ? `<div class="srows" data-type="${type}">${cls.students.map(st => {
                        const rec = this.ensureStudentQuranRecord(cls, st.id);
                        const last = rec.logs[0];
                        const start = `app.startRecite('${st.id}', '${type}')`;
                        return this.studentRow(st, {
                            sub: `المقترح: ${this.keepTogether(this.planLine(rec.nextPlan, type))}`,
                            sub2: last ? `آخر تسميع: ${esc(quranTypeLabel(last))} ▪ ${this.keepTogether(`${last.surahName} ${last.fromAyah}-${last.toAyah}`)}` : '',
                            action: start,
                            end: `<button class="sgo" onclick="${start}" aria-label="بدء تسميع ${esc(st.name)}"><i class="fa-solid fa-book-open"></i><span>بدء</span></button>`
                        });
                    }).join('')}</div>` : this.emptyCircleHtml()}
                `;
            },

            renderBehaviorTab(cls, container) {
                const selecting = this.behaviorSelectMode;
                const picked = this.selectedBehaviorStudentIds;
                const logs = [...(cls.behaviorLogs || [])].reverse().slice(0, 20);
                const nameOf = id => cls.students.find(s => s.id === id)?.name
                    || (cls.archivedStudents || []).find(s => s.id === id)?.name || 'طالب محذوف';

                container.innerHTML = `
                    <div class="chead-row">
                        <h2>تقييم السلوك <small>(${this.studentCountText(cls.students.length)})</small></h2>
                        ${cls.students.length ? `<div class="cbtns">
                            ${selecting ? '<button onclick="app.toggleSelectAllBehaviorStudents()" class="cbtn">تحديد الكل</button>' : ''}
                            <button data-rec onclick="app.toggleBehaviorSelect()" class="cbtn">${selecting ? 'إلغاء' : 'تقييم جماعي'}</button>
                        </div>` : ''}
                    </div>
                    <p class="chint">${selecting ? 'اختر الطلاب، ثم اضغط زر التقييم في الأسفل' : 'اضغط على الطالب لإضافة تقييم إيجابي أو سلبي مع ملاحظة'}</p>
                    ${cls.students.length ? `<div class="srows">${cls.students.map(st => {
                        const stats = this.getStudentBehaviorStats(cls, st.id);
                        const on = picked.includes(st.id);
                        const action = selecting ? `app.toggleBehaviorStudentSelection('${st.id}')` : `app.openGiveBehaviorModal(['${st.id}'])`;
                        return this.studentRow(st, {
                            cls: on ? 'picked' : '',
                            sub: `${stats.positive} إيجابي ▪ ${stats.negative} سلبي`,
                            action,
                            end: selecting
                                ? `<button class="spick" onclick="${action}" aria-pressed="${on}" aria-label="اختيار ${esc(st.name)}">${on ? '<i class="fa-solid fa-check"></i>' : ''}</button>`
                                : `<button class="spill ${stats.net > 0 ? 'is-present' : (stats.net < 0 ? 'is-absent' : 'is-none')}" onclick="${action}" aria-label="نقاط ${esc(st.name)}"><span dir="ltr">${stats.net > 0 ? '+' : ''}${stats.net}</span><i class="fa-solid fa-star"></i></button>`
                        });
                    }).join('')}</div>` : this.emptyCircleHtml()}
                    ${logs.length ? `
                        <div class="cbox clogs">
                            <h2>آخر التقييمات</h2>
                            ${logs.map(log => `
                                <div class="clog">
                                    <span><strong>${esc(nameOf(log.studentId))}</strong><small>${esc(log.label)} (<bdi dir="ltr">${log.points > 0 ? '+' : ''}${log.points}</bdi>) ▪ ${fmtDate(log.date)}${log.note ? ` ▪ ${esc(log.note)}` : ''}</small></span>
                                    <button onclick="app.deleteBehaviorLog('${log.id}')" aria-label="حذف السجل"><i class="fa-solid fa-trash-can"></i></button>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    ${selecting ? `<div class="cfab"><button onclick="app.openGiveBehaviorModal(app.selectedBehaviorStudentIds)" ${picked.length ? '' : 'disabled'}><i class="fa-solid fa-star"></i><span>تقييم المختارين (${picked.length})</span></button></div>` : ''}
                `;
            },

            /** Homework is each student's next portion; tests are the gradebook. */
            renderWorkTab(cls, container) {
                const tests = this.workView === 'tests';
                container.innerHTML = `
                    <div class="cseg" role="group" aria-label="الواجب أو الاختبارات">
                        <button onclick="app.workView = 'homework'; app.renderClassWorkspace();" aria-pressed="${!tests}">الواجب</button>
                        <button onclick="app.workView = 'tests'; app.renderClassWorkspace();" aria-pressed="${tests}">الاختبارات</button>
                    </div>
                    <div id="workBody" class="${tests ? 'csheet' : ''}"></div>
                `;
                const body = container.querySelector('#workBody');
                if (tests) {
                    this.renderGradesTab(cls, body);
                    return;
                }
                body.innerHTML = `
                    <div class="chead-row"><h2>واجب الحصة القادمة</h2></div>
                    <p class="chint">يتحدد تلقائيًا بعد كل تسميع، ويمكنك تعديله لكل طالب</p>
                    ${cls.students.length ? `<div class="srows">${cls.students.map(st => {
                        const plan = this.ensureStudentQuranRecord(cls, st.id).nextPlan;
                        const edit = `app.openHomeworkModal('${st.id}')`;
                        return this.studentRow(st, {
                            sub: `الحفظ: ${this.keepTogether(this.planLine(plan, 'new'))}`,
                            sub2: `المراجعة: ${this.keepTogether(this.planLine(plan, 'near'))}`,
                            action: edit,
                            end: `<button class="sgo" onclick="${edit}" aria-label="تعديل واجب ${esc(st.name)}"><i class="fa-solid fa-pen"></i><span>تعديل</span></button>`
                        });
                    }).join('')}</div>` : this.emptyCircleHtml()}
                `;
            },

            openHomeworkModal(studentId) {
                const cls = this.getActiveClass();
                const st = cls.students.find(s => s.id === studentId);
                const plan = this.ensureStudentQuranRecord(cls, studentId).nextPlan;
                const part = (key, title) => `
                    <fieldset class="hw-part">
                        <legend>${title}</legend>
                        <select id="hw_${key}_surah" aria-label="${title}: السورة">${ALL_SURAHS.map(s => `<option value="${esc(s.name)}" ${s.name === plan[`${key}Surah`] ? 'selected' : ''}>${s.num}. ${esc(s.name)}</option>`).join('')}</select>
                        <label>من الآية <input id="hw_${key}_from" type="number" inputmode="numeric" min="1" value="${esc(plan[`${key}From`])}"></label>
                        <label>إلى الآية <input id="hw_${key}_to" type="number" inputmode="numeric" min="1" value="${esc(plan[`${key}To`])}"></label>
                    </fieldset>`;
                this.openModal(`واجب ${st.name}`, `
                    <form onsubmit="event.preventDefault(); app.saveHomework('${studentId}');" class="space-y-3">
                        ${part('new', 'الحفظ الجديد')}
                        ${part('rev', 'المراجعة')}
                        <button type="submit" class="w-full p-3 rounded-xl bg-indigo-600 text-white text-sm font-bold">حفظ الواجب</button>
                    </form>
                `);
            },

            saveHomework(studentId) {
                const plan = {};
                for (const key of ['new', 'rev']) {
                    const surah = surahByName(document.getElementById(`hw_${key}_surah`).value);
                    const from = Number(document.getElementById(`hw_${key}_from`).value);
                    const to = Number(document.getElementById(`hw_${key}_to`).value);
                    if (!surah || !Number.isInteger(from) || !Number.isInteger(to) || from < 1 || from > to || to > surah.ayahs) {
                        this.showToast(surah ? `سورة ${surah.name}: الآيات من 1 إلى ${surah.ayahs}` : 'اختر سورة من القائمة', 'error');
                        return;
                    }
                    Object.assign(plan, { [`${key}Surah`]: surah.name, [`${key}From`]: from, [`${key}To`]: to });
                }
                Object.assign(this.ensureStudentQuranRecord(this.getActiveClass(), studentId).nextPlan, plan);
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast('تم حفظ الواجب');
            },

            /** The figures of one session: the day shown in the circle's header. */
            sessionFigures(cls) {
                const day = (cls.attendance || {})[this.attendanceKey()] || {};
                const meaning = { present: 0, late: 0, absent: 0, excused: 0 };
                cls.students.forEach(st => {
                    const m = this.attendanceMeaning(day[st.id]);
                    if (m in meaning) meaning[m]++;
                });
                const marked = meaning.present + meaning.late + meaning.absent + meaning.excused;
                const points = { 'ممتاز متقن': 5, 'جيد جداً': 4, 'جيد': 3, 'يحتاج إعادة': 2 };
                const logs = cls.students.map(st => ({ st, logs: this.ensureStudentQuranRecord(cls, st.id).logs.filter(l => l.date === this.selectedDate) }));
                const scores = logs.flatMap(x => x.logs).map(l => points[l.rating]).filter(Boolean);
                return {
                    ...meaning,
                    marked,
                    attPct: marked ? Math.round((meaning.present + meaning.late) / marked * 100) : null,
                    recited: logs.filter(x => x.logs.length).length,
                    logs,
                    score: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length * 10) / 10 : null,
                    behavior: (cls.behaviorLogs || []).filter(l => l.date === this.selectedDate)
                };
            },

            renderReportsHub(cls, container) {
                const f = this.sessionFigures(cls);
                const total = cls.students.length;
                const card = (title, pct, note, gold = '') => `<div class="cstat"><strong>${title}</strong><span class="cbar ${gold}"><i style="width:${Math.max(0, Math.min(100, pct || 0))}%"></i></span><small>${note}</small></div>`;
                const row = (icon, title, note, kind, end = '<i class="fa-solid fa-chevron-left"></i>') => `
                    <button class="crep" onclick="app.openSessionReport('${kind}')">
                        <svg viewBox="0 0 48 48" aria-hidden="true">${icon}</svg>
                        <span><strong>${title}</strong><small>${note}</small></span>
                        ${end}
                    </button>`;
                const icon = id => CLASS_ARCHES.find(a => a.id === id).icon;
                const scoreWord = f.score === null ? 'لا تسميع في هذا اليوم' : (f.score >= 4.5 ? 'ممتاز' : (f.score >= 3.5 ? 'جيد جداً' : (f.score >= 2.5 ? 'جيد' : 'يحتاج إعادة')));
                container.innerHTML = `
                    <div class="no-print">
                        <div class="chead-row">
                            <h2>تقارير الجلسة الحالية والطلاب</h2>
                            <button onclick="window.print()" class="cbtn"><i class="fa-solid fa-print"></i><span>تصدير PDF</span></button>
                        </div>
                        <div class="cstats">
                            ${card(`نسبة الحضور: ${f.attPct === null ? '—' : `${f.attPct}%`}`, f.attPct, f.marked ? `${f.present} حاضر ▪ ${f.late} متأخر ▪ ${f.absent} غائب` : 'لم يُرصد الحضور بعد')}
                            ${card(`الإنجاز: ${f.recited ? this.studentCountText(f.recited) : '0 طلاب'}`, total ? f.recited / total * 100 : 0, `أتموا التسميع ▪ ${total - f.recited} متبقٍ`)}
                            ${card(`متوسط التقييم: ${f.score === null ? '—' : `<bdi dir="ltr">${f.score} / 5</bdi>`}`, (f.score || 0) * 20, scoreWord, 'gold')}
                        </div>
                        <div class="creps">
                            ${row('<g fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="10" width="34" height="31" rx="5"></rect><path d="M7 19h34M16 6v7M32 6v7M18 30l4.500 4.500 8-9"></path></g>', 'تقرير الحضور والانضباط اليومي', f.marked ? '<em>جاهز</em> تم رصد الحضور' : 'لم يُرصد الحضور بعد', 'attendance', '<span class="cbtn">عرض التقرير</span>')}
                            ${row(icon('recite'), 'تقرير إنجاز التسميع والحفظ', `<bdi dir="ltr">${f.recited}/${total}</bdi> أتموا التسميع`, 'recite')}
                            ${row(icon('behavior'), 'تقرير السلوك والمشاركة', f.behavior.length ? `${f.behavior.length} تقييم في هذا اليوم` : 'لا تقييمات في هذا اليوم', 'behavior')}
                            ${row(icon('grades'), 'تقرير الاختبارات والتقييم الدوري', `متوسط الدرجات ${fmtPct(this.getClassAverageGrade(cls))}`, 'grades')}
                            ${row(icon('seating'), 'تقارير الطلاب الفردية (لأولياء الأمور)', `ملف كل طالب من ${this.studentCountText(total)}`, 'students')}
                        </div>
                        <button class="cbtn cfull" onclick="app.fullReport = !app.fullReport; app.renderClassWorkspace();" aria-expanded="${Boolean(this.fullReport)}">${this.fullReport ? 'إخفاء التقرير الشامل' : 'التقرير الشامل والرسوم وملف Excel'}</button>
                    </div>
                    <div class="csheet full-report ${this.fullReport ? 'open' : ''}"></div>
                    <div class="cfab"><button onclick="app.openSendReport()"><i class="fa-solid fa-check"></i><span>اعتماد وإرسال تقرير الجلسة</span></button></div>
                `;
                const full = container.querySelector('.full-report');
                this.renderReportsTab(cls, full);
                full.firstElementChild?.insertAdjacentHTML('afterbegin', this.reportChartsHtml(cls));
            },

            openSessionReport(kind) {
                const cls = this.getActiveClass();
                const f = this.sessionFigures(cls);
                const day = (cls.attendance || {})[this.attendanceKey()] || {};
                const reports = {
                    attendance: ['تقرير الحضور والانضباط', st => [esc(this.attendanceType(day[st.id])?.label || 'لم يُرصد'), `نسبة حضوره العامة ${fmtPct(this.getStudentAttendanceStats(cls, st.id).rate)}`]],
                    recite: ['تقرير التسميع والحفظ', st => {
                        const logs = f.logs.find(x => x.st === st).logs;
                        return [logs.length ? esc(logs[0].rating) : 'لم يُسمّع', logs.map(l => `${esc(quranTypeLabel(l))}: ${esc(l.surahName)} ${l.fromAyah}-${l.toAyah}`).join('، ')];
                    }],
                    behavior: ['تقرير السلوك والمشاركة', st => {
                        const s = this.getStudentBehaviorStats(cls, st.id);
                        return [`<bdi dir="ltr">${s.net > 0 ? '+' : ''}${s.net}</bdi>`, `${s.positive} إيجابي ▪ ${s.negative} سلبي`];
                    }],
                    grades: ['تقرير الاختبارات', st => {
                        const s = this.getStudentGradeStats(cls, st.id);
                        return [fmtPct(s.pct), esc(s.label)];
                    }],
                    students: ['تقارير الطلاب الفردية', st => ['عرض', esc(st.parentEmail || st.guardianPhone || '')]]
                };
                const [title, line] = reports[kind];
                this.openModal(`${title} • ${fmtDate(this.selectedDate)}`, cls.students.length ? `
                    <div class="rep-list">
                        ${cls.students.map(st => {
                            const [value, note] = line(st);
                            return `<button onclick="app.openStudentSummaryModal('${st.id}')"><span><strong>${esc(st.name)}</strong>${note ? `<small>${note}</small>` : ''}</span><b>${value}</b></button>`;
                        }).join('')}
                    </div>
                ` : '<p class="text-sm text-slate-500 text-center py-6">لا طلاب في الحلقة بعد</p>');
            },

            /** Figures only: a message to every family never names a student. */
            sessionReportText(cls) {
                const f = this.sessionFigures(cls);
                return [
                    `تقرير ${cls.name} - ${fmtDate(this.selectedDate)}`,
                    cls.teacher ? `الشيخ: ${cls.teacher}` : '',
                    f.marked ? `الحضور: ${f.present} حاضر، ${f.late} متأخر، ${f.absent} غائب${f.excused ? `، ${f.excused} مستأذن` : ''} (${f.attPct}%)` : 'الحضور: لم يُرصد',
                    `التسميع: ${f.recited} من ${cls.students.length}`,
                    f.score === null ? '' : `متوسط التقييم: ${f.score} من 5`
                ].filter(Boolean).join('\n');
            },

            openSendReport() {
                const cls = this.getActiveClass();
                this.openModal('إرسال تقرير الجلسة', `
                    <div class="space-y-3">
                        <textarea id="sessionReportText" rows="6" aria-label="نص التقرير" class="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm leading-7">${esc(this.sessionReportText(cls))}</textarea>
                        <p class="text-xs text-slate-500">راجع النص وعدّله، ثم اختر طريقة الإرسال. التقرير أرقام فقط دون أسماء الطلاب.</p>
                        <button onclick="app.shareSessionReport()" class="w-full p-3 rounded-xl bg-indigo-600 text-white text-sm font-bold">مشاركة (واتساب وغيره)</button>
                        <button onclick="app.emailSessionReport()" class="w-full p-3 rounded-xl bg-white border border-indigo-300 text-indigo-700 text-sm font-bold">بريد أولياء الأمور (${cls.students.filter(s => s.parentEmail).length})</button>
                    </div>
                `);
            },

            async shareSessionReport() {
                const text = document.getElementById('sessionReportText').value;
                try {
                    if (navigator.share) await navigator.share({ text });
                    else {
                        await navigator.clipboard.writeText(text);
                        this.showToast('نُسخ التقرير، ألصقه حيث تريد');
                    }
                    this.closeModal();
                } catch (e) {
                    if (e.name !== 'AbortError') this.showToast('تعذرت المشاركة. انسخ النص من المربع', 'error');
                }
            },

            emailSessionReport() {
                const cls = this.getActiveClass();
                const emails = cls.students.map(s => s.parentEmail).filter(e => /^[^\s@]+@[^\s@]+$/.test(e || ''));
                if (!emails.length) {
                    this.showToast('لا توجد عناوين بريد لأولياء الأمور', 'error');
                    return;
                }
                const text = document.getElementById('sessionReportText').value;
                this.closeModal();
                window.location.href = `mailto:?bcc=${encodeURIComponent(emails.join(','))}&subject=${encodeURIComponent(`تقرير ${cls.name}`)}&body=${encodeURIComponent(text)}`;
            },

            setCircleView(mode) {
                this.circleView = mode;
                this.rearrangeMode = false;
                this.animateNext = true;
                this.renderClassWorkspace();
            },

            /* ==========================================
               STUDENT FILE
               ========================================== */
            openStudentFile(studentId) {
                this.activeTab = 'quran';
                this.activeQuranStudentId = studentId;
                this.animateNext = true;
                this.renderClassWorkspace();
                window.scrollTo({ top: 0 });
            },

            closeStudentFile() {
                this.activeQuranStudentId = null;
                this.activeTab = 'seating';
                this.animateNext = true;
                this.renderClassWorkspace();
            },

            studentFileCardHtml(cls, st) {
                const att = this.getStudentAttendanceStats(cls, st.id);
                const beh = this.getStudentBehaviorStats(cls, st.id);
                const grd = this.getStudentGradeStats(cls, st.id);
                const qur = this.getStudentQuranStats(cls, st.id);
                const logs = [...beh.logs].reverse().slice(0, 6);
                const tile = (label, value, sub = '') => `<div class="file-tile"><div class="v">${value}</div><div class="l">${label}</div>${sub ? `<div class="s">${sub}</div>` : ''}</div>`;
                return `
                    <div class="student-file no-print">
                        <div class="flex flex-wrap items-center gap-3">
                            <div class="file-photo">${this.photoHtml(st)}</div>
                            <div class="flex-1 min-w-0">
                                <h2 class="text-xl font-extrabold text-slate-900 truncate">${esc(st.name)}</h2>
                                <p class="text-xs text-slate-500">${esc(cls.name)}${st.studentNumber ? ` • رقم ${esc(st.studentNumber)}` : ''}</p>
                            </div>
                            <div class="flex flex-wrap gap-2">
                                <button onclick="app.startRecite('${st.id}')" class="tool-btn active recite-start"><i class="fa-solid fa-book-open"></i><span>بدء جلسة التسميع</span></button>
                                <button onclick="app.openStudentModal('${st.id}')" class="tool-btn"><i class="fa-solid fa-pen"></i><span>تعديل البيانات والصورة</span></button>
                                <button onclick="app.openTransferModal('${st.id}')" class="tool-btn"><i class="fa-solid fa-right-left"></i><span>نقل إلى حلقة أخرى</span></button>
                                <button onclick="app.confirmDeleteStudent('${st.id}')" class="tool-btn danger"><i class="fa-solid fa-trash"></i><span>حذف أو أرشفة</span></button>
                            </div>
                        </div>
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
                            ${tile('القرآن المحفوظ', `${qur.quranPct}%`, `${qur.totalCompleted} سورة • ${qur.memorizedAyahs} آية`)}
                            ${tile('الحضور', fmtPct(att.rate), `حضر ${att.present} • غاب ${att.absent}`)}
                            ${tile('السلوك', beh.net > 0 ? `+${beh.net}` : beh.net, `${beh.positive} إيجابي • ${beh.negative} سلبي`)}
                            ${tile('الاختبارات', fmtPct(grd.pct), esc(grd.label))}
                        </div>
                        <div class="mt-3">${this.studentDetailsHtml(st) || '<p class="text-xs text-slate-500">لا توجد بيانات إضافية. اضغط «تعديل البيانات» لإضافتها.</p>'}</div>
                        ${logs.length ? `
                            <div class="mt-1 text-xs">
                                <b class="text-slate-700">آخر السلوك:</b>
                                ${logs.map(l => `<span class="${l.points > 0 ? 'text-emerald-700' : 'text-rose-600'} font-bold">${esc(l.label)}</span> <span class="text-slate-500">(${fmtDate(l.date)})</span>`).join('، ')}
                            </div>
                        ` : ''}
                    </div>
                `;
            },

            openTransferModal(studentId) {
                const cls = this.getActiveClass();
                const st = cls.students.find(s => s.id === studentId);
                const targets = this.activeClasses().filter(c => c.id !== cls.id);
                if (!targets.length) {
                    this.showToast('لا توجد حلقة أخرى للنقل إليها', 'error');
                    return;
                }
                this.openModal('نقل طالب إلى حلقة أخرى', `
                    <form onsubmit="event.preventDefault(); app.transferStudent('${studentId}');" class="space-y-3">
                        <p class="text-sm text-slate-600">سيُنقل <b>${esc(st.name)}</b> مع سجل حفظه ومراجعته وحضوره وسلوكه. تبقى نسخة من ملفه في أرشيف هذه الحلقة.</p>
                        <select id="transferTarget" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold">
                            ${targets.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
                        </select>
                        <div class="flex justify-end gap-2">
                            <button type="button" onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button type="submit" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">نقل الطالب</button>
                        </div>
                    </form>
                `);
            },

            /** Moves the student and the history that belongs to them, and leaves an archived copy here. */
            transferStudent(studentId) {
                const source = this.getActiveClass();
                const target = this.data.classes.find(c => c.id === document.getElementById('transferTarget').value);
                const st = source.students.find(s => s.id === studentId);
                if (!target || !st) return;

                const moved = JSON.parse(JSON.stringify(st));
                moved.seatIndex = this.nextFreeSeat(target);
                target.students.push(moved);
                if (source.quranRecords?.[studentId]) {
                    target.quranRecords = target.quranRecords || {};
                    target.quranRecords[studentId] = JSON.parse(JSON.stringify(source.quranRecords[studentId]));
                }
                target.attendance = target.attendance || {};
                Object.entries(source.attendance || {}).forEach(([key, day]) => {
                    if (!day?.[studentId]) return;
                    target.attendance[key] = { ...(target.attendance[key] || {}), [studentId]: day[studentId] };
                });
                target.behaviorLogs = [...(target.behaviorLogs || []), ...(source.behaviorLogs || []).filter(l => l.studentId === studentId).map(l => ({ ...l }))];

                source.students = source.students.filter(s => s.id !== studentId);
                source.archivedStudents = [...(source.archivedStudents || []), { ...st, notes: `${st.notes ? `${st.notes} • ` : ''}نُقل إلى ${target.name}` }];

                this.saveData();
                this.closeModal();
                this.closeStudentFile();
                this.showToast(`نُقل الطالب إلى ${target.name} مع سجله`);
            },

            /* ==========================================
               TRASH FOR CIRCLES
               ========================================== */
            confirmTrashClass(classId) {
                const cls = this.data.classes.find(c => c.id === classId);
                if (!cls) return;
                this.openModal('نقل الحلقة إلى سلة المهملات', `
                    <div class="space-y-4">
                        <p class="text-sm text-slate-600">ستُنقل <b>${esc(cls.name)}</b> إلى سلة المهملات مع طلابها وكل سجلاتها، ويمكنك استعادتها في أي وقت من «سلة المهملات».</p>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button onclick="app.trashClass('${classId}')" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">نعم، انقلها إلى السلة</button>
                        </div>
                    </div>
                `);
            },

            trashClass(classId) {
                const cls = this.data.classes.find(c => c.id === classId);
                if (!cls) return;
                cls.deletedAt = new Date().toISOString();
                this.saveData();
                this.closeModal();
                this.showDashboard();
                this.showToast('نُقلت الحلقة إلى سلة المهملات');
            },

            restoreFromTrash(classId) {
                const cls = this.data.classes.find(c => c.id === classId);
                if (!cls) return;
                cls.deletedAt = '';
                this.saveData();
                this.openTrashModal();
                this.renderDashboard();
                this.showToast('استُعيدت الحلقة');
            },

            openTrashModal() {
                const trashed = this.data.classes.filter(c => c.deletedAt);
                const present = this.data.classes.length - trashed.length;
                this.openModal('الحذف وسلة المهملات', `${trashed.length ? `
                    <div class="space-y-2">
                        ${trashed.map(c => `
                            <div class="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                                <div class="min-w-0">
                                    <div class="text-sm font-bold text-slate-800 truncate">${esc(c.name)}</div>
                                    <div class="text-[11px] text-slate-500">${c.students.length} طالب • حُذفت ${fmtDate(c.deletedAt.slice(0, 10))}</div>
                                </div>
                                <div class="flex gap-2 shrink-0">
                                    <button onclick="app.restoreFromTrash('${c.id}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">استعادة</button>
                                    <button onclick="app.confirmDeleteClass('${c.id}')" class="px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-700 text-xs font-bold">حذف نهائي</button>
                                </div>
                            </div>
                        `).join('')}
                        ${trashed.length > 1 ? '<button onclick="app.restoreAllFromTrash()" class="w-full p-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold">استعادة الكل</button>' : ''}
                    </div>
                ` : '<p class="text-sm text-slate-500">سلة المهملات فارغة.</p>'}
                ${present ? `
                    <div class="mt-5 pt-4 border-t border-slate-200 space-y-2">
                        <button onclick="app.confirmTrashCenter()" class="w-full flex items-center gap-3 text-right p-3 rounded-xl bg-rose-50 border border-rose-200">
                            <span class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0"><i class="fa-solid fa-trash"></i></span>
                            <span><strong class="block text-sm text-rose-700">حذف المركز كاملًا</strong><span class="text-xs text-slate-500">كل الحلقات مع طلابها وسجلاتها</span></span>
                        </button>
                        <p class="text-xs text-slate-500">لحذف حلقة واحدة أو أرشفتها أو إرسالها: اضغط «تعديل» ثم الحلقة.</p>
                    </div>
                ` : ''}`);
            },

            confirmTrashCenter() {
                const present = this.data.classes.filter(c => !c.deletedAt);
                const students = present.reduce((sum, c) => sum + c.students.length, 0);
                this.openModal('حذف المركز كاملًا', `
                    <div class="space-y-4">
                        <p class="text-sm text-slate-600">ستُنقل كل الحلقات (${present.length}، ومنها المؤرشفة) وفيها ${students} طالبًا إلى سلة المهملات. لن يُمحى شيء نهائيًا، ويمكنك استعادتها من السلة.</p>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button onclick="app.trashCenter()" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">نعم، احذف المركز</button>
                        </div>
                    </div>
                `);
            },

            trashCenter() {
                const now = new Date().toISOString();
                this.data.classes.filter(c => !c.deletedAt).forEach(c => { c.deletedAt = now; });
                this.editBuilding = false;
                this.saveData();
                this.closeModal();
                this.showDashboard();
                this.showToast('نُقلت كل الحلقات إلى سلة المهملات');
            },

            restoreAllFromTrash() {
                this.data.classes.forEach(c => { c.deletedAt = ''; });
                this.saveData();
                this.closeModal();
                this.renderDashboard();
                this.showToast('استُعيدت كل الحلقات');
            },

            /* ==========================================
               IMPORT STUDENTS FROM EXCEL (XLSX) OR CSV WITH PREVIEW
               ========================================== */
            openImportModal() {
                this.openModal('استيراد الطلاب من Excel', `
                    <div class="space-y-3 text-sm text-slate-700">
                        <p>اختر ملف Excel بصيغة <b dir="ltr">.xlsx</b> أو ملف <b dir="ltr">.csv</b>. ستظهر معاينة للأسماء قبل الإضافة، ويمكنك اختيار العمود المناسب لكل حقل.</p>
                        <label class="block p-6 rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50 text-center cursor-pointer">
                            <i class="fa-solid fa-file-excel text-3xl text-emerald-600"></i>
                            <div class="font-bold mt-2">اضغط لاختيار الملف</div>
                            <input type="file" accept=".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onchange="app.onImportFile(event)" class="hidden">
                        </label>
                        <p class="text-xs text-slate-500">يُقرأ الملف داخل جهازك فقط، ولا يُرسل إلى أي مكان.</p>
                    </div>
                `);
            },

            async onImportFile(event) {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (!file) return;
                try {
                    const rows = /\.xlsx$/i.test(file.name) ? await readXlsxRows(await file.arrayBuffer()) : this.parseCsv((await file.text()).replace(/^﻿/, ''));
                    if (!rows.length) {
                        this.showToast('الملف فارغ', 'error');
                        return;
                    }
                    const width = Math.max(...rows.map(r => r.length));
                    this.importState = { rows: rows.map(r => Array.from({ length: width }, (_, i) => String(r[i] ?? '').trim())), header: true, skipDuplicates: true, map: {} };
                    this.autoMapImport();
                    this.renderImportPreview();
                } catch (e) {
                    console.error(e);
                    this.showToast(e.message === 'no-decompress' ? 'المتصفح لا يقرأ ملفات xlsx؛ احفظ الملف من Excel بصيغة CSV وأعد المحاولة' : 'تعذر قراءة الملف؛ تأكد أنه ملف Excel سليم', 'error');
                }
            },

            autoMapImport() {
                const s = this.importState;
                const head = s.rows[0].map(h => h.toLowerCase());
                const find = words => head.findIndex(h => h && words.some(w => h.includes(w)));
                s.map = {};
                IMPORT_FIELDS.forEach(f => {
                    const i = find(f.words);
                    if (i !== -1 && !Object.values(s.map).includes(i)) s.map[f.key] = i;
                });
                if (s.map.name === undefined) {
                    s.header = false;
                    s.map.name = 0;
                }
            },

            /** Rows ready to add, each with its problems listed. */
            importCandidates() {
                const s = this.importState;
                const cls = this.getActiveClass();
                const existing = new Set(cls.students.map(st => normalizeName(st.name)));
                const seen = new Set();
                return s.rows.slice(s.header ? 1 : 0).map((r, i) => {
                    const get = key => (s.map[key] !== undefined && s.map[key] !== '' ? r[s.map[key]] || '' : '');
                    const record = { name: get('name').slice(0, 200) };
                    const issues = [];
                    IMPORT_FIELDS.filter(f => f.key !== 'name').forEach(f => { record[f.key] = get(f.key); });
                    if (!record.name) issues.push('اسم فارغ');
                    const norm = normalizeName(record.name);
                    let duplicate = false;
                    if (record.name && (existing.has(norm) || seen.has(norm))) {
                        duplicate = true;
                        issues.push(existing.has(norm) ? 'موجود في الحلقة' : 'مكرر في الملف');
                    }
                    seen.add(norm);
                    ['email', 'parentEmail'].forEach(k => {
                        if (record[k] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record[k])) {
                            issues.push('بريد غير صحيح');
                            record[k] = '';
                        }
                    });
                    if (record.birthDate) {
                        const iso = /^\d+(\.\d+)?$/.test(record.birthDate) ? excelSerialToIso(Number(record.birthDate)) : parseDMY(record.birthDate);
                        if (!iso) issues.push('تاريخ غير صحيح');
                        record.birthDate = iso || '';
                    }
                    if (record.gender) record.gender = /^(ذ|m|ولد)/i.test(record.gender) ? 'ذكر' : (/^(أ|ا|f|بنت)/i.test(record.gender) ? 'أنثى' : '');
                    return { line: i + 1 + (s.header ? 1 : 0), record, issues, duplicate, invalid: !record.name };
                });
            },

            renderImportPreview() {
                const s = this.importState;
                const width = s.rows[0].length;
                const columnLabel = i => (s.header ? s.rows[0][i] || `العمود ${i + 1}` : `العمود ${i + 1}`);
                const list = this.importCandidates();
                const ready = list.filter(c => !c.invalid && !(c.duplicate && s.skipDuplicates));
                const shown = IMPORT_FIELDS.filter(f => f.key === 'name' || (s.map[f.key] !== undefined && s.map[f.key] !== ''));
                this.openModal('معاينة الاستيراد', `
                    <div class="space-y-3 text-sm">
                        <label class="flex items-center gap-2 font-bold text-slate-700"><input type="checkbox" ${s.header ? 'checked' : ''} onchange="app.importState.header = this.checked; app.renderImportPreview();"> الصف الأول عناوين أعمدة</label>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            ${IMPORT_FIELDS.map(f => `
                                <label class="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2">
                                    <span class="text-xs font-bold text-slate-700 w-28 shrink-0">${f.label}${f.key === 'name' ? ' *' : ''}</span>
                                    <select onchange="app.importState.map['${f.key}'] = this.value === '' ? '' : Number(this.value); app.renderImportPreview();" class="flex-1 min-w-0 px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs">
                                        <option value="">— لا شيء —</option>
                                        ${Array.from({ length: width }, (_, i) => `<option value="${i}" ${s.map[f.key] === i ? 'selected' : ''}>${esc(columnLabel(i))}</option>`).join('')}
                                    </select>
                                </label>
                            `).join('')}
                        </div>
                        <label class="flex items-center gap-2 font-bold text-slate-700"><input type="checkbox" ${s.skipDuplicates ? 'checked' : ''} onchange="app.importState.skipDuplicates = this.checked; app.renderImportPreview();"> تخطي الأسماء المكررة</label>
                        <div class="overflow-x-auto max-h-72 border border-slate-200 rounded-xl">
                            <table class="w-full text-xs text-right import-table">
                                <thead><tr><th>#</th>${shown.map(f => `<th>${f.label}</th>`).join('')}<th>الحالة</th></tr></thead>
                                <tbody>
                                    ${list.slice(0, 200).map(c => `
                                        <tr class="${c.invalid ? 'bad' : (c.duplicate ? 'dup' : (c.issues.length ? 'warn' : ''))}">
                                            <td>${c.line}</td>
                                            ${shown.map(f => `<td>${esc(f.key === 'birthDate' ? fmtDate(c.record[f.key]) : c.record[f.key])}</td>`).join('')}
                                            <td>${c.issues.length ? esc(c.issues.join('، ')) : 'سليم'}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-xs font-bold text-slate-600">سيُضاف ${ready.length} من ${list.length} • مكرر ${list.filter(c => c.duplicate).length} • غير صالح ${list.filter(c => c.invalid).length}</span>
                            <button onclick="app.confirmImport()" ${ready.length ? '' : 'disabled'} class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-50">إضافة ${ready.length} طالب</button>
                        </div>
                    </div>
                `);
            },

            confirmImport() {
                const cls = this.getActiveClass();
                const ready = this.importCandidates().filter(c => !c.invalid && !(c.duplicate && this.importState.skipDuplicates));
                const stamp = Date.now();
                ready.forEach((c, i) => {
                    cls.students.push({
                        ...c.record,
                        id: `stu_${stamp}_${i}`,
                        notes: c.record.notes || '',
                        custom: {},
                        avatarColor: AVATAR_COLORS[cls.students.length % AVATAR_COLORS.length],
                        seatIndex: this.nextFreeSeat(cls)
                    });
                });
                this.data = sanitizeData(this.data);
                this.saveData();
                this.importState = null;
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast(`تمت إضافة ${ready.length} طالب`);
            },

            /* ==========================================
               CIRCLE SETTINGS: SCHEDULE TYPE
               ========================================== */
            scheduleEditorHtml(cls) {
                const plan = this.planDraft;
                const m = plan.monthly;
                const weeks = [[1, 'الأول'], [2, 'الثاني'], [3, 'الثالث'], [4, 'الرابع'], [-1, 'الأخير']];
                return `
                    <div id="scheduleEditor" class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-sm font-extrabold text-slate-800">الجدول</span>
                            <div class="view-switch" role="group" aria-label="نوع الجدول">
                                <button type="button" onclick="app.setPlanType('weekly')" aria-pressed="${plan.type === 'weekly'}" class="${plan.type === 'weekly' ? 'active' : ''}">أسبوعي</button>
                                <button type="button" onclick="app.setPlanType('monthly')" aria-pressed="${plan.type === 'monthly'}" class="${plan.type === 'monthly' ? 'active' : ''}">شهري</button>
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">تاريخ بداية الجدول</label>
                            ${this.dateInputHtml('planStartInput', plan.startDate)}
                        </div>
                        ${plan.type === 'weekly' ? `
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-bold text-slate-700">الأيام والمواعيد (يوم واحد أو أكثر)</span>
                                <button type="button" onclick="app.addSessionDraft()" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">+ إضافة يوم</button>
                            </div>
                            <div id="sessionRows" class="space-y-2">${this.sessionRowsHtml()}</div>
                        ` : `
                            <div class="view-switch" role="group" aria-label="نمط الجدول الشهري">
                                <button type="button" onclick="app.setMonthlyMode('dates')" class="${m.mode === 'dates' ? 'active' : ''}">أيام محددة من الشهر</button>
                                <button type="button" onclick="app.setMonthlyMode('weekday')" class="${m.mode === 'weekday' ? 'active' : ''}">يوم من الأسبوع يتكرر</button>
                            </div>
                            ${m.mode === 'dates' ? `
                                <div>
                                    <label for="monthDaysInput" class="block text-xs font-bold text-slate-700 mb-1">أيام الشهر (افصل بينها بفاصلة)</label>
                                    <input type="text" id="monthDaysInput" dir="ltr" onchange="app.capturePlanDraft(); app.refreshScheduleEditor();" value="${m.days.join(', ')}" placeholder="1, 15" class="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm">
                                </div>
                            ` : `
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <select id="monthWeekdayInput" aria-label="اليوم" class="px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold">
                                        ${WEEK_DAYS.map((d, i) => `<option value="${i}" ${m.weekday === i ? 'selected' : ''}>${d}</option>`).join('')}
                                    </select>
                                    <div class="flex flex-wrap gap-2 items-center">
                                        ${weeks.map(([w, l]) => `<label class="flex items-center gap-1 text-xs font-bold"><input type="checkbox" name="monthWeeks" value="${w}" ${m.weeks.includes(w) ? 'checked' : ''} onchange="app.capturePlanDraft(); app.refreshScheduleEditor();"> ${l}</label>`).join('')}
                                    </div>
                                </div>
                            `}
                            <div class="grid grid-cols-2 gap-2">
                                <div><label for="monthStart" class="block text-xs font-bold text-slate-700 mb-1">البداية</label><input type="time" id="monthStart" dir="ltr" value="${esc(m.start)}" class="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"></div>
                                <div><label for="monthEnd" class="block text-xs font-bold text-slate-700 mb-1">النهاية</label><input type="time" id="monthEnd" dir="ltr" value="${esc(m.end)}" class="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"></div>
                            </div>
                            <p class="text-xs font-bold text-indigo-700">عدد الحصص في الشهر: ${m.mode === 'dates' ? m.days.length : m.weeks.length}</p>
                        `}
                        <p class="text-[11px] text-slate-500">تعديل الجدول يغيّر الحصص القادمة فقط، ولا يمس سجلات الحصص السابقة.</p>
                    </div>
                `;
            },

            /** Reads the schedule part of the circle form into the draft. */
            capturePlanDraft() {
                const plan = this.planDraft;
                const start = document.getElementById('planStartInput');
                if (start) plan.startDate = parseDMY(start.value) || (start.value.trim() ? plan.startDate : '');
                if (plan.type === 'monthly') {
                    const m = plan.monthly;
                    const daysInput = document.getElementById('monthDaysInput');
                    if (daysInput) m.days = [...new Set(daysInput.value.split(/[,،\s]+/).map(Number).filter(d => d >= 1 && d <= 31))].sort((a, b) => a - b);
                    const weekday = document.getElementById('monthWeekdayInput');
                    if (weekday) m.weekday = Number(weekday.value);
                    const weeks = [...document.querySelectorAll('input[name="monthWeeks"]')];
                    if (weeks.length) m.weeks = weeks.filter(w => w.checked).map(w => Number(w.value));
                    m.start = document.getElementById('monthStart')?.value || m.start;
                    m.end = document.getElementById('monthEnd')?.value || m.end;
                }
            },

            refreshScheduleEditor() {
                const box = document.getElementById('scheduleEditor');
                if (box) box.outerHTML = this.scheduleEditorHtml();
            },

            setPlanType(type) {
                this.capturePlanDraft();
                this.planDraft.type = type;
                this.refreshScheduleEditor();
            },

            setMonthlyMode(mode) {
                this.capturePlanDraft();
                this.planDraft.monthly.mode = mode;
                this.refreshScheduleEditor();
            },

            /* ==========================================
               TEACHER ACCOUNT (OPTIONAL): GOOGLE SIGN-IN AND PRIVATE CLOUD COPY
               ========================================== */
            accountReady() {
                return Boolean(window.MoallemAccount);
            },

            initAccount() {
                const stored = localStorage.getItem(this.ACCOUNT_REV_KEY);
                this.accountRevision = stored === null ? null : Number(stored);
                if (!this.accountReady()) return;
                window.MoallemAccount.onChange(user => this.onAccountChange(user));
                document.addEventListener('visibilitychange', () => {
                    if (document.visibilityState === 'visible' && this.account) this.accountPull();
                });
            },

            async onAccountChange(user) {
                const previous = this.account;
                this.account = user;
                this.updateAccountButton();
                if (!user) {
                    if (previous) this.showToast('تم تسجيل الخروج، وبياناتك على هذا الجهاز كما هي', 'info');
                    return;
                }
                const lastUid = localStorage.getItem(this.ACCOUNT_UID_KEY);
                if (lastUid !== user.uid) {
                    // Another teacher on this device: keep a copy of what was here and start fresh for this account.
                    if (lastUid) {
                        // The data here belongs to the previous teacher: keep a copy and start this teacher from their own file.
                        this.saveSnapshot('قبل التبديل إلى حساب آخر');
                        this.data = sanitizeData({ classes: [], settings: this.data.settings });
                        this.saveData(true);
                        localStorage.removeItem(this.ACCOUNT_DIRTY_KEY);
                        this.refreshCurrentView();
                    }
                    this.accountRevision = null;
                    localStorage.removeItem(this.ACCOUNT_REV_KEY);
                    localStorage.setItem(this.ACCOUNT_UID_KEY, user.uid);
                }
                await this.accountPull(true);
            },

            setAccountStatus(status, error = '') {
                this.accountStatus = status;
                this.accountError = error;
                this.updateAccountButton();
                const line = document.getElementById('accountStatusLine');
                if (line) line.textContent = this.accountStatusText();
            },

            accountStatusText() {
                if (!this.account) return 'غير مسجّل: بياناتك محفوظة في هذا الجهاز فقط';
                const last = localStorage.getItem(this.ACCOUNT_LAST_KEY);
                switch (this.accountStatus) {
                    case 'syncing': return 'جاري المزامنة مع حسابك...';
                    case 'conflict': return 'المزامنة متوقفة: حسابك فيه تعديلات من جهاز آخر';
                    case 'error': return `تعذرت المزامنة (${this.accountErrorText(this.accountError)})`;
                    default: return localStorage.getItem(this.ACCOUNT_DIRTY_KEY) === 'true'
                        ? 'توجد تعديلات لم تُرفع بعد'
                        : `محفوظ في حسابك${last ? ` • ${this.formatDateTime(last)}` : ''}`;
                }
            },

            accountErrorText(code) {
                return {
                    'auth/popup-blocked': 'المتصفح منع نافذة تسجيل الدخول؛ اسمح بالنوافذ المنبثقة',
                    'auth/popup-closed-by-user': 'أُغلقت نافذة تسجيل الدخول',
                    'auth/cancelled-popup-request': 'أُلغي تسجيل الدخول',
                    'auth/unauthorized-domain': 'هذا العنوان غير مسموح لتسجيل الدخول؛ افتح التطبيق من رابطه على الإنترنت',
                    'auth/operation-not-supported-in-this-environment': 'افتح التطبيق من رابطه على الإنترنت لتسجيل الدخول',
                    'auth/operation-not-allowed': 'تسجيل الدخول بهذه الطريقة غير مفعّل بعد في إعدادات المشروع',
                    'auth/configuration-not-found': 'تسجيل الدخول بهذه الطريقة غير مفعّل بعد في إعدادات المشروع',
                    'auth/network-request-failed': 'لا يوجد اتصال بالإنترنت',
                    unavailable: 'لا يوجد اتصال بالإنترنت',
                    'permission-denied': 'لا صلاحية للوصول إلى هذه البيانات',
                    incomplete: 'النسخة السحابية غير مكتملة، أعد المحاولة'
                }[code] || 'خطأ غير متوقع';
            },

            updateAccountButton() {
                const btn = document.getElementById('accountBtn');
                if (!btn) return;
                const failing = ['error', 'conflict'].includes(this.accountStatus);
                btn.classList.toggle('signed-in', Boolean(this.account));
                btn.classList.toggle('failing', Boolean(this.account) && failing);
                btn.title = this.account ? `${this.account.name || this.account.email} • ${this.accountStatusText()}` : 'تسجيل الدخول (اختياري)';
                btn.setAttribute('aria-label', btn.title);
                btn.innerHTML = this.account?.photo
                    ? `<img src="${esc(this.account.photo)}" alt="" referrerpolicy="no-referrer">`
                    : `<i class="fa-solid ${this.account ? 'fa-user-check' : 'fa-user'}"></i>`;
            },

            accountSectionHtml() {
                if (!this.accountReady()) {
                    return '<p class="text-xs text-slate-500">تسجيل الدخول غير متاح في هذه النسخة.</p>';
                }
                if (!this.account) {
                    return `
                        <p class="text-xs text-slate-600 leading-relaxed">تسجيل الدخول اختياري. إن سجّلت دخولك صار لك ملف خاص في السحابة تُحفظ فيه حلقاتك وطلابك، فتجدها على هاتفك والآيباد والحاسوب. وإن لم تسجّل تبقى بياناتك في هذا الجهاز وحده.</p>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <button onclick="app.accountSignIn('google')" class="signin-btn google"><span class="g-mark" aria-hidden="true">G</span><span>الدخول بحساب Google</span></button>
                            <button disabled class="signin-btn apple" title="سيُفعَّل قريبًا"><i class="fa-brands fa-apple"></i><span>الدخول بحساب Apple (قريبًا)</span></button>
                        </div>
                    `;
                }
                return `
                    <div class="flex items-center gap-3">
                        <div class="account-photo">${this.account.photo ? `<img src="${esc(this.account.photo)}" alt="" referrerpolicy="no-referrer">` : '<i class="fa-solid fa-user"></i>'}</div>
                        <div class="min-w-0 flex-1">
                            <div class="text-sm font-extrabold text-slate-900 truncate">${esc(this.account.name || 'محفّظ')}</div>
                            <div class="text-xs text-slate-500 truncate" dir="ltr">${esc(this.account.email)}</div>
                        </div>
                    </div>
                    <p id="accountStatusLine" class="text-xs font-bold text-slate-700">${esc(this.accountStatusText())}</p>
                    <div class="grid grid-cols-2 gap-2">
                        <button onclick="app.accountSyncNow()" class="p-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold"><i class="fa-solid fa-rotate ml-1"></i>مزامنة الآن</button>
                        <button onclick="app.openSignOutModal()" class="p-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold"><i class="fa-solid fa-right-from-bracket ml-1"></i>تسجيل الخروج</button>
                    </div>
                `;
            },

            openAccountModal() {
                this.openModal(this.account ? 'حسابي' : 'تسجيل الدخول', `<div class="space-y-3">${this.accountSectionHtml()}</div>`);
            },

            async accountSignIn(kind) {
                try {
                    this.setAccountStatus('syncing');
                    await window.MoallemAccount.signIn(kind);
                    this.closeModal();
                } catch (e) {
                    this.setAccountStatus('idle');
                    this.showToast(`لم يتم تسجيل الدخول: ${this.accountErrorText(e.code)}`, 'error');
                }
            },

            /** Brings the account copy here, or sends this device's copy up, depending on which changed. */
            async accountPull(firstTime = false) {
                if (!this.account || this.accountBusy) return;
                this.accountBusy = true;
                this.setAccountStatus('syncing');
                try {
                    const cloud = await window.MoallemAccount.read();
                    const localDirty = localStorage.getItem(this.ACCOUNT_DIRTY_KEY) === 'true';
                    if (!cloud.payload) {
                        this.accountBusy = false;
                        await this.accountPush(false, firstTime ? 'تم إنشاء ملفك السحابي ورفع بياناتك إليه' : '');
                        return;
                    }
                    if (cloud.revision === this.accountRevision) {
                        this.accountBusy = false;
                        if (localDirty) await this.accountPush();
                        else this.setAccountStatus('idle');
                        return;
                    }
                    if (localDirty && this.accountRevision !== null) {
                        this.setAccountStatus('conflict');
                        this.openAccountConflictModal(cloud);
                        return;
                    }
                    if (firstTime && this.accountRevision === null && localDirty) {
                        // First sign-in on a device that already has the teacher's own work.
                        this.setAccountStatus('conflict');
                        this.openAccountConflictModal(cloud, true);
                        return;
                    }
                    this.applyAccountCopy(cloud, firstTime);
                } catch (e) {
                    this.setAccountStatus('error', e.code || '');
                } finally {
                    this.accountBusy = false;
                }
            },

            applyAccountCopy(cloud, announce = true) {
                const incoming = sanitizeData(JSON.parse(cloud.payload));
                this.saveSnapshot('قبل تحميل بيانات الحساب');
                this.data = incoming;
                this.saveData(true);
                this.markAccountSynced(cloud.revision, cloud.updatedAt);
                this.refreshCurrentView();
                if (announce) this.showToast('تم تحميل بياناتك من حسابك');
            },

            refreshCurrentView() {
                if (this.activeClassId && this.getActiveClass()) this.renderClassWorkspace();
                else this.showDashboard();
            },

            markAccountSynced(revision, updatedAt) {
                this.accountRevision = revision;
                localStorage.setItem(this.ACCOUNT_REV_KEY, String(revision));
                localStorage.setItem(this.ACCOUNT_LAST_KEY, updatedAt || new Date().toISOString());
                localStorage.removeItem(this.ACCOUNT_DIRTY_KEY);
                this.setAccountStatus('idle');
            },

            scheduleAccountSync() {
                if (!this.account || this.accountStatus === 'conflict') return;
                clearTimeout(this.accountTimer);
                this.accountTimer = setTimeout(() => this.accountPush(), 3000);
            },

            async accountPush(force = false, message = '') {
                if (!this.account) return false;
                if (this.accountBusy) {
                    this.scheduleAccountSync();
                    return false;
                }
                this.accountBusy = true;
                this.setAccountStatus('syncing');
                const sentVersion = this.data.lastUpdated;
                try {
                    const result = await window.MoallemAccount.write(JSON.stringify(this.data), this.accountRevision ?? 0, force, navigator.platform || '');
                    this.markAccountSynced(result.revision, result.updatedAt);
                    if (this.data.lastUpdated !== sentVersion) localStorage.setItem(this.ACCOUNT_DIRTY_KEY, 'true');
                    if (message) this.showToast(message);
                    return true;
                } catch (e) {
                    if (e.code === 'conflict') {
                        this.setAccountStatus('conflict');
                        this.openAccountConflictModal({ revision: e.revision, updatedAt: e.updatedAt });
                    } else {
                        const repeated = this.accountStatus === 'error' && this.accountError === (e.code || '');
                        this.setAccountStatus('error', e.code || '');
                        if (!repeated) this.showToast(`لم تكتمل مزامنة الحساب: ${this.accountErrorText(e.code)}`, 'error');
                    }
                    return false;
                } finally {
                    this.accountBusy = false;
                }
            },

            async accountSyncNow() {
                if (localStorage.getItem(this.ACCOUNT_DIRTY_KEY) === 'true') await this.accountPush(false, 'تم رفع بياناتك إلى حسابك');
                else await this.accountPull();
                const line = document.getElementById('accountStatusLine');
                if (line) line.textContent = this.accountStatusText();
            },

            openAccountConflictModal(cloud, firstTime = false) {
                const when = cloud.updatedAt ? this.formatDateTime(cloud.updatedAt) : 'غير معروف';
                this.pendingAccountCloud = cloud.payload ? cloud : null;
                this.openModal(firstTime ? 'لديك بيانات هنا وفي حسابك' : 'حسابك فيه تعديلات من جهاز آخر', `
                    <div class="space-y-4 text-sm text-slate-700">
                        <p>${firstTime ? 'في هذا الجهاز بيانات، وفي حسابك بيانات أخرى' : 'تغيّرت بيانات حسابك من جهاز آخر'} (آخر تحديث للحساب: ${esc(when)}). اختر أيهما تعتمد؛ ستُحفظ نسخة من الأخرى في «النسخ التلقائية».</p>
                        <div class="grid grid-cols-1 gap-2">
                            <button onclick="app.resolveAccountConflict('cloud')" class="p-3 rounded-xl bg-indigo-600 text-white text-xs font-bold">استخدام بيانات حسابي</button>
                            <button onclick="app.resolveAccountConflict('device')" class="p-3 rounded-xl bg-white border border-rose-300 text-rose-700 text-xs font-bold">اعتماد بيانات هذا الجهاز ورفعها إلى حسابي</button>
                            <button onclick="app.closeModal()" class="p-3 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">لاحقًا</button>
                        </div>
                    </div>
                `);
            },

            async resolveAccountConflict(choice) {
                this.closeModal();
                if (choice === 'device') {
                    this.accountStatus = 'idle';
                    await this.accountPush(true, 'اعتُمدت بيانات هذا الجهاز ورُفعت إلى حسابك');
                    return;
                }
                try {
                    const cloud = this.pendingAccountCloud || await window.MoallemAccount.read();
                    this.applyAccountCopy(cloud);
                } catch (e) {
                    this.setAccountStatus('error', e.code || '');
                    this.showToast(`تعذر التحميل: ${this.accountErrorText(e.code)}`, 'error');
                }
            },

            openSignOutModal() {
                this.openModal('تسجيل الخروج', `
                    <div class="space-y-4 text-sm text-slate-700">
                        <p>بياناتك محفوظة في حسابك. ماذا تريد أن يبقى على هذا الجهاز بعد الخروج؟</p>
                        <div class="grid grid-cols-1 gap-2">
                            <button onclick="app.accountSignOut(false)" class="p-3 rounded-xl bg-indigo-600 text-white text-xs font-bold">الخروج مع إبقاء البيانات على الجهاز</button>
                            <button onclick="app.accountSignOut(true)" class="p-3 rounded-xl bg-white border border-rose-300 text-rose-700 text-xs font-bold">الخروج ومسح البيانات من هذا الجهاز (جهاز مشترك)</button>
                            <button onclick="app.closeModal()" class="p-3 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                        </div>
                    </div>
                `);
            },

            async accountSignOut(clearDevice) {
                if (localStorage.getItem(this.ACCOUNT_DIRTY_KEY) === 'true') await this.accountPush();
                await window.MoallemAccount.signOut();
                [this.ACCOUNT_REV_KEY, this.ACCOUNT_LAST_KEY, this.ACCOUNT_DIRTY_KEY, this.ACCOUNT_UID_KEY].forEach(k => localStorage.removeItem(k));
                this.accountRevision = null;
                if (clearDevice) {
                    this.data = sanitizeData({ classes: [], settings: this.data.settings });
                    this.saveData(true);
                    localStorage.removeItem(this.SNAPSHOT_KEY);
                }
                this.closeModal();
                this.showDashboard();
            },

            /* ==========================================
               INTERACTIVE MUSHAF AND RECITATION SESSION
               Text: Tanzil Quran Text (Uthmani, Version 1.1), tanzil.net, CC BY 3.0, used verbatim.
               ========================================== */
            async loadQuran(riwaya = this.riwaya) {
                const key = riwaya === 'warsh' ? 'warsh' : 'hafs';
                this.quranTexts = this.quranTexts || {};
                this.quranLoadings = this.quranLoadings || {};
                if (this.quranTexts[key]) return (this.quranText = this.quranTexts[key]);
                if (!this.quranLoadings[key]) {
                    this.quranLoadings[key] = (async () => {
                        if (typeof DecompressionStream === 'undefined') throw new Error('no-decompress');
                        const bytes = Uint8Array.from(atob(key === 'hafs' ? QURAN_GZ_B64 : QURAN_WARSH_GZ_B64), ch => ch.charCodeAt(0));
                        const text = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
                        const map = new Map();
                        text.split('\n').forEach(line => {
                            const match = line.match(/^(\d+)\|(\d+)\|(.*)$/);
                            if (!match) return;
                            const sura = Number(match[1]);
                            if (!map.has(sura)) map.set(sura, []);
                            map.get(sura)[Number(match[2]) - 1] = match[3];
                        });
                        this.quranTexts[key] = map;
                        this.quranText = map;
                        return map;
                    })();
                }
                return this.quranLoadings[key];
            },

            /** The Quran text used by the open recitation: the student's riwaya if set, else the device's. */
            reciteRiwayaKey(recite = this.recite) {
                return (recite?.riwaya || this.riwaya) === 'warsh' ? 'warsh' : 'hafs';
            },

            /** Words of an ayah, in the same order everywhere, so a word's index always means the same word. */
            wordsOf(text) {
                return String(text || '').trim().split(/\s+/).filter(Boolean);
            },

            /** Ayah 1 of most surahs opens with the basmala in the source text; it is shown as a heading. */
            splitBasmala(sura, firstAyah) {
                if (sura === 1 || sura === 9) return { basmala: '', skip: 0 };
                return { basmala: this.wordsOf(firstAyah).slice(0, 4).join(' '), skip: 4 };
            },

            reciteDefaults(cls, studentId, type) {
                const rec = this.ensureStudentQuranRecord(cls, studentId);
                // The app remembers the surah of the student's last recitation and opens it there, with its errors.
                const lastLog = rec.logs?.[0];
                const lastSurah = lastLog && surahByName(lastLog.surahName);
                if (lastSurah) return { surah: lastSurah.num, hint: Math.min(Math.max(1, lastLog.toAyah || 1), lastSurah.ayahs) };
                const plan = rec.nextPlan || {};
                const name = type === 'new' ? plan.newSurah : plan.revSurah;
                const surah = surahByName(name) || ALL_SURAHS[77];
                const from = type === 'new' ? plan.newFrom : plan.revFrom;
                return { surah: surah.num, hint: Math.min(Math.max(1, from || 1), surah.ayahs) };
            },

            /** The record a recitation saved today belongs to: today's session, or the day itself. */
            lessonKeyNow(cls) {
                const running = this.classTimer(cls.id).key;
                if (running) return running;
                const today = getTodayStr(0);
                const occurrence = this.occurrences(cls, today, today).find(o => !o.cancelled);
                return occurrence ? occurrence.key : today;
            },

            startRecite(studentId = null, type = null) {
                const cls = this.getActiveClass();
                if (!cls) return;
                const keep = this.recite || {};
                const rec = studentId ? this.ensureStudentQuranRecord(cls, studentId) : null;
                const marks = rec ? JSON.parse(JSON.stringify(rec.wordMarks || {})) : {};
                this.recite = {
                    studentId,
                    type: type || keep.type || 'new',
                    riwaya: rec?.riwaya || this.riwaya,
                    surah: 78,
                    hint: 1,
                    start: null,
                    end: null,
                    mode: 'start',
                    mark: 'range',
                    rating: 'جيد جداً',
                    note: '',
                    viewLog: null,
                    marks,
                    savedMarks: JSON.stringify(marks),
                    lessonKey: this.lessonKeyNow(cls),
                    fontSize: keep.fontSize || Number(localStorage.getItem('moallemkit_mushaf_size')) || 30,
                    color: keep.color || localStorage.getItem('moallemkit_mushaf_color') || '#e9b949'
                };
                if (studentId) Object.assign(this.recite, this.reciteDefaults(cls, studentId, this.recite.type));
                this.activeTab = 'recite';
                this.animateNext = true;
                this.renderClassWorkspace();
                window.scrollTo({ top: 0 });
            },

            /** Opens a saved recitation on the mushaf with its range highlighted, without changing it. */
            viewRecitation(studentId, logId) {
                const cls = this.getActiveClass();
                const log = cls.quranRecords?.[studentId]?.logs.find(l => l.id === logId);
                const surah = log && surahByName(log.surahName);
                if (!surah) return;
                this.startRecite(studentId, log.sessionType === 'new' ? 'new' : (log.reviewKind || 'near'));
                // Saved sessions open in error-marking mode: the range itself stays as it was saved, only word corrections change.
                Object.assign(this.recite, { surah: surah.num, start: log.fromAyah, end: log.toAyah, hint: log.fromAyah, viewLog: log, mark: 'errors' });
                this.renderClassWorkspace();
            },

            /** Corrections made on the mushaf and not saved yet. */
            reciteDirty() {
                return Boolean(this.recite && JSON.stringify(this.recite.marks) !== this.recite.savedMarks);
            },

            reciteHasSelection() {
                return Boolean(this.recite && !this.recite.viewLog && (this.recite.start || this.recite.end)) || this.reciteDirty();
            },

            /** Asks before throwing away an unsaved selection or unsaved corrections. */
            guardRecite(action) {
                if (!this.reciteHasSelection()) {
                    action();
                    return;
                }
                this.pendingReciteAction = action;
                this.openModal('تحديد غير محفوظ', `
                    <div class="space-y-4">
                        <p class="text-sm text-slate-600">لديك تحديد أو تصحيحات لم تُحفظ بعد. هل تريد تجاهلها؟</p>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">رجوع</button>
                            <button onclick="app.closeModal(); app.pendingReciteAction?.();" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">تجاهل</button>
                        </div>
                    </div>
                `);
            },

            reciteChooseStudent(studentId) {
                this.guardRecite(() => this.startRecite(studentId, this.recite?.type));
            },

            reciteStepStudent(step) {
                const cls = this.getActiveClass();
                const list = cls.students;
                const i = list.findIndex(s => s.id === this.recite.studentId);
                const next = list[(i + step + list.length) % list.length];
                if (next) this.reciteChooseStudent(next.id);
            },

            reciteSetType(type) {
                this.guardRecite(() => {
                    const cls = this.getActiveClass();
                    Object.assign(this.recite, { type, start: null, end: null, mode: 'start', viewLog: null }, this.reciteDefaults(cls, this.recite.studentId, type));
                    this.renderClassWorkspace();
                });
            },

            /* ===== Recitation insights for the open student: memorization progress, a review plan from the past logs, and words missed again and again ===== */
            reciteInsightsHtml(cls, st) {
                const rec = this.ensureStudentQuranRecord(cls, st.id);
                const logs = rec.logs || [];
                const numOf = name => ALL_SURAHS.find(x => x.name === name)?.num;
                const DAY = 86400000;
                const memo = new Map();      // surah -> Set of memorized ayahs (from new-memorization sessions)
                const heard = new Map();     // "surah:ayah" -> last date recited (any session)
                const missed = new Map();    // "surah:ayah:word" -> times missed
                logs.forEach(l => {
                    const s = numOf(l.surahName);
                    if (!s || !l.fromAyah || !l.toAyah) return;
                    for (let a = l.fromAyah; a <= l.toAyah; a++) {
                        if (l.sessionType === 'new') {
                            if (!memo.has(s)) memo.set(s, new Set());
                            memo.get(s).add(a);
                        }
                        const k = `${s}:${a}`;
                        if (!heard.get(k) || l.date > heard.get(k)) heard.set(k, l.date);
                    }
                    [...new Set(l.wordErrors || [])].forEach(w => {
                        const k = `${s}:${w}`;
                        missed.set(k, (missed.get(k) || 0) + 1);
                    });
                });
                if (!logs.length) return '<p class="text-xs text-slate-500">تظهر هنا نسبة الحفظ وخطة المراجعة وأكثر الكلمات أخطاء، بعد أول تسميع محفوظ.</p>';

                const total = ALL_SURAHS.reduce((sum, x) => sum + x.ayahs, 0);
                const done = [...memo.values()].reduce((sum, set) => sum + set.size, 0);
                const pct = n => Math.round((n / total) * 1000) / 10;
                const bar = (count, all) => `<div class="h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-emerald-500" style="width:${Math.min(100, (count / all) * 100).toFixed(1)}%"></div></div>`;
                const progressRows = ALL_SURAHS.filter(x => memo.has(x.num)).map(x => {
                    const n = memo.get(x.num).size;
                    return `<div class="space-y-0.5"><div class="flex justify-between text-xs"><span class="font-bold">سورة ${esc(x.name)}</span><span>${n} / ${x.ayahs} آية</span></div>${bar(n, x.ayahs)}</div>`;
                }).join('');

                // Review plan: memorized ayahs grouped into runs of the same surah, oldest last recitation first.
                const memorized = [];
                memo.forEach((set, s) => set.forEach(a => memorized.push({ s, a, date: heard.get(`${s}:${a}`) || '' })));
                const oldest = memorized.sort((x, y) => (x.date || '').localeCompare(y.date || '')).slice(0, 60)
                    .sort((x, y) => x.s - y.s || x.a - y.a);
                const runs = [];
                oldest.forEach(item => {
                    const last = runs[runs.length - 1];
                    if (last && last.s === item.s && item.a === last.to + 1) {
                        last.to = item.a;
                        if (item.date < last.date) last.date = item.date;
                    } else runs.push({ s: item.s, from: item.a, to: item.a, date: item.date });
                });
                const plan = runs.sort((x, y) => (x.date || '').localeCompare(y.date || '')).slice(0, 3);
                const daysSince = d => d ? Math.floor((Date.now() - new Date(`${d}T00:00:00`).getTime()) / DAY) : null;
                const planRows = plan.map(r => {
                    const name = ALL_SURAHS[r.s - 1].name;
                    const days = daysSince(r.date);
                    return `<button type="button" onclick="app.reciteStartReview(${r.s}, ${r.from}, ${r.to})" class="w-full flex justify-between items-center gap-2 p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-right text-xs">
                        <span class="font-bold">سورة ${esc(name)}: من ${r.from} إلى ${r.to}</span>
                        <span class="text-slate-500 shrink-0">${days === null ? 'لم تُراجع' : `آخر مراجعة منذ ${days} يومًا`}</span>
                    </button>`;
                }).join('');

                // Words missed in two or more sessions.
                const quran = this.quranText;
                const worst = [...missed.entries()].filter(([, n]) => n >= 2).sort((x, y) => y[1] - x[1]).slice(0, 5).map(([key, n]) => {
                    const [s, a, i] = key.split(':').map(Number);
                    const word = quran ? (this.wordsOf(quran.get(s)?.[a - 1])[i] || '—') : '…';
                    return `<button type="button" onclick="app.reciteStartReview(${s}, ${a}, ${a})" class="w-full flex justify-between items-center gap-2 p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-right text-xs">
                        <span class="font-extrabold text-rose-800">${esc(word)}</span>
                        <span class="text-slate-600">سورة ${esc(ALL_SURAHS[s - 1].name)}، آية ${a}، أخطأ فيها ${n} مرات</span>
                    </button>`;
                }).join('');

                return `
                    <section class="space-y-2">
                        <h3 class="text-sm font-extrabold">نسبة الحفظ: ${pct(done)}% <span class="text-xs font-normal text-slate-500">(${done} من ${total} آية)</span></h3>
                        ${bar(done, total)}
                        ${progressRows ? `<div class="space-y-2 pt-1">${progressRows}</div>` : ''}
                    </section>
                    <section class="space-y-2 mt-3">
                        <h3 class="text-sm font-extrabold">خطة المراجعة</h3>
                        ${planRows || '<p class="text-xs text-slate-500">لا يوجد ما يُراجع بعد.</p>'}
                    </section>
                    <section class="space-y-2 mt-3">
                        <h3 class="text-sm font-extrabold">كلمات تكرر فيها الخطأ</h3>
                        ${worst || '<p class="text-xs text-slate-500">لا توجد كلمة أُخطئ فيها أكثر من مرة.</p>'}
                    </section>`;
            },

            /** Opens a review range from the insights: the surah with its start and end ayahs selected. */
            reciteStartReview(surahNum, from, to) {
                if (this.recite.surah !== surahNum) this.reciteSetSurah(surahNum);
                Object.assign(this.recite, { start: from, end: to, mode: 'end', mark: 'range' });
                this.renderClassWorkspace();
                this.jumpToAyah(from);
            },

            /** Changes the riwaya of the open recitation; for a student it is remembered on that student's record. */
            reciteSetRiwaya(value) {
                const key = value === 'warsh' ? 'warsh' : 'hafs';
                const cls = this.getActiveClass();
                this.recite = { ...this.recite, riwaya: key };
                if (cls && this.recite.studentId) {
                    this.ensureStudentQuranRecord(cls, this.recite.studentId).riwaya = key;
                    this.saveData();
                }
                this.renderClassWorkspace();
            },

            reciteSetSurah(num) {
                const n = Math.min(114, Math.max(1, Number(num) || 1));
                this.guardRecite(() => {
                    Object.assign(this.recite, { surah: n, start: null, end: null, mode: 'start', hint: 1, viewLog: null });
                    this.renderClassWorkspace();
                    document.querySelector('.mushaf-page')?.scrollIntoView({ block: 'start' });
                });
            },

            /** A tap on an ayah: picks the start or the end of the range, or marks a word in «errors» mode. */
            reciteAyahClick(n, event) {
                const r = this.recite;
                if (!r || (r.viewLog && r.mark !== 'errors')) return;
                if (r.mark === 'errors') {
                    const word = event?.target?.closest?.('.w');
                    if (word) this.reciteWordTap(n, Number(word.dataset.w));
                    return;
                }
                this.reciteTapAyah(n);
            },

            reciteTapAyah(n) {
                const r = this.recite;
                if (r.viewLog) return;
                if (r.mode === 'start' || !r.start) {
                    r.start = n;
                    if (r.end && r.end < n) r.end = null;
                    r.mode = 'end';
                } else if (n < r.start) {
                    r.end = r.start;
                    r.start = n;
                } else {
                    r.end = n;
                }
                sfx.play('click');
                this.refreshMushaf();
            },

            /**
             * A wrong word goes red when tapped. Tapped again later (when the teacher hears it correct)
             * it returns to the normal colour. Nothing is saved until the teacher confirms the session.
             */
            reciteWordTap(n, i) {
                const r = this.recite;
                if (!r) return;
                const key = `${r.surah}:${n}:${i}`;
                const current = r.marks[key];
                const today = getTodayStr(0);
                r.marks[key] = !current || current.s === 'fixed'
                    ? { s: 'error', d: today, k: r.lessonKey }
                    : { s: 'fixed', d: today, k: r.lessonKey };
                sfx.play('click');
                this.refreshMushaf();
            },

            /** Words still marked wrong in this surah, inside the given range when one is given. */
            reciteMarkCount(from = null, to = null) {
                const r = this.recite;
                let count = 0;
                Object.entries(r.marks).forEach(([key, m]) => {
                    const [s, a] = key.split(':').map(Number);
                    if (s !== r.surah || m.s !== 'error') return;
                    if (from === null || (a >= from && a <= to)) count++;
                });
                return count;
            },

            /** The wrong words inside a range of the current surah, saved with the session so they can be shown again later. */
            reciteErrorWords(from, to) {
                const r = this.recite;
                return Object.entries(r.marks)
                    .filter(([key, m]) => {
                        const [s, a] = key.split(':').map(Number);
                        return s === r.surah && m.s === 'error' && a >= from && a <= to;
                    })
                    .map(([key]) => key.split(':').slice(1).join(':'))
                    .slice(0, 500);
            },

            reciteFixedCount() {
                const r = this.recite;
                return Object.entries(r.marks).filter(([key, m]) => Number(key.split(':')[0]) === r.surah && m.s === 'fixed').length;
            },

            reciteNudge(which, delta) {
                const r = this.recite;
                const total = ALL_SURAHS[r.surah - 1].ayahs;
                if (!r[which]) r[which] = which === 'end' ? (r.start || 1) : (r.end || 1);
                r[which] = Math.min(total, Math.max(1, r[which] + delta));
                if (r.start && r.end && r.start > r.end) {
                    if (which === 'start') r.end = r.start;
                    else r.start = r.end;
                }
                this.refreshMushaf();
            },

            reciteClear() {
                Object.assign(this.recite, { start: null, end: null, mode: 'start' });
                this.refreshMushaf();
            },

            setMushafSize(delta) {
                this.recite.fontSize = Math.min(52, Math.max(20, this.recite.fontSize + delta));
                localStorage.setItem('moallemkit_mushaf_size', String(this.recite.fontSize));
                document.querySelector('.mushaf-page')?.style.setProperty('--mushaf-size', `${this.recite.fontSize}px`);
            },

            setMushafColor(color) {
                this.recite.color = color;
                localStorage.setItem('moallemkit_mushaf_color', color);
                document.querySelector('.mushaf-page')?.style.setProperty('--sel', color);
                document.querySelectorAll('.swatch').forEach(s => s.classList.toggle('active', s.dataset.color === color));
            },

            jumpToAyah(value) {
                const n = Number(value);
                const el = document.getElementById(`ayah_${n}`);
                if (!el) return;
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.classList.add('flash');
                setTimeout(() => el.classList.remove('flash'), 1200);
            },

            /** Redraws the verses and the panel in place, so the reading position stays where it is. */
            refreshMushaf() {
                const r = this.recite;
                if (!r || !this.quranText) return;
                const ayat = document.querySelector('.ayat');
                if (ayat) ayat.innerHTML = this.mushafAyatHtml();
                const panel = document.getElementById('recitePanel');
                if (panel) panel.innerHTML = this.recitePanelHtml();
            },

            refreshMushafSelection() {
                this.refreshMushaf();
            },

            ayahClasses(n) {
                const r = this.recite;
                const inRange = r.start && n >= r.start && n <= (r.end || r.start);
                return [
                    inRange ? 'in-range' : '',
                    n === r.start ? 'is-start' : '',
                    r.end && n === r.end ? 'is-end' : '',
                    n === r.hint && !r.start ? 'hint' : ''
                ].join(' ');
            },

            /** Ayahs the student already recited in this surah: "new" or "rev", from the saved sessions, newest session wins. */
            heardAyahs(surahNum, studentId) {
                const cls = this.getActiveClass();
                const logs = cls?.quranRecords?.[studentId]?.logs || [];
                const name = ALL_SURAHS[surahNum - 1]?.name;
                const map = {};
                [...logs].reverse().filter(l => l.surahName === name).forEach(l => {
                    for (let a = l.fromAyah; a <= l.toAyah; a++) map[a] = l.sessionType === 'new' ? 'new' : 'rev';
                });
                return map;
            },

            mushafAyatHtml() {
                const r = this.recite;
                const ayahs = this.quranText.get(r.surah) || [];
                const toArabic = n => this.numeralStyle === 'indian' ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
                const heard = this.heardAyahs(r.surah, r.studentId);
                return ayahs.map((text, i) => {
                    const n = i + 1;
                    const skip = n === 1 ? this.splitBasmala(r.surah, text).skip : 0;
                    const words = this.wordsOf(text).slice(skip).map((word, j) => {
                        const index = j + skip;
                        const mark = r.marks[`${r.surah}:${n}:${index}`];
                        return `<span class="w${mark?.s === 'error' ? ' err' : ''}" data-w="${index}">${esc(word)}</span>`;
                    }).join(' ');
                    return `<span id="ayah_${n}" class="ayah ${this.ayahClasses(n)}${heard[n] ? ` heard-${heard[n]}` : ''}" data-n="${n}" role="button" tabindex="0" onclick="app.reciteAyahClick(${n}, event)" aria-label="الآية ${n}">${words}<span class="ayah-no">۝${toArabic(n)}</span></span> `;
                }).join('');
            },

            reciteSummary() {
                const r = this.recite;
                const surah = ALL_SURAHS[r.surah - 1];
                if (r.mark === 'errors') return `سورة ${surah.name}: اضغط الكلمة الخاطئة لتحمر، واضغطها مرة أخرى إذا صُحّحت`;
                if (!r.start) return 'اضغط على الآية التي بدأ منها الطالب';
                if (!r.end) return `سورة ${surah.name}: البداية من الآية ${r.start} • اضغط الآن على آخر آية وصل إليها`;
                const count = r.end - r.start + 1;
                return `سورة ${surah.name}، من الآية ${r.start} إلى الآية ${r.end} (${count} ${count > 10 || count < 3 ? 'آية' : 'آيات'})`;
            },

            recitePanelHtml() {
                const r = this.recite;
                if (r.viewLog) {
                    const l = r.viewLog;
                    return `
                        <div class="recite-summary">${esc(this.reciteSummary())}</div>
                        <p class="text-xs text-slate-600">تسميع محفوظ بتاريخ ${fmtDate(l.date)} • ${esc(quranTypeLabel(l))} • ${esc(l.rating)}${l.errors ? ` • ${l.errors} أخطاء` : ''}${l.tajweedNotes ? ` • ${esc(l.tajweedNotes)}` : ''}</p>
                        <p class="text-xs text-slate-500">اضغط على الكلمة لتصحيح خطئها. التصحيحات تُحفظ في ملف الطالب ولا تغيّر نطاق التسميع.</p>
                        <div class="recite-actions">
                            <button onclick="app.saveRecitation(false)" ${this.reciteDirty() ? '' : 'disabled'} class="primary"><i class="fa-solid fa-floppy-disk"></i> حفظ التصحيحات</button>
                            <button onclick="app.openStudentFile('${esc(r.studentId)}')" class="ghost"><i class="fa-solid fa-arrow-right"></i> العودة إلى ملف الطالب</button>
                        </div>
                    `;
                }
                const ratings = ['ممتاز متقن', 'جيد جداً', 'جيد', 'يحتاج إعادة'];
                const ready = Boolean(r.start && r.end);
                const dirty = this.reciteDirty();
                const errors = ready ? this.reciteMarkCount(r.start, r.end) : this.reciteMarkCount();
                const fixed = this.reciteFixedCount();
                const modes = `
                    <div class="seg mode-seg" role="group" aria-label="وضع الضغط على المصحف">
                        <button onclick="app.recite.mark = 'range'; app.refreshMushaf();" aria-pressed="${r.mark === 'range'}" class="${r.mark === 'range' ? 'active' : ''}"><i class="fa-solid fa-book-open"></i> تحديد الآيات</button>
                        <button onclick="app.recite.mark = 'errors'; app.refreshMushaf();" aria-pressed="${r.mark === 'errors'}" class="${r.mark === 'errors' ? 'active err' : ''}"><i class="fa-solid fa-circle-exclamation"></i> تسجيل الأخطاء</button>
                    </div>`;
                const body = r.mark === 'range'
                    ? `<div class="sel-chips">
                        <div class="sel-chip ${r.mode === 'start' ? 'active' : ''}">
                            <button onclick="app.recite.mode = 'start'; app.refreshMushaf();" class="sel-label">البداية: ${r.start || '—'}</button>
                            <button onclick="app.reciteNudge('start', -1)" aria-label="البداية آية قبل"><i class="fa-solid fa-chevron-right"></i></button>
                            <button onclick="app.reciteNudge('start', 1)" aria-label="البداية آية بعد"><i class="fa-solid fa-chevron-left"></i></button>
                        </div>
                        <div class="sel-chip ${r.mode === 'end' ? 'active' : ''}">
                            <button onclick="app.recite.mode = 'end'; app.refreshMushaf();" class="sel-label">النهاية: ${r.end || '—'}</button>
                            <button onclick="app.reciteNudge('end', -1)" aria-label="النهاية آية قبل"><i class="fa-solid fa-chevron-right"></i></button>
                            <button onclick="app.reciteNudge('end', 1)" aria-label="النهاية آية بعد"><i class="fa-solid fa-chevron-left"></i></button>
                        </div>
                        <button onclick="app.reciteClear()" class="sel-clear" aria-label="مسح التحديد" title="مسح التحديد"><i class="fa-solid fa-rotate-left"></i></button>
                    </div>`
                    : `<div class="err-line">
                        <span class="err-count">أخطاء${ready ? ' في النطاق' : ''}: ${errors}</span>
                        <span class="fix-count">صُحّحت: ${fixed}</span>
                    </div>`;
                return `
                    ${modes}
                    <div class="recite-summary ${ready ? 'ready' : ''}">${esc(this.reciteSummary())}</div>
                    ${body}
                    <div class="grade-row">
                        <select aria-label="التقدير" onchange="app.recite.rating = this.value" class="rating-select">
                            ${ratings.map(x => `<option value="${x}" ${r.rating === x ? 'selected' : ''}>${x}</option>`).join('')}
                        </select>
                        <input id="reciteNote" type="text" value="${esc(r.note)}" oninput="app.recite.note = this.value" placeholder="ملاحظة (اختياري)" class="note-input">
                    </div>
                    <div class="recite-actions">
                        <button onclick="app.saveRecitation(false)" ${ready || dirty ? '' : 'disabled'} class="primary"><i class="fa-solid fa-floppy-disk"></i> ${ready ? 'حفظ' : 'حفظ التصحيحات'}</button>
                        <button onclick="app.saveRecitation(true)" ${ready ? '' : 'disabled'} class="secondary"><i class="fa-solid fa-check-double"></i> حفظ والتالي</button>
                        <button onclick="app.cancelRecite()" class="ghost" aria-label="إلغاء الجلسة"><i class="fa-solid fa-xmark"></i> إلغاء</button>
                    </div>
                `;
            },

            renderReciteTab(cls, container) {
                const r = this.recite;
                if (!r || !r.studentId || !cls.students.some(s => s.id === r.studentId)) {
                    this.renderRecitePicker(cls, container);
                    return;
                }
                const riwayaKey = this.reciteRiwayaKey(r);
                if (!this.quranTexts?.[riwayaKey]) {
                    container.innerHTML = '<div class="mushaf-loading"><i class="fa-solid fa-book-open"></i> جاري فتح المصحف...</div>';
                    this.loadQuran(riwayaKey).then(() => this.renderClassWorkspace()).catch(() => {
                        container.innerHTML = '<div class="mushaf-loading">تعذر فتح المصحف في هذا المتصفح. حدّث المتصفح أو افتح التطبيق من رابطه على الإنترنت.</div>';
                    });
                    return;
                }
                this.quranText = this.quranTexts[riwayaKey];
                const st = cls.students.find(s => s.id === r.studentId);
                const surah = ALL_SURAHS[r.surah - 1];
                const ayahs = this.quranText.get(r.surah) || [];
                const head = this.splitBasmala(r.surah, ayahs[0] || '');
                const types = [['new', 'تسميع جديد'], ['near', 'مراجعة قريبة'], ['far', 'مراجعة بعيدة']];
                const colors = ['#e9b949', '#7cc8ba', '#93c0d6', '#e19ca5', '#c3a1c4'];

                container.innerHTML = `
                    <div class="recite animate-pop">
                        <div class="recite-head card ${r.type === 'new' ? 'recite-theme-new' : 'recite-theme-revision'}">
                            <div class="student-switch">
                                <button onclick="app.reciteStepStudent(-1)" class="icon-btn" aria-label="الطالب السابق"><i class="fa-solid fa-chevron-right"></i></button>
                                <div class="rec-photo ${this.genderClass(st)}">${this.photoHtml(st)}</div>
                                <select aria-label="الطالب" onchange="app.reciteChooseStudent(this.value)" class="student-select">
                                    ${cls.students.map(s => `<option value="${s.id}" ${s.id === st.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                                </select>
                                <button onclick="app.reciteStepStudent(1)" class="icon-btn" aria-label="الطالب التالي"><i class="fa-solid fa-chevron-left"></i></button>
                            </div>
                            <div class="type-seg recite-type-${r.type}" role="group" aria-label="نوع التسميع">
                                ${types.map(([k, l]) => `<button data-type="${k}" onclick="app.reciteSetType('${k}')" aria-pressed="${r.type === k}">${l}</button>`).join('')}
                            </div>
                        </div>

                        <div class="recite-tools card">
                            <div class="flex items-center gap-1">
                                <button onclick="app.reciteSetSurah(${r.surah - 1})" class="icon-btn" ${r.surah === 1 ? 'disabled' : ''} aria-label="السورة السابقة"><i class="fa-solid fa-chevron-right"></i></button>
                                <select aria-label="السورة" onchange="app.reciteSetSurah(this.value)" class="surah-select">
                                    ${ALL_SURAHS.map(s => `<option value="${s.num}" ${s.num === r.surah ? 'selected' : ''}>${s.num}. ${esc(s.name)}</option>`).join('')}
                                </select>
                                <button onclick="app.reciteSetSurah(${r.surah + 1})" class="icon-btn" ${r.surah === 114 ? 'disabled' : ''} aria-label="السورة التالية"><i class="fa-solid fa-chevron-left"></i></button>
                            </div>
                            <label class="jump">الآية <input type="number" min="1" max="${surah.ayahs}" inputmode="numeric" aria-label="انتقل إلى الآية" onchange="app.jumpToAyah(this.value)"></label>
                            <div class="flex items-center gap-1">
                                <button onclick="app.setMushafSize(-2)" class="icon-btn" aria-label="تصغير الخط">ـأ</button>
                                <button onclick="app.setMushafSize(2)" class="icon-btn big" aria-label="تكبير الخط">أ+</button>
                            </div>
                            <select aria-label="رواية هذا الطالب" onchange="app.reciteSetRiwaya(this.value)" class="surah-select">
                                <option value="hafs" ${this.reciteRiwayaKey(r) === 'hafs' ? 'selected' : ''}>حفص</option>
                                <option value="warsh" ${this.reciteRiwayaKey(r) === 'warsh' ? 'selected' : ''}>ورش</option>
                            </select>
                            <div class="swatches flex items-center gap-1" role="group" aria-label="لون التحديد">
                                ${colors.map(c => `<button onclick="app.setMushafColor('${c}')" data-color="${c}" class="swatch ${r.color === c ? 'active' : ''}" style="background:${c}" aria-label="لون التحديد"></button>`).join('')}
                            </div>
                        </div>

                        <article class="mushaf-page ${r.mark === 'errors' ? 'errors-mode' : ''}" style="--mushaf-size: ${r.fontSize}px; --sel: ${r.color}">
                            <header class="surah-banner">
                                <span class="meta">${surah.ayahs} آية</span>
                                <h2>سورة ${esc(surah.name)}</h2>
                                <span class="meta">الجزء ${surah.juzFrom}</span>
                            </header>
                            ${head.basmala ? `<p class="basmala">${esc(head.basmala)}</p>` : ''}
                            <p class="ayat" dir="rtl">${this.mushafAyatHtml()}</p>
                            <footer class="mushaf-source">نص المصحف: الرسم العثماني برواية حفص عن عاصم، من مشروع تنزيل (tanzil.net)، الإصدار 1.1، برخصة CC BY 3.0، دون تعديل.</footer>
                        </article>

                        <div id="recitePanel" class="recite-panel card">${this.recitePanelHtml()}</div>
                        <div class="recite-insights card">${this.reciteInsightsHtml(cls, st)}</div>
                    </div>
                `;
                document.body.classList.toggle('reciting', !r.viewLog);
                const target = r.viewLog ? r.start : (r.start || r.hint);
                if (target > 1) requestAnimationFrame(() => document.getElementById(`ayah_${target}`)?.scrollIntoView({ block: 'center' }));
            },

            cancelRecite() {
                this.guardRecite(() => {
                    this.recite = { ...this.recite, studentId: null, start: null, end: null, viewLog: null, marks: {}, savedMarks: '{}' };
                    this.renderClassWorkspace();
                    this.showToast('أُلغيت الجلسة دون تسجيل', 'info');
                });
            },

            /** Saves the recitation and the corrections after the teacher confirms. Nothing is saved on tap. */
            saveRecitation(goNext) {
                const cls = this.getActiveClass();
                const r = this.recite;
                if (!cls || !r || !r.studentId) return;
                // A saved session is only corrected: its range is never changed here, so it never creates a new record.
                const ready = Boolean(r.start && r.end) && !r.viewLog;
                if (!ready && !this.reciteDirty()) return;
                const st = cls.students.find(s => s.id === r.studentId);
                if (!st) return;
                const rec = this.ensureStudentQuranRecord(cls, st.id);
                rec.wordMarks = cleanWordMarks(r.marks);
                if (r.viewLog) {
                    r.viewLog.errors = this.reciteMarkCount(r.viewLog.fromAyah, r.viewLog.toAyah);
                    r.viewLog.wordErrors = this.reciteErrorWords(r.viewLog.fromAyah, r.viewLog.toAyah);
                }

                if (ready) {
                    const surah = ALL_SURAHS[r.surah - 1];
                    const today = getTodayStr(0);
                    const lessonKey = r.lessonKey || this.lessonKeyNow(cls);
                    const now = new Date();
                    const entry = {
                        id: `qlog_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                        date: today,
                        lessonKey,
                        sessionType: r.type === 'new' ? 'new' : 'revision',
                        reviewKind: r.type === 'new' ? '' : r.type,
                        surahName: surah.name,
                        fromAyah: r.start,
                        toAyah: r.end,
                        errors: this.reciteMarkCount(r.start, r.end),
                        tajweedNotes: (r.note || '').trim().slice(0, 1000),
                        rating: r.rating,
                        source: 'mushaf',
                        wordErrors: this.reciteErrorWords(r.start, r.end),
                        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
                    };
                    // A second tap on save must not create the same record twice.
                    const same = rec.logs.find(l => l.date === today && l.sessionType === entry.sessionType && (l.reviewKind || '') === entry.reviewKind
                        && l.surahName === entry.surahName && l.fromAyah === entry.fromAyah && l.toAyah === entry.toAyah);
                    if (same) Object.assign(same, { ...entry, id: same.id });
                    else rec.logs.unshift(entry);
                    this.applyQuranProgress(rec, surah, entry);

                    // Reciting means the student is present; an existing attendance mark is never changed.
                    cls.attendance = cls.attendance || {};
                    const day = cls.attendance[lessonKey] || (cls.attendance[lessonKey] = {});
                    if (!day[st.id]) day[st.id] = this.attendanceTypes().find(t => t.countsAs === 'present')?.id || 'present';
                }

                r.savedMarks = JSON.stringify(r.marks);
                this.saveData();
                sfx.play('positive');

                if (!ready) {
                    this.showToast('حُفظت تصحيحات الكلمات');
                    this.renderClassWorkspace();
                    return;
                }
                this.showToast(`حُفظ: ${st.name} • ${quranTypeLabel({ sessionType: r.type === 'new' ? 'new' : 'revision', reviewKind: r.type === 'new' ? '' : r.type })} • سورة ${ALL_SURAHS[r.surah - 1].name} ${r.start}-${r.end}`);

                if (goNext) {
                    const i = cls.students.findIndex(s => s.id === st.id);
                    const next = cls.students[i + 1];
                    if (next) {
                        this.startRecite(next.id, r.type);
                        return;
                    }
                    this.showToast('انتهى طلاب الحلقة', 'info');
                }
                Object.assign(r, { start: null, end: null, mode: 'start', rating: 'جيد جداً', note: '' }, this.reciteDefaults(cls, st.id, r.type));
                this.renderClassWorkspace();
            },

            /* ==========================================
               DAY AND NIGHT
               ========================================== */
            isNightNow() {
                const hour = new Date().getHours();
                return hour < NIGHT_ENDS_HOUR || hour >= NIGHT_STARTS_HOUR;
            },

            wantsDark() {
                if (this.themeMode === 'dark') return true;
                if (this.themeMode === 'light') return false;
                return this.isNightNow();
            },

            applyTheme(animate = false) {
                const dark = this.wantsDark();
                const root = document.documentElement;
                if (root.classList.contains('dark') === dark) return;
                if (animate) {
                    root.classList.add('theme-fade');
                    setTimeout(() => root.classList.remove('theme-fade'), 700);
                }
                root.classList.toggle('dark', dark);
                document.querySelectorAll('.theme-switch button').forEach(btn => btn.setAttribute('aria-pressed', String((btn.dataset.mode === 'dark') === dark)));
            },

            /** Day and night grow out of the button as a circle where the browser supports it. */
            switchTheme(event = null) {
                const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (!document.startViewTransition || reduced || !event || document.visibilityState !== 'visible') {
                    this.applyTheme(true);
                    return;
                }
                const rect = event.currentTarget.getBoundingClientRect();
                const x = rect.left + rect.width / 2;
                const y = rect.top + rect.height / 2;
                const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
                const style = document.documentElement.style;
                style.setProperty('--reveal-x', `${x}px`);
                style.setProperty('--reveal-y', `${y}px`);
                style.setProperty('--reveal-r', `${radius}px`);
                const transition = document.startViewTransition(() => this.applyTheme(false));
                // The browser may skip the animation; the theme must still change.
                transition.ready.catch(() => this.applyTheme(false));
                setTimeout(() => this.applyTheme(false), 400);
                transition.finished.catch(() => {});
                transition.updateCallbackDone.catch(() => {});
            },

            toggleTheme(event) {
                this.themeMode = this.wantsDark() ? 'light' : 'dark';
                localStorage.setItem(this.THEME_KEY, this.themeMode);
                sfx.play('click');
                this.switchTheme(event);
                this.updateThemeChoices();
            },

            setThemeMode(mode) {
                this.themeMode = mode;
                if (mode === 'auto') localStorage.removeItem(this.THEME_KEY);
                else localStorage.setItem(this.THEME_KEY, mode);
                this.applyTheme(true);
                this.updateThemeChoices();
            },

            updateThemeChoices() {
                const dark = this.wantsDark();
                document.querySelectorAll('.theme-switch button').forEach(btn => {
                    btn.setAttribute('aria-pressed', String((btn.dataset.mode === 'dark') === dark));
                });
                document.querySelectorAll('[data-theme-choice]').forEach(btn => {
                    const active = btn.dataset.themeChoice === this.themeMode;
                    btn.classList.toggle('bg-indigo-600', active);
                    btn.classList.toggle('text-white', active);
                    btn.classList.toggle('bg-slate-100', !active);
                    btn.setAttribute('aria-pressed', String(active));
                });
            },

            /** Keeps the home clock, the session states and the automatic theme current. */
            tick() {
                this.applyTheme(true);
                if (!document.getElementById('dashboardView').classList.contains('hidden')) this.renderHomeHero();
            },

            /* ==========================================
               VIEW 1: DASHBOARD RENDERING
               ========================================== */
            renderDashboard() {
                this.renderHomeHero();
                const classes = this.activeClasses();
                const totalStudents = classes.reduce((s, c) => s + c.students.length, 0);
                const classRates = classes.map(c => this.getClassAttendanceRate(c)).filter(rate => rate !== null);
                const avgAtt = classRates.length
                    ? Math.round(classRates.reduce((s, rate) => s + rate, 0) / classRates.length)
                    : null;
                const totalBehaviorEvents = classes.reduce((s, c) => s + (c.behaviorLogs ? c.behaviorLogs.length : 0), 0);

                document.getElementById('totalClassesBadge').textContent = classes.length;

                // Render Top Summary Cards
                document.getElementById('dashboardSummary').innerHTML = `
                    <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3.5">
                        <div class="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl shrink-0">
                            <i class="fa-solid fa-chalkboard-user"></i>
                        </div>
                        <div>
                            <div class="text-xs text-slate-500 font-semibold">إجمالي الحلقات</div>
                            <div class="text-xl sm:text-2xl font-extrabold text-slate-900">${classes.length} فصول</div>
                        </div>
                    </div>
                    <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3.5">
                        <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl shrink-0">
                            <i class="fa-solid fa-user-graduate"></i>
                        </div>
                        <div>
                            <div class="text-xs text-slate-500 font-semibold">إجمالي الطلاب</div>
                            <div class="text-xl sm:text-2xl font-extrabold text-slate-900">${totalStudents} طالب</div>
                        </div>
                    </div>
                    <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3.5">
                        <div class="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center text-xl shrink-0">
                            <i class="fa-solid fa-calendar-check"></i>
                        </div>
                        <div>
                            <div class="text-xs text-slate-500 font-semibold">متوسط الحضور العام</div>
                            <div class="text-xl sm:text-2xl font-extrabold text-slate-900">${fmtPct(avgAtt)}</div>
                        </div>
                    </div>
                    <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3.5">
                        <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl shrink-0">
                            <i class="fa-solid fa-medal"></i>
                        </div>
                        <div>
                            <div class="text-xs text-slate-500 font-semibold">تقييمات السلوك</div>
                            <div class="text-xl sm:text-2xl font-extrabold text-slate-900">${totalBehaviorEvents} تقييم</div>
                        </div>
                    </div>
                `;

                const query = (document.getElementById('dashboardSearchInput')?.value || '').trim().toLowerCase();

                // Check for matching students across all classes if query exists
                const studentSearchBox = document.getElementById('globalStudentSearchResults');
                if (query.length > 1) {
                    const matchedStudents = [];
                    classes.forEach(c => {
                        c.students.forEach(st => {
                            if (st.name.toLowerCase().includes(query)) {
                                matchedStudents.push({ student: st, cls: c });
                            }
                        });
                    });
                    if (matchedStudents.length > 0) {
                        studentSearchBox.classList.remove('hidden');
                        studentSearchBox.innerHTML = `
                            <div class="text-xs font-bold text-slate-500 mb-2.5 flex items-center gap-1.5">
                                <i class="fa-solid fa-user-magnifying-glass text-indigo-600"></i>
                                <span>نتائج البحث في قوائم الطلاب (${matchedStudents.length}):</span>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                ${matchedStudents.map(({ student, cls }) => `
                                    <button onclick="app.openClass('${cls.id}', 'roster'); setTimeout(() => app.openStudentProfileModal('${student.id}'), 100);" class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200/80 transition-colors text-right">
                                        <div class="flex items-center gap-2.5">
                                            <div class="w-9 h-9 rounded-full ${student.avatarColor} text-white font-bold text-xs flex items-center justify-center shrink-0">
                                                ${esc(this.getInitials(student.name))}
                                            </div>
                                            <div>
                                                <div class="font-bold text-xs sm:text-sm text-slate-800">${esc(student.name)}</div>
                                                <div class="text-[11px] text-slate-500">${esc(cls.name)} • ${esc(cls.subject)}</div>
                                            </div>
                                        </div>
                                        <i class="fa-solid fa-arrow-left text-xs text-slate-400"></i>
                                    </button>
                                `).join('')}
                            </div>
                        `;
                    } else {
                        studentSearchBox.classList.add('hidden');
                    }
                } else {
                    studentSearchBox.classList.add('hidden');
                }

                // Filter Classes
                const filteredClasses = classes.filter(c =>
                    !query ||
                    c.name.toLowerCase().includes(query) ||
                    c.subject.toLowerCase().includes(query) ||
                    c.students.some(s => s.name.toLowerCase().includes(query))
                );

                const grid = document.getElementById('classesGrid');
                grid.classList.toggle('hidden', !query);
                if (!query) {
                    grid.innerHTML = '';
                    return;
                }
                if (filteredClasses.length === 0) {
                    grid.innerHTML = `
                        <div class="col-span-full bg-white rounded-2xl p-10 text-center border border-dashed border-slate-300">
                            <div class="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl mx-auto mb-3">
                                <i class="fa-solid fa-folder-plus"></i>
                            </div>
                            <h3 class="font-bold text-lg text-slate-800">لا توجد حلقات مطابقة</h3>
                            <p class="text-sm text-slate-500 mt-1 mb-4">يمكنك حلقة جديدة للبدء في تنظيم طلابك</p>
                            <button onclick="app.openClassModal()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700">
                                + إضافة حلقة
                            </button>
                        </div>
                    `;
                    return;
                }

                grid.innerHTML = filteredClasses.map(cls => {
                    const theme = CLASS_THEMES[cls.theme] || CLASS_THEMES.indigo;
                    const attRate = this.getClassAttendanceRate(cls);
                    const avgGrade = this.getClassAverageGrade(cls);

                    return `
                        <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-200 overflow-hidden flex flex-col group">
                            <!-- Card Top Header -->
                            <div onclick="app.openClass('${cls.id}', 'roster')" class="bg-gradient-to-l ${theme.bgGrad} p-5 text-white cursor-pointer relative overflow-hidden">
                                <i class="fa-solid ${cls.icon || 'fa-book-open'} absolute -left-3 -bottom-3 text-7xl text-white/10 group-hover:scale-110 transition-transform"></i>
                                <div class="flex items-start justify-between gap-2 relative z-10">
                                    <div>
                                        <span class="inline-block text-[11px] font-bold bg-white/20 backdrop-blur-xs px-2.5 py-0.5 rounded-full mb-1.5">
                                            ${esc(cls.room || 'قاعة دراسية')}
                                        </span>
                                        <h2 class="circle-name text-xl font-extrabold leading-snug">${esc(cls.name)}</h2>
                                        <p class="text-white/90 text-xs sm:text-sm font-medium mt-0.5">${esc(cls.subject)}</p>
                                    </div>
                                    <div class="flex items-center gap-1" onclick="event.stopPropagation()">
                                        <button onclick="app.openClassModal('${cls.id}')" title="إعدادات الحلقة" class="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors">
                                            <i class="fa-solid fa-pen text-xs"></i>
                                        </button>
                                        <button onclick="app.confirmDeleteClass('${cls.id}')" title="حذف الحلقة" class="w-8 h-8 rounded-lg bg-white/15 hover:bg-rose-500 text-white flex items-center justify-center transition-colors">
                                            <i class="fa-solid fa-trash text-xs"></i>
                                        </button>
                                    </div>
                                </div>
                                <div class="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-white/90 relative z-10">
                                    <span class="flex items-center gap-1.5">
                                        <i class="fa-regular fa-clock"></i>
                                        <span>${esc(this.scheduleText(cls))}</span>
                                    </span>
                                    <span class="font-bold bg-black/20 px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0">${cls.students.length} طلاب</span>
                                </div>
                            </div>

                            <!-- Card Metrics Body -->
                            <div onclick="app.openClass('${cls.id}', 'roster')" class="p-4 flex-1 flex flex-col justify-between cursor-pointer">
                                <div class="grid grid-cols-2 gap-3 mb-4">
                                    <div class="bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                                        <div class="text-[11px] text-slate-500 font-semibold flex items-center justify-between">
                                            <span>نسبة الحضور</span>
                                            <i class="fa-solid fa-user-check text-emerald-500"></i>
                                        </div>
                                        <div class="text-lg font-extrabold text-slate-800 mt-0.5">${fmtPct(attRate)}</div>
                                        <div class="w-full bg-slate-200 h-1.5 rounded-full mt-1 overflow-hidden">
                                            <div class="bg-emerald-500 h-full rounded-full" style="width: ${attRate ?? 0}%"></div>
                                        </div>
                                    </div>
                                    <div class="bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                                        <div class="text-[11px] text-slate-500 font-semibold flex items-center justify-between">
                                            <span>متوسط الدرجات</span>
                                            <i class="fa-solid fa-award text-indigo-500"></i>
                                        </div>
                                        <div class="text-lg font-extrabold text-slate-800 mt-0.5">${fmtPct(avgGrade)}</div>
                                        <div class="w-full bg-slate-200 h-1.5 rounded-full mt-1 overflow-hidden">
                                            <div class="bg-indigo-500 h-full rounded-full" style="width: ${avgGrade ?? 0}%"></div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Quick Action Shortcuts (5 buttons including Quran) -->
                                <div class="grid grid-cols-5 gap-1 pt-2 border-t border-slate-100" onclick="event.stopPropagation()">
                                    <button onclick="app.openClass('${cls.id}', 'attendance')" class="flex flex-col items-center justify-center py-2 px-1 rounded-xl hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-colors">
                                        <i class="fa-solid fa-user-check text-sm mb-1 text-emerald-600"></i>
                                        <span class="text-[10px] font-bold">الحضور</span>
                                    </button>
                                    <button onclick="app.openClass('${cls.id}', 'behavior')" class="flex flex-col items-center justify-center py-2 px-1 rounded-xl hover:bg-amber-50 text-slate-600 hover:text-amber-700 transition-colors">
                                        <i class="fa-solid fa-star text-sm mb-1 text-amber-500"></i>
                                        <span class="text-[10px] font-bold">السلوك</span>
                                    </button>
                                    <button onclick="app.openClass('${cls.id}', 'quran')" class="flex flex-col items-center justify-center py-2 px-1 rounded-xl hover:bg-teal-50 text-slate-600 hover:text-teal-700 transition-colors">
                                        <i class="fa-solid fa-book-quran text-sm mb-1 text-teal-600"></i>
                                        <span class="text-[10px] font-bold">القرآن</span>
                                    </button>
                                    <button onclick="app.openClass('${cls.id}', 'grades')" class="flex flex-col items-center justify-center py-2 px-1 rounded-xl hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 transition-colors">
                                        <i class="fa-solid fa-award text-sm mb-1 text-indigo-600"></i>
                                        <span class="text-[10px] font-bold">الدرجات</span>
                                    </button>
                                    <button onclick="app.openClass('${cls.id}', 'seating')" class="flex flex-col items-center justify-center py-2 px-1 rounded-xl hover:bg-purple-50 text-slate-600 hover:text-purple-700 transition-colors">
                                        <i class="fa-solid fa-chair text-sm mb-1 text-purple-600"></i>
                                        <span class="text-[10px] font-bold">المقاعد</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');
            },

            /* ==========================================
               VIEW 2: ACTIVE CLASS WORKSPACE
               ========================================== */
            renderClassWorkspace() {
                const cls = this.getActiveClass();
                if (!cls) return this.showDashboard();

                // A circle with its own background shows it behind the header and around the panel.
                const cover = cls.cover && CIRCLE_COVERS[cls.cover];
                document.body.classList.toggle('has-cover', Boolean(cover));
                if (cover) document.body.style.setProperty('--class-cover', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice">${cover.svg}</svg>`).replace(/'/g, '%27')}")`);

                // Render Selected Module
                const container = document.getElementById('tabContentArea');
                if (this.activeTab === 'roster') {
                    this.activeTab = 'seating';
                    this.circleView = 'list';
                }
                if (this.activeTab === 'attendance') {
                    this.activeTab = 'seating';
                    this.circleView = 'list';
                }
                if (['calendar'].includes(this.activeTab)) this.activeTab = 'sessions';
                if (this.activeTab === 'quran' && !cls.students.some(s => s.id === this.activeQuranStudentId)) this.activeTab = 'seating';
                if (this.activeTab === 'session' && !this.activeSessionKey) this.activeTab = 'sessions';
                const arch = this.currentArch();
                document.body.dataset.arch = arch;
                document.body.classList.remove('reciting');
                this.renderClassHead(cls);
                this.renderArches();
                this.tickClassTimer();
                document.body.style.setProperty('--navh', `${document.getElementById('bottomNav').offsetHeight}px`);
                this.setNavActive(null);
                const deep = ['quran', 'session', 'sessions'].includes(this.activeTab)
                    || (this.activeTab === 'recite' && cls.students.some(s => s.id === this.recite?.studentId));
                container.className = `cpanel${deep ? ' deep' : ''}${this.animateNext ? ' arrive' : ''}`;
                this.animateNext = false;
                if (this.activeTab === 'sessions') this.renderSessionsTab(cls, container);
                else if (this.activeTab === 'session') this.renderSessionPage(cls, container);
                else if (this.activeTab === 'recite') this.renderReciteTab(cls, container);
                else if (this.activeTab === 'behavior') this.renderBehaviorTab(cls, container);
                else if (this.activeTab === 'quran') this.renderQuranTab(cls, container);
                else if (this.activeTab === 'grades') this.renderWorkTab(cls, container);
                else if (this.activeTab === 'seating') this.renderCircleHome(cls, container);
                else if (this.activeTab === 'reports') this.renderReportsHub(cls, container);
                else if (this.activeTab === 'calendar') this.renderCalendarTab(cls, container);
                if (this.activeTab === 'quran') {
                    const st = cls.students.find(s => s.id === this.activeQuranStudentId);
                    if (st) container.firstElementChild?.insertAdjacentHTML('afterbegin', this.studentFileCardHtml(cls, st));
                }
                if (this.activeTab === 'sessions' || this.activeTab === 'quran') container.insertAdjacentHTML('afterbegin', this.innerBackHtml('رجوع إلى قائمة الطلاب'));
                const tabName = document.getElementById('circleTabName');
                if (tabName) tabName.textContent = cls.name;
            },

            /* ==========================================
               TAB 1: STUDENTS ROSTER (قائمة الطلاب)
               ========================================== */
            onRosterSearch(value) {
                this.rosterSearchQuery = value;
                this.renderClassWorkspace();
                const input = document.getElementById('rosterSearchInput');
                input?.focus();
                input?.setSelectionRange(value.length, value.length);
            },

            renderArchivedStudents(cls, container) {
                const archived = cls.archivedStudents || [];
                if (!archived.length) return;
                container.insertAdjacentHTML('beforeend', `
                    <details class="mt-4 bg-white rounded-2xl border border-slate-200 p-4 no-print">
                        <summary class="font-bold text-sm text-slate-700 cursor-pointer">الطلاب المؤرشفون (${archived.length})</summary>
                        <div class="mt-3 space-y-2">
                            ${archived.map(st => `
                                <div class="flex items-center justify-between gap-2 text-sm bg-slate-50 rounded-xl p-2.5">
                                    <span class="font-bold text-slate-700 truncate">${esc(st.name)}</span>
                                    <div class="flex gap-2 shrink-0">
                                        <button onclick="app.restoreStudent('${st.id}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">استعادة</button>
                                        <button onclick="app.confirmPurgeArchivedStudent('${st.id}')" class="px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-700 text-xs font-bold">حذف نهائي</button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </details>
                `);
            },

            /* ==========================================
               TAB 2: ATTENDANCE TRACKER (الحضور والغياب)
               ========================================== */
            setAttendance(studentId, status) {
                const cls = this.getActiveClass();
                if (!cls.attendance) cls.attendance = {};
                if (!cls.attendance[this.attendanceKey()]) cls.attendance[this.attendanceKey()] = {};
                cls.attendance[this.attendanceKey()][studentId] = status;
                sfx.play('click');
                this.saveData();
                this.renderClassWorkspace();
            },

            CycleStudentAttendance(studentId) {
                const cls = this.getActiveClass();
                const order = this.attendanceTypes().map(t => t.id);
                const curr = (cls.attendance?.[this.attendanceKey()] || {})[studentId];
                const next = order[(order.indexOf(curr) + 1) % order.length];
                this.setAttendance(studentId, next);
            },

            markAllAttendance(status) {
                const cls = this.getActiveClass();
                if (!cls.attendance) cls.attendance = {};
                if (!cls.attendance[this.attendanceKey()]) cls.attendance[this.attendanceKey()] = {};
                cls.students.forEach(st => {
                    cls.attendance[this.attendanceKey()][st.id] = status;
                });
                sfx.play('positive');
                this.saveData();
                this.renderClassWorkspace();
                this.showToast('تم رصد جميع طلاب الحلقة بنجاح');
            },

            clearDayAttendance() {
                const cls = this.getActiveClass();
                if (cls.attendance && cls.attendance[this.attendanceKey()]) {
                    delete cls.attendance[this.attendanceKey()];
                    this.saveData();
                    this.renderClassWorkspace();
                    this.showToast('تم مسح سجل حضور هذا اليوم', 'info');
                }
            },

            /* ==========================================
               TAB 3: BEHAVIOR & PARTICIPATION (تقييم السلوك)
               ========================================== */
            toggleBehaviorStudentSelection(studentId) {
                const idx = this.selectedBehaviorStudentIds.indexOf(studentId);
                if (idx === -1) this.selectedBehaviorStudentIds.push(studentId);
                else this.selectedBehaviorStudentIds.splice(idx, 1);
                this.renderClassWorkspace();
            },

            toggleSelectAllBehaviorStudents() {
                const cls = this.getActiveClass();
                if (this.selectedBehaviorStudentIds.length === cls.students.length) {
                    this.selectedBehaviorStudentIds = [];
                } else {
                    this.selectedBehaviorStudentIds = cls.students.map(s => s.id);
                }
                this.renderClassWorkspace();
            },

            openGiveBehaviorModal(studentIds) {
                const cls = this.getActiveClass();
                const names = studentIds.map(id => cls.students.find(s => s.id === id)?.name).filter(Boolean);
                const title = names.length === 1 ? `تقييم سلوك ومشاركة: ${names[0]}` : `تقييم جماعي (${names.length} طلاب)`;

                const posBadges = this.behaviorTypes().filter(b => b.type === 'positive');
                const negBadges = this.behaviorTypes().filter(b => b.type === 'negative');

                this.openModal(title, `
                    <div class="space-y-4">
                        <div>
                            <label for="behaviorDateInput" class="block text-xs font-bold text-slate-600 mb-1.5">التاريخ</label>
                            ${this.dateInputHtml('behaviorDateInput', getTodayStr(0))}
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-600 mb-1.5">ملاحظة إضافية (اختياري):</label>
                            <input type="text" id="behaviorCustomNote" placeholder="مثال: إجابة نموذجية على السبورة..." class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        </div>

                        <div>
                            <div class="text-xs font-extrabold text-emerald-700 mb-2 flex items-center gap-1.5">
                                <i class="fa-solid fa-wand-magic-sparkles"></i>
                                <span>تعزيز إيجابي ومشاركة</span>
                            </div>
                            <div class="grid grid-cols-2 gap-2">
                                ${posBadges.map(b => `
                                    <button onclick='app.awardBehavior(${JSON.stringify(studentIds)}, "${b.id}")' class="p-3 rounded-xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100/80 flex items-center justify-between text-right transition-all group">
                                        <div class="flex items-center gap-2.5">
                                            <div class="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-sm group-hover:scale-110 transition-transform">
                                                <i class="fa-solid ${b.icon}"></i>
                                            </div>
                                            <span class="text-xs font-bold text-slate-800">${esc(b.label)}</span>
                                        </div>
                                        <span class="text-xs font-extrabold text-emerald-700 bg-emerald-200/70 px-2 py-0.5 rounded-full">+${b.points}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>

                        <div>
                            <div class="text-xs font-extrabold text-rose-700 mb-2 flex items-center gap-1.5">
                                <i class="fa-solid fa-triangle-exclamation"></i>
                                <span>تنبيهات وملاحظات سلوكية</span>
                            </div>
                            <div class="grid grid-cols-2 gap-2">
                                ${negBadges.map(b => `
                                    <button onclick='app.awardBehavior(${JSON.stringify(studentIds)}, "${b.id}")' class="p-3 rounded-xl border border-rose-200 bg-rose-50/50 hover:bg-rose-100/80 flex items-center justify-between text-right transition-all group">
                                        <div class="flex items-center gap-2.5">
                                            <div class="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center text-sm group-hover:scale-110 transition-transform">
                                                <i class="fa-solid ${b.icon}"></i>
                                            </div>
                                            <span class="text-xs font-bold text-slate-800">${esc(b.label)}</span>
                                        </div>
                                        <span class="text-xs font-extrabold text-rose-700 bg-rose-200/70 px-2 py-0.5 rounded-full">${b.points}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `);
            },

            awardBehavior(studentIds, badgeId) {
                const cls = this.getActiveClass();
                const badge = this.behaviorTypes().find(b => b.id === badgeId);
                const logDate = parseDMY(document.getElementById('behaviorDateInput')?.value) || getTodayStr(0);
                if (!badge) return;
                const note = (document.getElementById('behaviorCustomNote')?.value || '').trim();

                if (!cls.behaviorLogs) cls.behaviorLogs = [];
                studentIds.forEach(stId => {
                    cls.behaviorLogs.push({
                        id: 'beh_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                        studentId: stId,
                        badgeId: badge.id,
                        label: badge.label,
                        points: badge.points,
                        type: badge.type,
                        date: logDate,
                        note
                    });
                });

                sfx.play(badge.points > 0 ? 'positive' : 'negative');
                this.selectedBehaviorStudentIds = [];
                this.behaviorSelectMode = false;
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast(`تم رصد "${badge.label}" بنجاح`, badge.points > 0 ? 'success' : 'info');
            },

            deleteBehaviorLog(logId) {
                const cls = this.getActiveClass();
                cls.behaviorLogs = (cls.behaviorLogs || []).filter(l => l.id !== logId);
                this.saveData();
                this.renderClassWorkspace();
                this.showToast('تم حذف سجل السلوك', 'info');
            },

            /* ==========================================
               TAB 4: QURAN CIRCLE TRACKING (المتابعة القرآنية - جزء عمّ وتبارك)
               ========================================== */
            openStudentQuranDetail(studentId) {
                this.openStudentFile(studentId);
            },

            renderQuranTab(cls, container) {
                // A selected student opens the individual follow-up page.
                if (this.activeQuranStudentId) {
                    const st = cls.students.find(s => s.id === this.activeQuranStudentId);
                    if (st) {
                        this.renderIndividualStudentQuranPage(cls, st, container);
                        return;
                    }
                    this.activeQuranStudentId = null;
                }

                const stats = cls.students.map(st => ({ st, q: this.getStudentQuranStats(cls, st.id) }));
                const totalSessions = stats.reduce((sum, row) => sum + row.q.logs.length, 0);
                const today = getTodayStr(0);
                const reciters = stats.filter(row => row.q.logs.some(l => l.date === today)).length;
                const classPct = stats.length ? Math.round(stats.reduce((sum, row) => sum + row.q.quranPct, 0) / stats.length) : 0;

                container.innerHTML = `
                    <div class="space-y-5 animate-pop">
                        <div class="bg-gradient-to-l from-teal-700 to-emerald-600 rounded-2xl p-5 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div class="flex items-center gap-3.5">
                                <div class="w-12 h-12 rounded-2xl bg-black/10 flex items-center justify-center text-2xl shrink-0">
                                    <i class="fa-solid fa-book-quran"></i>
                                </div>
                                <div>
                                    <h3 class="text-lg sm:text-xl font-extrabold">متابعة القرآن الكريم</h3>
                                    <p class="text-xs sm:text-sm text-white/85 mt-0.5">اختر طالبًا لفتح صفحته وتسجيل الحفظ والمراجعة في أي سورة من السور الـ114</p>
                                </div>
                            </div>
                            <div class="grid grid-cols-3 gap-2 text-center shrink-0">
                                <div class="bg-black/15 rounded-xl px-3 py-2"><div class="text-lg font-extrabold">${reciters}/${stats.length}</div><div class="text-[10px] text-white/80">سمّعوا اليوم</div></div>
                                <div class="bg-black/15 rounded-xl px-3 py-2"><div class="text-lg font-extrabold">${totalSessions}</div><div class="text-[10px] text-white/80">جلسة تسميع</div></div>
                                <div class="bg-black/15 rounded-xl px-3 py-2"><div class="text-lg font-extrabold">${classPct}%</div><div class="text-[10px] text-white/80">متوسط الإنجاز</div></div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
                            ${stats.map(({ st, q }, idx) => {
                                const last = q.lastLog;
                                return `
                                    <div onclick="app.openStudentQuranDetail('${st.id}')" class="bg-white rounded-2xl p-4 border border-slate-200/90 hover:border-teal-400 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group">
                                        <div>
                                            <div class="flex items-center gap-3 mb-3">
                                                <div class="w-11 h-11 rounded-2xl ${st.avatarColor} text-white font-extrabold text-sm flex items-center justify-center shrink-0">${esc(this.getInitials(st.name))}</div>
                                                <div class="min-w-0 flex-1">
                                                    <h4 class="font-extrabold text-slate-900 text-sm sm:text-base truncate">${idx + 1}. ${esc(st.name)}</h4>
                                                    <span class="text-[11px] text-slate-500">${q.newLogsCount} حفظ • ${q.revLogsCount} مراجعة</span>
                                                </div>
                                                <div class="text-left shrink-0">
                                                    <div class="text-base font-extrabold text-teal-700">${q.quranPct}%</div>
                                                    <div class="text-[10px] text-slate-500">${q.totalCompleted}/114 سورة</div>
                                                </div>
                                            </div>
                                            <div class="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-3">
                                                <div class="bar-fill bg-gradient-to-l from-teal-600 to-emerald-500 h-full rounded-full" style="width: ${q.quranPct}%"></div>
                                            </div>
                                            <div class="grid grid-cols-2 gap-2 text-[11px] font-bold">
                                                <div class="bg-slate-50 rounded-lg px-2 py-1.5 flex justify-between"><span class="text-slate-500">جزء عمّ</span><span class="text-teal-700">${q.ammaCompleted}/${q.ammaTotal}</span></div>
                                                <div class="bg-slate-50 rounded-lg px-2 py-1.5 flex justify-between"><span class="text-slate-500">جزء تبارك</span><span class="text-teal-700">${q.tabarakCompleted}/${q.tabarakTotal}</span></div>
                                            </div>
                                            <div class="mt-3 text-xs">
                                                ${last ? `
                                                    <div class="flex items-center justify-between gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                                                        <span class="truncate"><span class="font-extrabold ${last.sessionType === 'new' ? 'text-emerald-700' : 'text-indigo-700'}">${last.sessionType === 'new' ? 'حفظ:' : 'مراجعة:'}</span>
                                                        <span class="font-bold text-slate-800"> ${esc(last.surahName)} (${last.fromAyah}-${last.toAyah})</span></span>
                                                        <span class="text-[10px] font-extrabold text-emerald-700 shrink-0">${esc(last.rating)}</span>
                                                    </div>
                                                ` : '<div class="text-slate-500 text-center py-2 bg-slate-50 rounded-xl">لم يُسجَّل تسميع بعد</div>'}
                                            </div>
                                        </div>
                                        <div class="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100" onclick="event.stopPropagation()">
                                            <button onclick="app.openStudentQuranDetail('${st.id}'); setTimeout(() => document.getElementById('newMemFormBox')?.scrollIntoView({behavior:'smooth'}), 120);" class="py-1.5 px-2 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center justify-center gap-1">
                                                <i class="fa-solid fa-plus-circle"></i><span>حفظ جديد</span>
                                            </button>
                                            <button onclick="app.openStudentQuranDetail('${st.id}'); setTimeout(() => document.getElementById('revMemFormBox')?.scrollIntoView({behavior:'smooth'}), 120);" class="py-1.5 px-2 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center gap-1">
                                                <i class="fa-solid fa-rotate"></i><span>مراجعة</span>
                                            </button>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
            },

            surahOptionsHtml(selectedName) {
                const groups = [];
                ALL_SURAHS.forEach(s => {
                    if (!groups[s.juzFrom]) groups[s.juzFrom] = [];
                    groups[s.juzFrom].push(s);
                });
                return groups.map((list, juz) => list && `
                    <optgroup label="الجزء ${juz}">
                        ${list.map(s => `<option value="${esc(s.name)}" data-ayahs="${s.ayahs}" ${s.name === selectedName ? 'selected' : ''}>${s.num}. ${esc(s.name)} (${s.ayahs} آية)</option>`).join('')}
                    </optgroup>
                `).join('');
            },

            quranFormHtml(st, rec, isNew) {
                const prefix = isNew ? 'qNew' : 'qRev';
                const planSurah = isNew ? rec.nextPlan?.newSurah : rec.nextPlan?.revSurah;
                const from = (isNew ? rec.nextPlan?.newFrom : rec.nextPlan?.revFrom) || 1;
                const to = (isNew ? rec.nextPlan?.newTo : rec.nextPlan?.revTo) || 1;
                const max = surahByName(planSurah)?.ayahs || 286;
                const tone = isNew
                    ? { box: 'border-emerald-200', head: 'border-emerald-100', icon: 'bg-emerald-600', btn: 'bg-emerald-600 hover:bg-emerald-700', text: 'text-emerald-700', chip: 'bg-emerald-100 text-emerald-800' }
                    : { box: 'border-indigo-200', head: 'border-indigo-100', icon: 'bg-indigo-600', btn: 'bg-indigo-600 hover:bg-indigo-700', text: 'text-indigo-700', chip: 'bg-indigo-100 text-indigo-800' };
                const field = 'w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold';

                return `
                    <div id="${isNew ? 'newMemFormBox' : 'revMemFormBox'}" class="bg-white rounded-2xl border-2 ${tone.box} p-5 shadow-sm space-y-4">
                        <div class="rec-banner ${isNew ? 'rec-banner-new' : 'rec-banner-revision'} flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2.5">
                                <div class="w-9 h-9 rounded-xl ${tone.icon} text-white flex items-center justify-center">
                                    <i class="fa-solid ${isNew ? 'fa-seedling' : 'fa-rotate'}"></i>
                                </div>
                                <div>
                                    <h3 class="font-extrabold text-slate-900 text-sm sm:text-base">${isNew ? 'تسميع الحفظ الجديد' : 'تسميع المراجعة'}</h3>
                                    <p class="text-[11px] text-slate-500">${isNew ? 'الخطة تتقدم تلقائيًا بعد كل جلسة' : 'مراجعة المحفوظ وتثبيته'}</p>
                                </div>
                            </div>
                            <span class="text-[11px] font-bold ${tone.chip} px-2.5 py-1 rounded-full">التالي: ${esc(planSurah || '')}</span>
                        </div>

                        <form onsubmit="event.preventDefault(); app.saveQuranSession('${st.id}', '${isNew ? 'new' : 'revision'}');" class="space-y-3">
                            <div>
                                <label for="${prefix}Surah" class="block text-xs font-bold text-slate-700 mb-1">السورة</label>
                                <select id="${prefix}Surah" onchange="app.onQuranSurahSelectChange('${prefix}Surah', '${prefix}ToAyah')" class="${field}">
                                    ${this.surahOptionsHtml(planSurah)}
                                </select>
                            </div>
                            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                                <div>
                                    <label for="${prefix}FromAyah" class="block text-xs font-bold text-slate-700 mb-1">من الآية</label>
                                    <input type="number" id="${prefix}FromAyah" min="1" max="${max}" value="${from}" required class="${field} text-center">
                                </div>
                                <div>
                                    <label for="${prefix}ToAyah" class="block text-xs font-bold text-slate-700 mb-1">إلى الآية</label>
                                    <input type="number" id="${prefix}ToAyah" min="1" max="${max}" value="${to}" required class="${field} text-center">
                                </div>
                                <div class="col-span-2 sm:col-span-1">
                                    <label for="${prefix}Errors" class="block text-xs font-bold text-slate-700 mb-1">الأخطاء</label>
                                    <input type="number" id="${prefix}Errors" min="0" max="200" value="0" class="${field} text-center">
                                </div>
                            </div>
                            <div>
                                <label for="${prefix}Rating" class="block text-xs font-bold text-slate-700 mb-1">التقدير</label>
                                <select id="${prefix}Rating" class="${field} ${tone.text}">
                                    <option value="ممتاز متقن">ممتاز متقن</option>
                                    <option value="جيد جداً">جيد جدًا</option>
                                    <option value="جيد">جيد</option>
                                    <option value="يحتاج إعادة">يحتاج إعادة</option>
                                </select>
                            </div>
                            <input type="text" id="${prefix}Notes" placeholder="${isNew ? 'ملاحظات التجويد والحفظ (اختياري)' : 'ملاحظات المراجعة (اختياري)'}" class="${field} font-normal">
                            <label class="flex items-center gap-2 text-xs font-bold ${tone.text} cursor-pointer">
                                <input type="checkbox" id="${isNew ? 'qNewMarkCompleted' : 'qRevMarkMastered'}" ${isNew ? '' : 'checked'} class="rounded">
                                <span>${isNew ? 'أتمّ الطالب حفظ السورة كاملة' : 'ترقية السورة إلى «متقن»'}</span>
                            </label>
                            <button type="submit" class="w-full py-2.5 rounded-xl ${tone.btn} text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2">
                                <i class="fa-solid fa-check"></i>
                                <span>${isNew ? 'حفظ جلسة الحفظ' : 'حفظ جلسة المراجعة'}</span>
                            </button>
                        </form>
                    </div>
                `;
            },

            renderIndividualStudentQuranPage(cls, st, container) {
                const rec = this.ensureStudentQuranRecord(cls, st.id);
                const qStats = this.getStudentQuranStats(cls, st.id);
                const query = this.quranSurahSearch.trim();
                const juz = this.activeQuranJuz;
                let surahList = juz === 'all' ? ALL_SURAHS : surahsOfJuz(juz);
                if (query) surahList = ALL_SURAHS.filter(s => s.name.includes(query) || String(s.num) === query);

                const statusStyles = {
                    not_started: { label: 'لم يبدأ', cls: 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300', dot: 'bg-slate-300' },
                    in_progress: { label: 'جاري الحفظ', cls: 'bg-amber-50 text-amber-900 border-amber-300 ring-1 ring-amber-200', dot: 'bg-amber-500' },
                    memorized: { label: 'محفوظ', cls: 'bg-emerald-50 text-emerald-900 border-emerald-300', dot: 'bg-emerald-500' },
                    mastered: { label: 'متقن', cls: 'bg-teal-600 !text-white border-teal-700 shadow-sm', dot: 'bg-white' }
                };

                const filteredLogs = (rec.logs || []).filter(l => this.quranLogFilter === 'all' || l.sessionType === this.quranLogFilter);
                const circumference = 2 * Math.PI * 34;
                const juzTitle = query ? `نتائج البحث (${surahList.length})` : (juz === 'all' ? 'القرآن كاملًا' : `الجزء ${juz}`);

                container.innerHTML = `
                    <div class="space-y-6 animate-pop">
                        <div class="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div class="flex items-center gap-3.5 min-w-0">
                                <button onclick="app.closeStudentFile();" aria-label="رجوع إلى الحلقة" class="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                                    <i class="fa-solid fa-arrow-right"></i>
                                </button>
                                <div class="w-12 h-12 rounded-2xl ${st.avatarColor} text-white font-extrabold flex items-center justify-center shrink-0">${esc(this.getInitials(st.name))}</div>
                                <div class="min-w-0">
                                    <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 truncate">${esc(st.name)}</h2>
                                    <select aria-label="الانتقال إلى طالب آخر" onchange="app.openStudentQuranDetail(this.value)" class="mt-1 max-w-full bg-slate-100 text-slate-700 font-bold text-xs rounded-lg px-2 py-1 border border-slate-200">
                                        ${cls.students.map(s => `<option value="${s.id}" ${s.id === st.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                                    </select>
                                </div>
                            </div>
                            <div class="flex items-center gap-4 self-center lg:self-auto">
                                <div class="relative w-20 h-20 shrink-0">
                                    <svg viewBox="0 0 80 80" class="w-20 h-20 -rotate-90" role="img" aria-label="الإنجاز ${qStats.quranPct}%">
                                        <circle cx="40" cy="40" r="34" fill="none" stroke="rgb(var(--bg-slate-200))" stroke-width="7"></circle>
                                        <circle class="ring-progress" cx="40" cy="40" r="34" fill="none" stroke="rgb(var(--bg-teal-600))" stroke-width="7" stroke-linecap="round" stroke-dasharray="${circumference}" stroke-dashoffset="${circumference * (1 - qStats.quranPct / 100)}"></circle>
                                    </svg>
                                    <div class="absolute inset-0 flex items-center justify-center font-extrabold text-sm text-teal-700">${qStats.quranPct}%</div>
                                </div>
                                <div class="grid grid-cols-2 gap-x-5 gap-y-1 text-xs">
                                    <span class="text-slate-500">السور</span><strong class="text-slate-900">${qStats.totalCompleted} / 114</strong>
                                    <span class="text-slate-500">الآيات</span><strong class="text-slate-900">${qStats.memorizedAyahs} / ${TOTAL_AYAHS}</strong>
                                    <span class="text-slate-500">متقن</span><strong class="text-slate-900">${qStats.masteredCount} سورة</strong>
                                    <span class="text-slate-500">الأجزاء التامة</span><strong class="text-slate-900">${qStats.fullJuzCount} / 30</strong>
                                </div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            ${this.quranFormHtml(st, rec, true)}
                            ${this.quranFormHtml(st, rec, false)}
                        </div>

                        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                    <h3 class="font-extrabold text-slate-900 text-base flex items-center gap-2">
                                        <i class="fa-solid fa-map text-teal-600"></i><span>خريطة القرآن الكريم</span>
                                    </h3>
                                    <p class="text-xs text-slate-500 mt-0.5">اختر جزءًا، ثم اضغط على السورة لتغيير حالتها: لم يبدأ، جاري الحفظ، محفوظ، متقن</p>
                                </div>
                                <div class="relative sm:w-56">
                                    <i class="fa-solid fa-magnifying-glass absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                                    <input id="quranSurahSearchInput" type="text" value="${esc(this.quranSurahSearch)}" oninput="app.onQuranSurahSearch(this.value)" placeholder="ابحث باسم السورة أو رقمها" class="w-full pr-8 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
                                </div>
                            </div>

                            <div class="grid grid-cols-6 sm:grid-cols-10 lg:grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5" role="group" aria-label="أجزاء القرآن">
                                ${Array.from({ length: 30 }, (_, i) => {
                                    const num = 30 - i;
                                    const pct = qStats.juzProgress[num];
                                    const active = !query && juz === num;
                                    return `
                                        <button onclick="app.setQuranJuz(${num})" title="الجزء ${num}: ${pct}%" aria-label="الجزء ${num}، الإنجاز ${pct}%" class="juz-tile h-10 rounded-lg border text-xs font-extrabold ${active ? 'border-indigo-600 ring-2 ring-indigo-300 text-indigo-800' : 'border-slate-200 text-slate-700 bg-slate-50'}">
                                            <span class="fill" style="height: ${pct}%"></span>${num}
                                        </button>
                                    `;
                                }).join('')}
                            </div>

                            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div class="flex flex-wrap items-center gap-1.5">
                                    <span class="font-extrabold text-slate-800 ml-1">${esc(juzTitle)}</span>
                                    <button onclick="app.setQuranJuz('all')" class="px-3 py-1 rounded-lg font-bold ${juz === 'all' && !query ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}">الكل</button>
                                    <button onclick="app.setQuranJuz(30)" class="px-3 py-1 rounded-lg font-bold bg-slate-100 text-slate-700">عمّ ${qStats.ammaCompleted}/${qStats.ammaTotal}</button>
                                    <button onclick="app.setQuranJuz(29)" class="px-3 py-1 rounded-lg font-bold bg-slate-100 text-slate-700">تبارك ${qStats.tabarakCompleted}/${qStats.tabarakTotal}</button>
                                </div>
                                ${!query && juz !== 'all' ? `
                                    <button onclick="app.markAllJuzStatus('${st.id}', ${juz}, 'memorized')" class="font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 px-3 py-1 rounded-lg border border-teal-200">تعليم سور الجزء كمحفوظة</button>
                                ` : ''}
                            </div>

                            <div class="flex flex-wrap items-center gap-3 text-[11px] font-bold text-slate-500">
                                ${Object.values(statusStyles).map(s => `<span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full ${s.dot === 'bg-white' ? 'bg-teal-600' : s.dot}"></span>${s.label}</span>`).join('')}
                            </div>

                            ${surahList.length === 0 ? '<p class="text-center text-sm text-slate-500 py-6">لا توجد سورة بهذا الاسم</p>' : `
                                <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
                                    ${surahList.map(surah => {
                                        const stCfg = statusStyles[rec.surahStatus[surah.num]] || statusStyles.not_started;
                                        return `
                                            <div onclick="app.cycleSurahStatus('${st.id}', ${surah.num})" aria-label="سورة ${esc(surah.name)}: ${stCfg.label}" class="p-2.5 rounded-xl border ${stCfg.cls} cursor-pointer transition-all select-none flex flex-col justify-between">
                                                <div class="flex items-center justify-between text-[10px] opacity-80">
                                                    <span class="font-bold">${surah.num}</span>
                                                    <span>${surah.ayahs} آية</span>
                                                </div>
                                                <div class="font-extrabold text-sm my-1 truncate">${esc(surah.name)}</div>
                                                <div class="flex items-center gap-1 text-[10px] font-bold">
                                                    <span class="w-2 h-2 rounded-full ${stCfg.dot}"></span><span>${stCfg.label}</span>
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            `}
                        </div>

                        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <h3 class="font-extrabold text-slate-900 text-base flex items-center gap-2">
                                    <i class="fa-solid fa-clock-rotate-left text-indigo-600"></i>
                                    <span>سجل التسميع (${rec.logs.length})</span>
                                </h3>
                                <div class="flex items-center gap-1.5">
                                    ${[['all', 'الكل'], ['new', 'الحفظ'], ['revision', 'المراجعة']].map(([key, label]) => `
                                        <button onclick="app.quranLogFilter = '${key}'; app.renderClassWorkspace();" class="px-3 py-1 rounded-lg text-xs font-bold ${this.quranLogFilter === key ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}">${label}</button>
                                    `).join('')}
                                </div>
                            </div>
                            ${filteredLogs.length === 0 ? '<p class="text-center text-sm text-slate-500 py-6">لا توجد جلسات مسجلة</p>' : `
                                <div class="space-y-2">
                                    ${filteredLogs.map(log => `
                                        <div class="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                                            <div class="min-w-0">
                                                <div class="text-sm font-extrabold text-slate-800">
                                                    <span class="${log.sessionType === 'new' ? 'text-emerald-700' : 'text-indigo-700'}">${quranTypeLabel(log)}:</span>
                                                    ${esc(log.surahName)} (${log.fromAyah}-${log.toAyah})
                                                </div>
                                                <div class="text-[11px] text-slate-500 mt-0.5">${fmtDate(log.date)}${log.time ? ` • ${log.time}` : ''} • ${esc(log.rating)} • ${log.errors} أخطاء${log.source === 'mushaf' ? ' • من المصحف' : ''}</div>
                                                ${surahByName(log.surahName) ? `<button onclick="app.viewRecitation('${st.id}', '${log.id}')" class="mt-1 text-[11px] font-bold text-indigo-700 underline">عرض في المصحف</button>` : ''}
                                                ${log.tajweedNotes ? `<div class="text-xs text-slate-600 mt-1">${esc(log.tajweedNotes)}</div>` : ''}
                                            </div>
                                            <button onclick="app.deleteQuranLog('${st.id}', '${log.id}')" title="حذف الجلسة" class="text-slate-400 hover:text-rose-600 p-1 shrink-0"><i class="fa-solid fa-trash-can text-xs"></i></button>
                                        </div>
                                    `).join('')}
                                </div>
                            `}
                        </div>
                    </div>
                `;
            },

            setQuranJuz(juz) {
                this.activeQuranJuz = juz;
                this.quranSurahSearch = '';
                this.renderClassWorkspace();
            },

            onQuranSurahSearch(value) {
                this.quranSurahSearch = value;
                this.renderClassWorkspace();
                const input = document.getElementById('quranSurahSearchInput');
                input?.focus();
                input?.setSelectionRange(value.length, value.length);
            },

            onQuranSurahSelectChange(selectId, toInputId) {
                const sel = document.getElementById(selectId);
                const toInp = document.getElementById(toInputId);
                const fromInp = document.getElementById(toInputId.replace('ToAyah', 'FromAyah'));
                if (!sel || !toInp) return;
                const maxAyahs = sel.options[sel.selectedIndex]?.getAttribute('data-ayahs');
                if (maxAyahs) {
                    toInp.value = maxAyahs;
                    toInp.max = maxAyahs;
                    if (fromInp) {
                        fromInp.value = 1;
                        fromInp.max = maxAyahs;
                    }
                }
            },

            /** Surah that follows in the student's direction. Most circles memorize from An-Nas upwards. */
            findNextSurah(rec, surah, wanted) {
                const list = ALL_SURAHS;
                const idx = list.indexOf(surah);
                const isDone = s => ['memorized', 'mastered'].includes(rec.surahStatus[s?.num]);
                const forward = isDone(list[idx - 1]) && !isDone(list[idx + 1]);
                const step = forward ? 1 : -1;
                for (const direction of [step, -step]) {
                    for (let i = idx + direction; i >= 0 && i < list.length; i += direction) {
                        if (wanted(list[i])) return list[i];
                    }
                }
                return surah;
            },

            /** The session after this one: continue the surah, or move on when it is finished. */
            planNextSession(rec, surah, fromAyah, toAyah, isNew) {
                const size = toAyah - fromAyah + 1;
                if (toAyah < surah.ayahs) {
                    return { surah, from: toAyah + 1, to: Math.min(surah.ayahs, toAyah + size) };
                }
                const isDone = s => ['memorized', 'mastered'].includes(rec.surahStatus[s.num]);
                const next = this.findNextSurah(rec, surah, s => (isNew ? !isDone(s) : isDone(s)));
                return { surah: next, from: 1, to: Math.min(next.ayahs, size) };
            },

            cycleSurahStatus(studentId, surahNum) {
                const cls = this.getActiveClass();
                const rec = this.ensureStudentQuranRecord(cls, studentId);
                const order = ['not_started', 'in_progress', 'memorized', 'mastered'];
                const curr = rec.surahStatus[surahNum] || 'not_started';
                const next = order[(order.indexOf(curr) + 1) % order.length];
                rec.surahStatus[surahNum] = next;
                sfx.play('click');
                this.saveData();
                this.renderClassWorkspace();
            },

            markAllJuzStatus(studentId, juzKey, status) {
                const cls = this.getActiveClass();
                const rec = this.ensureStudentQuranRecord(cls, studentId);
                const list = surahsOfJuz(juzKey);
                list.forEach(s => {
                    rec.surahStatus[s.num] = status;
                });
                sfx.play('positive');
                this.saveData();
                this.renderClassWorkspace();
                this.showToast('تم تحديث حالة جميع سور الجزء بنجاح');
            },

            saveQuranSession(studentId, sessionType) {
                const cls = this.getActiveClass();
                const rec = this.ensureStudentQuranRecord(cls, studentId);
                const isNew = sessionType === 'new';

                const surahName = document.getElementById(isNew ? 'qNewSurah' : 'qRevSurah').value;
                const fromAyah = Number(document.getElementById(isNew ? 'qNewFromAyah' : 'qRevFromAyah').value) || 1;
                const toAyah = Number(document.getElementById(isNew ? 'qNewToAyah' : 'qRevToAyah').value) || 1;
                const rating = document.getElementById(isNew ? 'qNewRating' : 'qRevRating').value;
                const errors = Number(document.getElementById(isNew ? 'qNewErrors' : 'qRevErrors').value) || 0;
                const tajweedNotes = document.getElementById(isNew ? 'qNewNotes' : 'qRevNotes').value.trim();

                const foundSurah = surahByName(surahName);

                if (!foundSurah) {
                    this.showToast('اختر سورة من القائمة', 'error');
                    return;
                }
                if (fromAyah < 1 || toAyah > foundSurah.ayahs || fromAyah > toAyah) {
                    this.showToast(`آيات سورة ${surahName} من 1 إلى ${foundSurah.ayahs}، ويجب ألا تتجاوز بداية المقطع نهايته`, 'error');
                    return;
                }
                const repeat = rating === 'يحتاج إعادة';

                if (isNew) {
                    const markDone = document.getElementById('qNewMarkCompleted')?.checked;
                    if (markDone && foundSurah) {
                        rec.surahStatus[foundSurah.num] = rating === 'ممتاز متقن' ? 'mastered' : 'memorized';
                    }
                    const plan = repeat
                        ? { surah: foundSurah, from: fromAyah, to: toAyah }
                        : this.planNextSession(rec, foundSurah, fromAyah, toAyah, true);
                    rec.nextPlan.newSurah = plan.surah.name;
                    rec.nextPlan.newFrom = plan.from;
                    rec.nextPlan.newTo = plan.to;
                } else {
                    const markMastered = document.getElementById('qRevMarkMastered')?.checked;
                    if (markMastered && foundSurah) {
                        rec.surahStatus[foundSurah.num] = 'mastered';
                    }
                    const plan = repeat
                        ? { surah: foundSurah, from: fromAyah, to: toAyah }
                        : this.planNextSession(rec, foundSurah, fromAyah, toAyah, false);
                    rec.nextPlan.revSurah = plan.surah.name;
                    rec.nextPlan.revFrom = plan.from;
                    rec.nextPlan.revTo = plan.to;
                }

                rec.logs.unshift({
                    id: 'qlog_' + Date.now(),
                    date: getTodayStr(0),
                    sessionType,
                    surahName,
                    fromAyah,
                    toAyah,
                    errors,
                    tajweedNotes,
                    rating
                });

                sfx.play('positive');
                this.saveData();
                this.renderClassWorkspace();
                this.showToast(`تم تسجيل ${isNew ? 'الحفظ الجديد' : 'المراجعة'} لسورة ${surahName} بنجاح`);
            },

            deleteQuranLog(studentId, logId) {
                const cls = this.getActiveClass();
                const rec = this.ensureStudentQuranRecord(cls, studentId);
                rec.logs = rec.logs.filter(l => l.id !== logId);
                this.saveData();
                this.renderClassWorkspace();
                this.showToast('تم حذف سجل الجلسة', 'info');
            },

            /* ==========================================
               TAB 5: GRADEBOOK (سجل الدرجات والاختبارات)
               ========================================== */
            gradeSumHtml(stats) {
                if (stats.pct === null) return '<span class="text-slate-400">—</span>';
                const partial = stats.gradedCount < stats.totalAssessments
                    ? `<div class="text-[10px] font-normal text-slate-400">رُصد ${stats.gradedCount} من ${stats.totalAssessments}</div>`
                    : '';
                return `${stats.earned} <span class="text-xs font-normal text-slate-400">/ ${stats.totalMax}</span>${partial}`;
            },

            gradeBadgeHtml(stats) {
                const text = stats.pct === null ? stats.label : `${stats.pct}% • ${stats.label}`;
                return `<span class="px-2.5 py-1 rounded-full text-xs font-bold ${stats.badgeClass}">${esc(text)}</span>`;
            },

            /** Updates only this student's cells, so the teacher can keep typing with Tab. */
            updateStudentScore(studentId, assessmentId, input, maxScore) {
                const cls = this.getActiveClass();
                if (!cls.grades) cls.grades = {};
                if (!cls.grades[studentId]) cls.grades[studentId] = {};

                const rawValue = String(input.value).trim();
                if (rawValue === '') {
                    delete cls.grades[studentId][assessmentId];
                } else {
                    let num = parseFloat(rawValue);
                    if (Number.isNaN(num) || num < 0) num = 0;
                    if (num > maxScore) {
                        num = maxScore;
                        this.showToast(`الدرجة العظمى لهذا التقييم هي ${maxScore}`, 'info');
                    }
                    cls.grades[studentId][assessmentId] = num;
                    input.value = num;
                }

                this.saveData();
                const stats = this.getStudentGradeStats(cls, studentId);
                document.getElementById(`grade_sum_${studentId}`).innerHTML = this.gradeSumHtml(stats);
                document.getElementById(`grade_pct_${studentId}`).innerHTML = this.gradeBadgeHtml(stats);
            },

            confirmDeleteAssessment(assId) {
                const cls = this.getActiveClass();
                const ass = cls.assessments.find(a => a.id === assId);
                if (!ass) return;
                this.openModal('حذف عمود التقييم', `
                    <div class="space-y-4">
                        <p class="text-sm text-slate-600">هل تريد حذف <strong>"${esc(ass.title)}"</strong> ودرجات جميع الطلاب فيه؟</p>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">إلغاء</button>
                            <button onclick="app.deleteAssessment('${assId}')" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">نعم، احذف العمود</button>
                        </div>
                    </div>
                `);
            },

            deleteAssessment(assId) {
                const cls = this.getActiveClass();
                cls.assessments = cls.assessments.filter(a => a.id !== assId);
                Object.values(cls.grades || {}).forEach(row => delete row[assId]);
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast('تم حذف عمود التقييم', 'info');
            },

            /* ==========================================
               TAB 6: INTERACTIVE SEATING CHART (خريطة الجلوس)
               ========================================== */
            startSeatSwap(studentId) {
                sfx.play('click');
                if (this.selectedSwapStudentId === studentId) {
                    this.selectedSwapStudentId = null;
                } else {
                    this.selectedSwapStudentId = studentId;
                }
                this.renderClassWorkspace();
            },

            moveStudentToDesk(targetDeskIdx) {
                const cls = this.getActiveClass();
                const sourceSt = cls.students.find(s => s.id === this.selectedSwapStudentId);
                if (!sourceSt) return;

                const targetSt = cls.students.find(s => s.seatIndex === targetDeskIdx);
                const oldDeskIdx = sourceSt.seatIndex;

                sourceSt.seatIndex = targetDeskIdx;
                if (targetSt && targetSt.id !== sourceSt.id) {
                    targetSt.seatIndex = oldDeskIdx;
                }

                this.selectedSwapStudentId = null;
                sfx.play('positive');
                this.saveData();
                this.renderClassWorkspace();
                this.showToast('تم تحديث مكان جلوس الطالب');
            },

            randomizeSeating() {
                const cls = this.getActiveClass();
                const indices = Array.from({ length: Math.max(15, cls.students.length) }, (_, i) => i);
                for (let i = indices.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [indices[i], indices[j]] = [indices[j], indices[i]];
                }
                cls.students.forEach((st, idx) => {
                    st.seatIndex = indices[idx];
                });
                sfx.play('positive');
                this.saveData();
                this.renderClassWorkspace();
                this.showToast('تم توزيع الطلاب عشوائياً على المقاعد');
            },

            resetSeatingOrder() {
                const cls = this.getActiveClass();
                [...cls.students].sort((x, y) => x.name.localeCompare(y.name, 'ar')).forEach((st, idx) => {
                    st.seatIndex = idx;
                });
                this.saveData();
                this.renderClassWorkspace();
                this.showToast('تم ترتيب المقاعد أبجديًا');
            },

            /* ==========================================
               TAB 7: REPORTS & EXPORT (التقارير والتصدير)
               ========================================== */
            renderReportsTab(cls, container) {
                const attRate = this.getClassAttendanceRate(cls);
                const avgGrade = this.getClassAverageGrade(cls);

                container.innerHTML = `
                    <div class="space-y-6 animate-pop">
                        <!-- Export & Print Actions Bar -->
                        <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
                            <div>
                                <h3 class="font-extrabold text-slate-800 text-sm sm:text-base flex items-center gap-2">
                                    <i class="fa-solid fa-file-export text-indigo-600"></i>
                                    <span>التقارير الشاملة وتصدير البيانات</span>
                                </h3>
                                <p class="text-xs text-slate-500">تصدير كشوفات الحلقة بصيغة Excel (CSV يدعم العربية) أو طباعة تقرير رسمي</p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <button onclick="app.exportClassCSV()" class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors">
                                    <i class="fa-solid fa-file-excel"></i>
                                    <span>تصدير لملف Excel (CSV)</span>
                                </button>
                                <button onclick="window.print()" class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors">
                                    <i class="fa-solid fa-print"></i>
                                    <span>طباعة التقرير / PDF</span>
                                </button>
                            </div>
                        </div>

                        <!-- Printable Report Sheet -->
                        <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
                            <!-- Report Official Header -->
                            <div class="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                    <div class="text-xs font-bold text-indigo-600">تقرير أداء الحلقة الشامل — متابِع الحِفظ</div>
                                    <h2 class="circle-name text-xl font-extrabold text-slate-900 mt-0.5">${esc(cls.name)} — ${esc(cls.subject)}</h2>
                                    <p class="text-xs text-slate-500">${esc(cls.room)} | تاريخ التقرير: ${getTodayStr(0)}</p>
                                </div>
                                <div class="flex items-center gap-4 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 text-center">
                                    <div>
                                        <div class="text-[11px] text-slate-500">عدد الطلاب</div>
                                        <div class="font-extrabold text-base text-slate-800">${cls.students.length}</div>
                                    </div>
                                    <div class="border-r border-slate-200 pr-4">
                                        <div class="text-[11px] text-slate-500">متوسط الحضور</div>
                                        <div class="font-extrabold text-base text-emerald-600">${fmtPct(attRate)}</div>
                                    </div>
                                    <div class="border-r border-slate-200 pr-4">
                                        <div class="text-[11px] text-slate-500">متوسط الدرجات</div>
                                        <div class="font-extrabold text-base text-indigo-600">${fmtPct(avgGrade)}</div>
                                    </div>
                                </div>
                            </div>

                            <!-- Comprehensive Summary Table -->
                            <div class="overflow-x-auto">
                                <table class="w-full text-right border-collapse text-xs sm:text-sm">
                                    <thead>
                                        <tr class="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                                            <th class="py-3 px-3">#</th>
                                            <th class="py-3 px-3">اسم الطالب</th>
                                            <th class="py-3 px-3 text-center">أيام الحضور</th>
                                            <th class="py-3 px-3 text-center">أيام الغياب</th>
                                            <th class="py-3 px-3 text-center">نسبة الحضور</th>
                                            <th class="py-3 px-3 text-center">صافي السلوك</th>
                                            <th class="py-3 px-3 text-center">سور جزء عمّ</th>
                                            <th class="py-3 px-3 text-center">سور جزء تبارك</th>
                                            <th class="py-3 px-3 text-center">القرآن كاملًا</th>
                                            <th class="py-3 px-3 text-center">مجموع الدرجات</th>
                                            <th class="py-3 px-3 text-center">النسبة والتقدير</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-slate-200">
                                        ${cls.students.map((st, i) => {
                                            const att = this.getStudentAttendanceStats(cls, st.id);
                                            const beh = this.getStudentBehaviorStats(cls, st.id);
                                            const grd = this.getStudentGradeStats(cls, st.id);
                                            const qur = this.getStudentQuranStats(cls, st.id);

                                            return `
                                                <tr class="hover:bg-slate-50">
                                                    <td class="py-2.5 px-3 font-bold text-slate-400">${i + 1}</td>
                                                    <td class="py-2.5 px-3 font-bold text-slate-900">${esc(st.name)}</td>
                                                    <td class="py-2.5 px-3 text-center text-emerald-700 font-bold">${att.present}</td>
                                                    <td class="py-2.5 px-3 text-center text-rose-600 font-bold">${att.absent}</td>
                                                    <td class="py-2.5 px-3 text-center font-extrabold">${fmtPct(att.rate)}</td>
                                                    <td class="py-2.5 px-3 text-center font-extrabold ${beh.net >= 0 ? 'text-emerald-600' : 'text-rose-600'}">
                                                        ${beh.net > 0 ? `+${beh.net}` : beh.net}
                                                    </td>
                                                    <td class="py-2.5 px-3 text-center font-bold text-teal-700">${qur.ammaCompleted} / ${qur.ammaTotal}</td>
                                                    <td class="py-2.5 px-3 text-center font-bold text-teal-700">${qur.tabarakCompleted} / ${qur.tabarakTotal}</td>
                                                    <td class="py-2.5 px-3 text-center font-bold text-teal-700">${qur.totalCompleted} / 114</td>
                                                    <td class="py-2.5 px-3 text-center font-bold">${grd.pct === null ? '—' : `${grd.earned} / ${grd.totalMax}`}</td>
                                                    <td class="py-2.5 px-3 text-center">
                                                        <span class="px-2 py-0.5 rounded-full text-xs font-bold ${grd.badgeClass}">
                                                            ${grd.pct === null ? grd.label : `${grd.pct}% (${grd.label})`}
                                                        </span>
                                                    </td>
                                                </tr>
                                            `;
                                        }).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                `;
            },

            exportClassCSV() {
                const cls = this.getActiveClass();
                if (!cls) return;

                const headers = [
                    'م',
                    'اسم الطالب',
                    'جوال ولي الأمر',
                    'مرات الحضور',
                    'مرات الغياب',
                    'مرات التأخر',
                    'مرات الاستئذان',
                    'نسبة الحضور %',
                    'نقاط السلوك الإيجابية',
                    'نقاط السلوك السلبية',
                    'صافي السلوك',
                    'سور جزء عم المحفوظة',
                    'سور جزء تبارك المحفوظة',
                    'السور المحفوظة من القرآن',
                    'الآيات المحفوظة',
                    ...cls.assessments.map(a => `${a.title} (${a.maxScore})`),
                    'مجموع الدرجات المرصودة',
                    'من أصل',
                    'النسبة المئوية %',
                    'التقدير العام'
                ].map(csvCell);

                const rows = cls.students.map((st, idx) => {
                    const att = this.getStudentAttendanceStats(cls, st.id);
                    const beh = this.getStudentBehaviorStats(cls, st.id);
                    const grd = this.getStudentGradeStats(cls, st.id);
                    const qur = this.getStudentQuranStats(cls, st.id);
                    const stGrades = (cls.grades || {})[st.id] || {};
                    const graded = grd.pct !== null;

                    return [
                        idx + 1,
                        csvCell(st.name),
                        csvPhone(st.guardianPhone),
                        att.present,
                        att.absent,
                        att.late,
                        att.excused,
                        att.rate === null ? '' : `${att.rate}%`,
                        beh.positive,
                        beh.negative,
                        beh.net,
                        csvCell(`${qur.ammaCompleted} من ${qur.ammaTotal}`),
                        csvCell(`${qur.tabarakCompleted} من ${qur.tabarakTotal}`),
                        csvCell(`${qur.totalCompleted} من 114`),
                        qur.memorizedAyahs,
                        ...cls.assessments.map(a => stGrades[a.id] ?? ''),
                        graded ? grd.earned : '',
                        graded ? grd.totalMax : '',
                        graded ? `${grd.pct}%` : '',
                        csvCell(grd.label)
                    ].join(',');
                });

                const csvContent = `\uFEFF${[headers.join(','), ...rows].join('\r\n')}`;
                this.downloadBlob(csvContent, 'text/csv;charset=utf-8;', `تقرير_${cls.name.replace(/[\s/\\:*?"<>|]+/g, '_')}_${getTodayStr(0)}.csv`);
                this.showToast('تم تحميل ملف Excel (CSV) بنجاح');
            },

            /* ==========================================
               MODALS: STUDENT PROFILE, ADD/EDIT CLASS & STUDENT, CLOUD & DEVICE EXPORT
               ========================================== */
            openModal(title, htmlContent) {
                if (document.getElementById('modalOverlay').classList.contains('hidden')) {
                    this.lastFocused = document.activeElement;
                }
                document.getElementById('modalTitle').textContent = title;
                document.getElementById('modalBody').innerHTML = htmlContent;
                const overlay = document.getElementById('modalOverlay');
                overlay.classList.remove('hidden');
                overlay.classList.add('flex');
                const box = document.getElementById('modalBox');
                box.setAttribute('tabindex', '-1');
                box.focus();
            },

            closeModal() {
                const overlay = document.getElementById('modalOverlay');
                overlay.classList.add('hidden');
                overlay.classList.remove('flex');
                if (this.lastFocused?.isConnected) this.lastFocused.focus();
                this.lastFocused = null;
            },

            openStudentProfileModal(studentId) {
                this.openStudentFile(studentId);
            },

            openStudentSummaryModal(studentId) {
                const cls = this.getActiveClass();
                const st = cls.students.find(s => s.id === studentId);
                if (!st) return;

                const att = this.getStudentAttendanceStats(cls, st.id);
                const beh = this.getStudentBehaviorStats(cls, st.id);
                const grd = this.getStudentGradeStats(cls, st.id);
                const qur = this.getStudentQuranStats(cls, st.id);

                this.openModal(`ملف الطالب الشامل: ${st.name}`, `
                    <div class="space-y-5">
                        <!-- Header Info -->
                        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                            <div class="flex items-center gap-3">
                                ${st.photo ? `<div class="student-photo-box round-photo">${this.photoHtml(st)}</div>` : `<div class="w-14 h-14 rounded-2xl ${st.avatarColor} text-white font-extrabold text-lg flex items-center justify-center">
                                    ${esc(this.getInitials(st.name))}
                                </div>`}
                                <div>
                                    <h4 class="font-extrabold text-slate-900 text-base">${esc(st.name)}</h4>
                                    <p class="text-xs text-slate-500">${esc(cls.name)} • ${esc(cls.subject)}</p>
                                    <p class="text-xs text-indigo-600 font-semibold mt-0.5"><i class="fa-solid fa-phone ml-1"></i>ولي الأمر: ${esc(st.guardianPhone || 'غير مسجل')}</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <button onclick="app.closeModal(); app.openStudentQuranDetail('${st.id}')" class="px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm">
                                    <i class="fa-solid fa-book-quran ml-1"></i> متابعة القرآن
                                </button>
                                <button onclick="app.closeModal(); app.openGiveBehaviorModal(['${st.id}'])" class="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-sm">
                                    <i class="fa-solid fa-star ml-1"></i> منح نقاط
                                </button>
                            </div>
                        </div>

                        <!-- 4 Pillars Summary -->
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                            <div class="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                                <div class="text-xs text-emerald-800 font-bold">نسبة الحضور</div>
                                <div class="text-xl font-extrabold text-emerald-700 mt-0.5">${fmtPct(att.rate)}</div>
                                <div class="text-[10px] text-emerald-600">حاضر: ${att.present} | غائب: ${att.absent}</div>
                            </div>
                            <div class="p-3 rounded-2xl bg-amber-50 border border-amber-200">
                                <div class="text-xs text-amber-800 font-bold">صافي السلوك</div>
                                <div class="text-xl font-extrabold text-amber-700 mt-0.5">${beh.net > 0 ? `+${beh.net}` : beh.net}</div>
                                <div class="text-[10px] text-amber-700">+${beh.positive} إيجابي | -${beh.negative} سلبي</div>
                            </div>
                            <div class="p-3 rounded-2xl bg-indigo-50 border border-indigo-200">
                                <div class="text-xs text-indigo-800 font-bold">معدل الدرجات</div>
                                <div class="text-xl font-extrabold text-indigo-700 mt-0.5">${fmtPct(grd.pct)}</div>
                                <div class="text-[10px] text-indigo-600">${grd.pct === null ? grd.label : `${grd.earned} من ${grd.totalMax}`}</div>
                            </div>
                            <div class="p-3 rounded-2xl bg-teal-50 border border-teal-200">
                                <div class="text-xs text-teal-800 font-bold">القرآن: ${qur.totalCompleted}/114</div>
                                <div class="text-xl font-extrabold text-teal-700 mt-0.5">${qur.ammaCompleted}/${qur.ammaTotal}</div>
                                <div class="text-[10px] text-teal-600">تبارك: ${qur.tabarakCompleted}/${qur.tabarakTotal}</div>
                            </div>
                        </div>

                        <!-- Grades Breakdown -->
                        <div>
                            <h5 class="text-xs font-extrabold text-slate-700 mb-2">تفصيل درجات التقييمات:</h5>
                            <div class="grid grid-cols-2 gap-2">
                                ${cls.assessments.map(a => {
                                    const score = ((cls.grades || {})[st.id] || {})[a.id] ?? '-';
                                    return `
                                        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                                            <span class="font-semibold text-slate-700">${esc(a.title)}</span>
                                            <span class="font-extrabold text-indigo-600">${score} / ${a.maxScore}</span>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>

                        <!-- Recent Behavior Timeline -->
                        <div>
                            <h5 class="text-xs font-extrabold text-slate-700 mb-2">آخر ملاحظات السلوك والمشاركة (${beh.logs.length}):</h5>
                            ${beh.logs.length === 0 ? `<p class="text-xs text-slate-400">لا توجد سجلات سلوكية مسجلة</p>` : `
                                <div class="space-y-1.5 max-h-36 overflow-y-auto">
                                    ${beh.logs.slice().reverse().map(l => `
                                        <div class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                                            <div>
                                                <span class="font-bold ${l.points > 0 ? 'text-emerald-700' : 'text-rose-600'}">${esc(l.label)} (${l.points > 0 ? `+${l.points}` : l.points})</span>
                                                ${l.note ? `<span class="text-slate-500"> — ${esc(l.note)}</span>` : ''}
                                            </div>
                                            <span class="text-[10px] text-slate-400">${fmtDate(l.date)}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            `}
                        </div>
                    </div>
                `);
                document.getElementById('modalBody').insertAdjacentHTML('afterbegin', this.studentDetailsHtml(st));
            },

            homeStyleChoices() {
                return `
                            <div class="text-xs font-bold text-slate-700 pt-1">واجهة الدخول</div>
                            <div class="grid grid-cols-2 gap-2">
                                ${[['drawn', 'المرسوم'], ['antique', 'الأندلسي']].map(([style, label]) => `
                                    <button data-home-style="${style}" onclick="app.setHomeStyle('${style}')" aria-pressed="${this.homeStyle === style}" class="home-style-btn">${label}</button>
                                `).join('')}
                            </div>
                `;
            },

            displayModes() {
                return `
                            <div class="grid grid-cols-3 gap-2">
                                ${[['auto', 'تلقائي'], ['light', 'نهاري'], ['dark', 'ليلي']].map(([mode, label]) => `
                                    <button type="button" data-theme-choice="${mode}" onclick="app.setThemeMode('${mode}')" class="p-2 rounded-xl text-xs font-bold ${this.themeMode === mode ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}">${label}</button>
                                `).join('')}
                            </div>
                            <p class="text-[11px] text-slate-500">التلقائي: ليلي من السابعة مساءً حتى السادسة صباحًا.</p>
                `;
            },

            coverFields(existing) {
                return `
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1.5">خلفية الحلقة</label>
                            <div class="cover-grid" role="radiogroup">
                                ${[['', 'بدون'], ...Object.entries(CIRCLE_COVERS).map(([k, c]) => [k, c.label])].map(([key, label]) => `
                                    <label class="cover-choice">
                                        <input type="radio" name="clsCoverRadio" value="${key}" ${(existing?.cover || '') === key ? 'checked' : ''} class="sr-only">
                                        <span class="cover-thumb ${key ? '' : 'none'}" ${key ? `style="background-image:url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120">${CIRCLE_COVERS[key].svg}</svg>`)}')"` : ''}>${key ? '' : '<i class="fa-solid fa-ban"></i>'}</span>
                                        <span class="text-[10px] font-bold text-slate-600">${esc(label)}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                `;
            },

            themeFields(currentTheme) {
                return `
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1.5">لون الحلقة</label>
                            <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">
                                ${Object.entries(CLASS_THEMES).map(([key, th]) => `
                                    <label class="cursor-pointer relative">
                                        <input type="radio" name="clsThemeRadio" value="${key}" ${key === currentTheme ? 'checked' : ''} class="peer sr-only">
                                        <div class="p-2 rounded-xl border-2 border-slate-200 peer-checked:border-slate-900 flex flex-col items-center gap-1">
                                            <span class="w-6 h-6 rounded-full" style="background:${th.hex}"></span>
                                            <span class="text-[10px] font-bold text-slate-600">${th.name}</span>
                                        </div>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                `;
            },

            openAppearance() {
                const cls = this.getActiveClass();
                if (!cls) return;
                this.openModal('المظهر', `
                    <div class="space-y-3">
                        <h3 class="font-bold text-sm">وضع العرض على هذا الجهاز</h3>
                        ${this.displayModes()}
                        ${this.homeStyleChoices()}
                        <form class="space-y-4 border-t pt-3" onsubmit="event.preventDefault(); app.saveAppearance(this)">
                            <h3 class="font-bold text-sm">مظهر ${esc(cls.name)}</h3>
                            ${this.coverFields(cls)}
                            ${this.themeFields(cls.theme || 'indigo')}
                            <button class="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold">حفظ مظهر الحلقة</button>
                        </form>
                    </div>
                `);
                this.updateThemeChoices();
            },

            saveAppearance(form) {
                const cls = this.getActiveClass();
                if (!cls) return;
                const choices = new FormData(form);
                for (const [field, key] of [['clsCoverRadio','cover'], ['clsThemeRadio','theme']]) {
                    if (choices.has(field)) cls[key] = choices.get(field);
                }
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast('تم حفظ مظهر الحلقة');
            },

            openClassModal(classId = null, focus = '') {
                const existing = classId ? this.data.classes.find(c => c.id === classId) : null;
                const currentTheme = existing ? existing.theme : 'indigo';
                const currentIcon = existing ? existing.icon : 'fa-book-quran';

                this.sessionDraft = (existing?.sessions || []).map(s => ({ ...s }));
                this.classPhotoDraft = existing?.photo || '';
                this.planDraft = JSON.parse(JSON.stringify(existing ? this.planOf(existing) : cleanPlan({ startDate: getTodayStr(0) })));

                const icons = ['fa-book-quran', 'fa-book-quran', 'fa-book-quran', 'fa-language', 'fa-laptop-code', 'fa-earth-americas', 'fa-palette', 'fa-book-open'];

                this.openModal(existing ? 'إعدادات الحلقة' : 'حلقة جديدة', `
                    <form onsubmit="event.preventDefault(); app.saveClassForm('${classId || ''}');" class="space-y-4">
                        <div class="flex items-center gap-3">
                            <div id="clsPhotoPreview" class="student-photo-box flex items-center justify-center bg-slate-100">${this.classPhotoDraft ? `<img src="${esc(this.classPhotoDraft)}" alt="">` : '<i class="fa-regular fa-image text-xl text-slate-400"></i>'}</div>
                            <div class="flex flex-wrap gap-2">
                                <label class="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer">
                                    <i class="fa-solid fa-camera ml-1"></i>صورة الحلقة
                                    <input type="file" accept="image/*" onchange="app.onClassPhotoChosen(event)" class="hidden">
                                </label>
                                <button type="button" onclick="app.classPhotoDraft = ''; document.getElementById('clsPhotoPreview').innerHTML = '<i class=&quot;fa-regular fa-image text-xl text-slate-400&quot;></i>';" class="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">حذف الصورة</button>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label class="block text-xs font-bold text-slate-700 mb-1">اسم الحلقة *</label>
                                <input type="text" id="clsNameInput" required value="${esc(existing ? existing.name : '')}" placeholder="مثال: حلقة الفجر" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-slate-700 mb-1">وصف الحلقة</label>
                                <input type="text" id="clsSubjectInput" value="${esc(existing ? existing.subject : '')}" placeholder="مثال: القرآن الكريم والتجويد" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            </div>
                        </div>

                        <div>
                            <label for="clsTeacherInput" class="block text-xs font-bold text-slate-700 mb-1">اسم الشيخ</label>
                            <input type="text" id="clsTeacherInput" value="${esc(existing?.teacher || this.data.classes.find(c => c.teacher)?.teacher || '')}" placeholder="مثال: محمد أحمد" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label class="block text-xs font-bold text-slate-700 mb-1">القاعة / الغرفة</label>
                                <input type="text" id="clsRoomInput" value="${esc(existing ? existing.room : '')}" placeholder="مثال: قاعة 205" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-slate-700 mb-1">ملاحظة عن الموعد (اختياري)</label>
                                <input type="text" id="clsScheduleInput" value="${esc(existing ? existing.schedule : '')}" placeholder="مثال: الأحد والثلاثاء (حصة 3)" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            </div>
                        </div>

                        ${this.coverFields(existing)}
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1.5">ستيكر الحلقة</label>
                            <div class="cover-grid" role="radiogroup">
                                ${Object.entries(STICKERS).map(([key, st]) => `
                                    <label class="cover-choice">
                                        <input type="radio" name="clsStickerRadio" value="${key}" ${(existing?.sticker || 'quran') === key ? 'checked' : ''} class="sr-only">
                                        <span class="cover-thumb sticker-thumb">${st.svg}</span>
                                        <span class="text-[10px] font-bold text-slate-600">${esc(st.label)}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                                <label for="clsCodeInput" class="block text-xs font-bold text-slate-700 mb-1">رمز الحلقة</label>
                                <input type="text" id="clsCodeInput" value="${esc(existing?.code || '')}" placeholder="مثال: 6-أ" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
                            </div>
                            <div>
                                <label for="clsTermStart" class="block text-xs font-bold text-slate-700 mb-1">بداية الفترة الدراسية</label>
                                ${this.dateInputHtml('clsTermStart', existing?.termStart)}
                            </div>
                            <div>
                                <label for="clsTermEnd" class="block text-xs font-bold text-slate-700 mb-1">نهاية الفترة الدراسية</label>
                                ${this.dateInputHtml('clsTermEnd', existing?.termEnd)}
                            </div>
                        </div>
                        <div>
                            <label for="clsNotesInput" class="block text-xs font-bold text-slate-700 mb-1">ملاحظات</label>
                            <textarea id="clsNotesInput" rows="2" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm">${esc(existing?.notes || '')}</textarea>
                        </div>

                        ${this.scheduleEditorHtml()}

                        ${this.themeFields(currentTheme)}
                        <div class="hidden">
                            <label class="block text-xs font-bold text-slate-700 mb-1.5">أيقونة المادة</label>
                            <div class="grid grid-cols-8 gap-2">
                                ${icons.map(ic => `
                                    <label class="cursor-pointer">
                                        <input type="radio" name="clsIconRadio" value="${ic}" ${ic === currentIcon ? 'checked' : ''} class="peer sr-only">
                                        <div class="h-10 rounded-xl border border-slate-200 peer-checked:bg-indigo-600 peer-checked:text-white flex items-center justify-center text-slate-600 hover:bg-slate-100">
                                            <i class="fa-solid ${ic}"></i>
                                        </div>
                                    </label>
                                `).join('')}
                            </div>
                        </div>

                        <div class="flex flex-wrap justify-between gap-2 pt-3 border-t border-slate-100">
                            ${existing ? `<button type="button" onclick="app.confirmTrashClass('${existing.id}')" class="px-4 py-2 rounded-xl bg-white border border-rose-300 text-rose-700 text-xs font-bold"><span class="mac-trash ml-1" aria-hidden="true"></span>نقل الحلقة إلى سلة المهملات</button>` : '<span></span>'}
                            <div class="flex gap-2">
                            <button type="button" onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">إلغاء</button>
                            <button type="submit" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">حفظ الحلقة</button>
                        </div>
                        </div>
                    </form>
                `);
                if (focus === 'schedule') setTimeout(() => document.getElementById('scheduleEditor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
            },

            saveClassForm(classId) {
                const name = document.getElementById('clsNameInput').value.trim();
                const subject = document.getElementById('clsSubjectInput').value.trim();
                const room = document.getElementById('clsRoomInput').value.trim();
                const schedule = document.getElementById('clsScheduleInput').value.trim();
                const theme = document.querySelector('input[name="clsThemeRadio"]:checked')?.value || 'indigo';
                const icon = document.querySelector('input[name="clsIconRadio"]:checked')?.value || 'fa-book-open';
                this.capturePlanDraft();
                const plan = cleanPlan(this.planDraft);
                if (document.getElementById('planStartInput')?.value.trim() && !parseDMY(document.getElementById('planStartInput').value)) {
                    this.showToast('تاريخ بداية الجدول: اكتبه بالشكل يوم/شهر/سنة', 'error');
                    return;
                }
                if (plan.type === 'monthly' && plan.monthly.mode === 'weekday' && !this.planDraft.monthly.weeks.length) {
                    this.showToast('اختر أسبوعًا واحدًا على الأقل من الشهر', 'error');
                    return;
                }
                if (plan.type === 'monthly' && plan.monthly.mode === 'dates' && !this.planDraft.monthly.days.length) {
                    this.showToast('اكتب يومًا واحدًا على الأقل من أيام الشهر', 'error');
                    return;
                }
                const invalidSession = plan.type === 'weekly' && this.sessionDraft.find(s => !s.start || !s.end || s.start >= s.end);
                if (invalidSession) {
                    this.showToast(`موعد ${WEEK_DAYS[invalidSession.day]}: يجب أن تكون البداية قبل النهاية`, 'error');
                    return;
                }
                const sessions = cleanSessions(this.sessionDraft);
                const coverChoice = document.querySelector('input[name="clsCoverRadio"]:checked')?.value || '';
                const stickerChoice = document.querySelector('input[name="clsStickerRadio"]:checked')?.value || 'quran';
                const termStart = this.readDateInput('clsTermStart', 'بداية الفترة الدراسية');
                const termEnd = this.readDateInput('clsTermEnd', 'نهاية الفترة الدراسية');
                if (termStart === null || termEnd === null) return;
                const extra = {
                    teacher: document.getElementById('clsTeacherInput').value.trim(),
                    code: document.getElementById('clsCodeInput').value.trim(),
                    notes: document.getElementById('clsNotesInput').value.trim(),
                    termStart,
                    termEnd,
                    photo: this.classPhotoDraft,
                    cover: coverChoice,
                    sticker: stickerChoice,
                    schedulePlan: plan
                };
                if (extra.termStart && extra.termEnd && extra.termStart > extra.termEnd) {
                    this.showToast('بداية الفترة الدراسية يجب أن تسبق نهايتها', 'error');
                    return;
                }

                if (classId) {
                    const cls = this.data.classes.find(c => c.id === classId);
                    if (cls) {
                        Object.assign(cls, { name, subject, room, schedule, theme, icon, sessions, ...extra });
                    }
                    this.showToast('تم تحديث بيانات الحلقة');
                } else {
                    const newCls = {
                        id: 'cls_' + Date.now(),
                        name,
                        subject,
                        room,
                        schedule,
                        theme,
                        icon,
                        students: [],
                        attendance: {},
                        behaviorLogs: [],
                        assessments: [
                            { id: 'ass_1', title: 'اختبار الحفظ الشهري', maxScore: 20 },
                            { id: 'ass_2', title: 'التجويد والأداء', maxScore: 20 },
                            { id: 'ass_3', title: 'الاختبار الختامي', maxScore: 60 }
                        ],
                        grades: {},
                        quranRecords: {},
                        archivedStudents: [],
                        categories: [],
                        sessions,
                        ...extra
                    };
                    this.data.classes.push(newCls);
                    this.showToast('تم إنشاء الحلقة بنجاح');
                }

                this.saveData();
                this.closeModal();
                if (this.activeClassId) this.renderClassWorkspace();
                else if (document.getElementById('scheduleView').classList.contains('hidden')) this.renderDashboard();
                else this.renderSchedule();
            },

            confirmDeleteClass(classId) {
                const cls = this.data.classes.find(c => c.id === classId);
                if (!cls) return;
                this.openModal('حذف الحلقة نهائيًا', `
                    <div class="space-y-4">
                        <p class="text-sm text-slate-600">سيُحذف نهائيًا كل ما في حلقة <strong>"${esc(cls.name)}"</strong> وكافة سجلات الطلاب والحضور والدرجات المرتبطة به؟</p>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button onclick="app.deleteClass('${classId}')" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">نعم، احذف نهائيًا</button>
                        </div>
                    </div>
                `);
            },

            deleteClass(classId) {
                this.data.classes = this.data.classes.filter(c => c.id !== classId);
                this.saveData();
                this.closeModal();
                this.showDashboard();
                this.showToast('تم حذف الحلقة نهائيًا', 'info');
            },

            /** Boy or girl: the choice tints the student's box blue or pink everywhere. */
            genderPickerHtml(current) {
                const option = (value, label, cls) => `
                    <button type="button" role="radio" aria-checked="${current === value}" data-value="${value}"
                        onclick="app.pickStudentGender('${value}')"
                        class="gpick ${cls} ${current === value ? 'on' : ''}">
                        <span class="gpick-dot"></span>${label}
                    </button>`;
                return `
                    <div>
                        <span class="block text-xs font-bold text-slate-700 mb-1">الجنس</span>
                        <div class="grid grid-cols-2 gap-2" role="radiogroup" aria-label="الجنس">
                            ${option('ذكر', 'ولد', 'gpick-m')}
                            ${option('أنثى', 'بنت', 'gpick-f')}
                        </div>
                        <input type="hidden" id="stuGenderInput" value="${esc(current || '')}">
                    </div>`;
            },

            pickStudentGender(value) {
                const input = document.getElementById('stuGenderInput');
                if (!input) return;
                input.value = input.value === value ? '' : value;
                document.querySelectorAll('.gpick').forEach(btn => {
                    const on = btn.dataset.value === input.value;
                    btn.classList.toggle('on', on);
                    btn.setAttribute('aria-checked', String(on));
                });
            },

            openStudentModal(studentId = null) {
                const cls = this.getActiveClass();
                const existing = studentId ? cls.students.find(s => s.id === studentId) : null;
                this.studentPhotoDraft = existing?.photo || '';

                this.openModal(existing ? 'تعديل بيانات الطالب' : 'إضافة طالب جديد للحلقة', `
                    <form onsubmit="event.preventDefault(); app.saveStudentForm('${studentId || ''}');" class="space-y-4">
                        <div class="flex items-center gap-3">
                            <div id="stuPhotoPreview" class="student-photo-box round-photo">${this.photoHtml({ photo: this.studentPhotoDraft })}</div>
                            <div class="flex flex-wrap gap-2">
                                <label class="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer">
                                    <i class="fa-solid fa-camera ml-1"></i>صورة الطالب
                                    <input type="file" accept="image/*" capture="environment" onchange="app.onStudentPhotoChosen(event)" class="hidden">
                                </label>
                                <button type="button" onclick="app.removeStudentPhoto()" class="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">حذف الصورة</button>
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">اسم الطالب الثلاثي *</label>
                            <input type="text" id="stuNameInput" required value="${esc(existing ? existing.name : '')}" placeholder="مثال: عبدالرحمن محمد الشهري" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        </div>
                        ${this.genderPickerHtml(existing ? existing.gender : '')}
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">رقم جوال ولي الأمر</label>
                            <input type="text" id="stuPhoneInput" value="${esc(existing ? existing.guardianPhone || '' : '')}" placeholder="05XXXXXXXX" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">ملاحظات تربوية أو صحية (اختياري)</label>
                            <input type="text" id="stuNotesInput" value="${esc(existing ? existing.notes || '' : '')}" placeholder="مثال: يحتاج متابعة في المخارج..." class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        </div>
                        ${this.studentFieldsFormHtml(existing)}
                        <div class="flex justify-end gap-2 pt-2">
                            <button type="button" onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">إلغاء</button>
                            <button type="submit" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">حفظ بيانات الطالب</button>
                        </div>
                    </form>
                `);
            },

            nextFreeSeat(cls) {
                const taken = new Set(cls.students.map(st => st.seatIndex));
                let seat = 0;
                while (taken.has(seat)) seat++;
                return seat;
            },

            saveStudentForm(studentId) {
                const cls = this.getActiveClass();
                const name = document.getElementById('stuNameInput').value.trim();
                const guardianPhone = document.getElementById('stuPhoneInput').value.trim();
                const notes = document.getElementById('stuNotesInput').value.trim();
                const extra = this.readStudentExtraFields();

                if (studentId) {
                    const st = cls.students.find(s => s.id === studentId);
                    if (st) Object.assign(st, { name, guardianPhone, notes, photo: this.studentPhotoDraft, ...extra });
                    this.showToast('تم تحديث بيانات الطالب');
                } else {
                    const newSt = {
                        id: 'stu_' + Date.now(),
                        name,
                        guardianPhone,
                        notes,
                        photo: this.studentPhotoDraft,
                        ...extra,
                        avatarColor: AVATAR_COLORS[cls.students.length % AVATAR_COLORS.length],
                        seatIndex: this.nextFreeSeat(cls)
                    };
                    cls.students.push(newSt);
                    this.showToast('تمت إضافة الطالب بنجاح');
                }

                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
            },

            openBulkStudentsModal() {
                this.openModal('إضافة قائمة طلاب دفعة واحدة', `
                    <form onsubmit="event.preventDefault(); app.saveBulkStudents();" class="space-y-4">
                        <p class="text-xs text-slate-500">الصق قائمة أسماء الطلاب هنا (اسم كل طالب في سطر مستقل):</p>
                        <textarea id="bulkStudentsTextarea" rows="7" required placeholder="محمد أحمد العلي&#10;خالد سعد الدوسري&#10;فهد عبدالعزيز القحطاني" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
                        <div class="flex justify-end gap-2">
                            <button type="button" onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">إلغاء</button>
                            <button type="submit" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">إضافة جميع الأسماء</button>
                        </div>
                    </form>
                `);
            },

            saveBulkStudents() {
                const cls = this.getActiveClass();
                const raw = document.getElementById('bulkStudentsTextarea').value;
                const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);
                if (!lines.length) return;

                lines.forEach((name, idx) => {
                    cls.students.push({
                        id: 'stu_' + Date.now() + '_' + idx,
                        name,
                        guardianPhone: '',
                        notes: '',
                        avatarColor: AVATAR_COLORS[cls.students.length % AVATAR_COLORS.length],
                        seatIndex: this.nextFreeSeat(cls)
                    });
                });

                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast(`تمت إضافة ${lines.length} طلاب بنجاح`);
            },

            confirmDeleteStudent(studentId) {
                const cls = this.getActiveClass();
                const st = cls.students.find(s => s.id === studentId);
                if (!st) return;

                this.openModal('إخراج طالب من الحلقة', `
                    <div class="space-y-4">
                        <p class="text-sm text-slate-600">ماذا تريد أن تفعل بالطالب <strong>"${esc(st.name)}"</strong>؟ الأرشفة تخرجه من الحلقة وتحتفظ بكل سجلاته، أما الحذف فيمسح درجاته وحضوره وسلوكه ومتابعته القرآنية.</p>
                        <div class="flex flex-wrap justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">إلغاء</button>
                            <button onclick="app.deleteStudent('${studentId}')" class="px-4 py-2 rounded-xl bg-white border border-rose-300 text-rose-700 text-xs font-bold">حذف نهائي</button>
                            <button onclick="app.archiveStudent('${studentId}')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">أرشفة الطالب</button>
                        </div>
                    </div>
                `);
            },

            purgeStudentRecords(cls, studentId) {
                delete (cls.grades || {})[studentId];
                delete (cls.quranRecords || {})[studentId];
                Object.values(cls.attendance || {}).forEach(day => delete day[studentId]);
                cls.behaviorLogs = (cls.behaviorLogs || []).filter(l => l.studentId !== studentId);
            },

            deleteStudent(studentId) {
                const cls = this.getActiveClass();
                cls.students = cls.students.filter(s => s.id !== studentId);
                this.purgeStudentRecords(cls, studentId);
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast('تم حذف الطالب وسجلاته', 'info');
            },

            archiveStudent(studentId) {
                const cls = this.getActiveClass();
                const st = cls.students.find(s => s.id === studentId);
                if (!st) return;
                cls.students = cls.students.filter(s => s.id !== studentId);
                cls.archivedStudents = [...(cls.archivedStudents || []), st];
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast('تمت أرشفة الطالب مع الاحتفاظ بسجلاته', 'info');
            },

            restoreStudent(studentId) {
                const cls = this.getActiveClass();
                const st = (cls.archivedStudents || []).find(s => s.id === studentId);
                if (!st) return;
                cls.archivedStudents = cls.archivedStudents.filter(s => s.id !== studentId);
                st.seatIndex = this.nextFreeSeat(cls);
                cls.students.push(st);
                this.saveData();
                this.renderClassWorkspace();
                this.showToast('تمت استعادة الطالب إلى الحلقة');
            },

            confirmPurgeArchivedStudent(studentId) {
                const cls = this.getActiveClass();
                const st = (cls.archivedStudents || []).find(s => s.id === studentId);
                if (!st) return;
                this.openModal('حذف نهائي', `
                    <div class="space-y-4">
                        <p class="text-sm text-slate-600">سيُحذف <strong>"${esc(st.name)}"</strong> وكل سجلاته نهائيًا.</p>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">إلغاء</button>
                            <button onclick="app.purgeArchivedStudent('${studentId}')" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">نعم، احذف نهائيًا</button>
                        </div>
                    </div>
                `);
            },

            purgeArchivedStudent(studentId) {
                const cls = this.getActiveClass();
                cls.archivedStudents = (cls.archivedStudents || []).filter(s => s.id !== studentId);
                this.purgeStudentRecords(cls, studentId);
                this.saveData();
                this.closeModal();
                this.renderClassWorkspace();
                this.showToast('تم الحذف النهائي', 'info');
            },

            /* ==========================================
               SETTINGS, GOOGLE CLOUD SYNC & DEVICE TRANSFER MODAL
               ========================================== */
            openSettingsModal() {
                const snapshots = this.readSnapshots();
                const steps = [
                    'افتح ملف <b>Google Sheets</b> خاصًا بك، ثم اختر <b>Extensions &gt; Apps Script</b>.',
                    'امسح الكود الموجود، والصق الكود أدناه ثم احفظ.',
                    'شغّل الدالة <b>setupToken</b> مرة واحدة، وانسخ الرمز من سجل التنفيذ (Execution log).',
                    'اختر <b>Deploy &gt; New deployment &gt; Web app</b>، واجعل Execute as: <b>Me</b> و Who has access: <b>Anyone</b>، ثم انسخ الرابط.',
                    'ألصق الرابط والرمز أعلاه واضغط «حفظ الربط». لا تشاركهما مع أحد؛ الرمز هو ما يحمي بياناتك.'
                ];

                this.openModal('الإعدادات العامة والحساب ونقل البيانات', `
                    <div class="space-y-5">
                        <div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                            <h4 class="text-xs sm:text-sm font-extrabold text-indigo-950 flex items-center gap-2">
                                <i class="fa-solid fa-circle-user text-indigo-600"></i>
                                <span>حسابي (اختياري)</span>
                            </h4>
                            ${this.accountSectionHtml()}
                        </div>
                        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                            <h4 class="text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-2">
                                <i class="fa-solid fa-cloud-arrow-up text-emerald-600"></i>
                                <span>الحفظ</span>
                            </h4>
                            <p class="text-xs text-slate-600">كل تغيير يُحفظ تلقائياً على هذا الجهاز.</p>
                            <button type="button" onclick="app.manualSaveWithFeedback()" class="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">حفظ الآن</button>
                        </div>
                        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                            <h4 class="text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-2">
                                <i class="fa-solid fa-circle-half-stroke text-indigo-600"></i>
                                <span>المظهر</span>
                            </h4>
                            ${this.displayModes()}
                            ${this.homeStyleChoices()}
                            <div class="text-xs font-bold text-slate-700 pt-1">الرواية</div>
                            <div class="grid grid-cols-2 gap-2">
                                ${[['hafs', 'حفص عن عاصم'], ['warsh', 'ورش عن نافع']].map(([riwaya, label]) => `
                                    <button data-riwaya="${riwaya}" onclick="app.setRiwaya('${riwaya}')" aria-pressed="${this.riwaya === riwaya}" class="home-style-btn">${label}</button>
                                `).join('')}
                            </div>
                            <div class="text-xs font-bold text-slate-700 pt-1">الأرقام</div>
                            <div class="grid grid-cols-2 gap-2">
                                ${[['arabic', '1 2 3 (عربية)'], ['indian', '١ ٢ ٣ (هندية)']].map(([style, label]) => `
                                    <button data-numeral-style="${style}" onclick="app.setNumeralStyle('${style}')" aria-pressed="${this.numeralStyle === style}" class="home-style-btn">${label}</button>
                                `).join('')}
                            </div>
                        </div>

                        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                            <h4 class="text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-2">
                                <i class="fa-solid fa-sliders text-indigo-600"></i>
                                <span>تخصيص التطبيق</span>
                            </h4>
                            <div class="grid grid-cols-2 gap-2">
                                ${[
                                    ['fa-user-check', 'أنواع الحضور', "app.openCustomizeModal('attendance')"],
                                    ['fa-star', 'أنواع السلوك', "app.openCustomizeModal('behavior')"],
                                    ['fa-award', 'مستويات التقدير', "app.openCustomizeModal('levels')"],
                                    ['fa-id-card', 'حقول الطالب', "app.openCustomizeModal('fields')"],
                                    ['fa-lock', this.settings().passcodeHash ? 'رمز الدخول (مفعّل)' : 'رمز الدخول', 'app.openPasscodeModal()'],
                                    ['fa-box-archive', `أرشيف الحلقات (${this.data.classes.filter(c => c.archived && !c.deletedAt).length})`, 'app.openArchiveModal()'],
                                    ['fa-trash-can', `سلة المهملات (${this.data.classes.filter(c => c.deletedAt).length})`, 'app.openTrashModal()']
                                ].map(([icon, label, action]) => `
                                    <button onclick="${action}" class="p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-2">${icon === 'fa-trash-can' ? '<span class="mac-trash" aria-hidden="true"></span>' : `<i class="fa-solid ${icon} text-indigo-600"></i>`}<span>${label}</span></button>
                                `).join('')}
                            </div>
                        </div>

                        <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2.5">
                            <h4 class="text-xs sm:text-sm font-extrabold text-emerald-900 flex items-center gap-2">
                                <i class="fa-solid fa-hard-drive text-emerald-600"></i>
                                <span>1. الحفظ على جهازك</span>
                            </h4>
                            <p class="text-xs text-emerald-800 leading-relaxed">
                                يُحفظ كل تعديل في ذاكرة هذا المتصفح فقط، وقد يزول إذا مُسحت بيانات المتصفح. احفظ نسخة في مجلد على جهازك بانتظام.
                            </p>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                <button onclick="app.saveFileToDeviceFolder()" class="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2">
                                    <i class="fa-solid fa-folder-open"></i>
                                    <span>حفظ بياناتي في مجلد على الجهاز</span>
                                </button>
                                <button onclick="app.downloadCleanAppFile()" class="p-2.5 rounded-xl bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold flex items-center justify-center gap-2">
                                    <i class="fa-solid fa-file-code"></i>
                                    <span>تحميل نسخة نظيفة من التطبيق (بدون بيانات)</span>
                                </button>
                            </div>
                        </div>

                        <div class="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-3">
                            <div class="flex items-center justify-between gap-2">
                                <h4 class="text-xs sm:text-sm font-extrabold text-indigo-950 flex items-center gap-2">
                                    <i class="fa-brands fa-google-drive text-indigo-600 text-base"></i>
                                    <span>2. الربط عبر Google Sheets (طريقة بديلة)</span>
                                </h4>
                                <label class="flex items-center gap-1.5 text-xs font-bold text-indigo-800 cursor-pointer">
                                    <input type="checkbox" id="autoCloudSyncCheck" ${this.autoCloudSync ? 'checked' : ''} onchange="app.toggleAutoCloudSync(this.checked)" class="rounded text-indigo-600">
                                    <span>مزامنة تلقائية</span>
                                </label>
                            </div>
                            <p id="cloudStatusLine" class="text-xs font-bold text-slate-700">${esc(this.cloudStatusText())}</p>
                            <div class="space-y-2">
                                <input type="url" id="googleCloudUrlInput" dir="ltr" aria-label="رابط Google Apps Script" value="${esc(this.googleScriptUrl)}" placeholder="https://script.google.com/macros/s/......./exec" class="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs">
                                <input type="password" id="googleCloudTokenInput" dir="ltr" autocomplete="off" aria-label="رمز المزامنة" value="${esc(this.cloudToken)}" placeholder="رمز المزامنة (SYNC TOKEN)" class="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs">
                                <button onclick="app.saveCloudSettings()" class="w-full px-3 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold">حفظ الربط</button>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <button onclick="app.syncToGoogleCloud(false)" class="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-2">
                                    <i class="fa-solid fa-cloud-arrow-up"></i>
                                    <span>رفع إلى السحابة</span>
                                </button>
                                <button onclick="app.pullFromGoogleCloud()" class="p-2.5 rounded-xl bg-white hover:bg-indigo-100 text-indigo-700 border border-indigo-300 text-xs font-bold flex items-center justify-center gap-2">
                                    <i class="fa-solid fa-cloud-arrow-down"></i>
                                    <span>استرجاع من السحابة</span>
                                </button>
                            </div>
                            <details class="text-xs bg-white/80 rounded-xl p-2.5 border border-indigo-100">
                                <summary class="font-bold text-indigo-700 cursor-pointer">طريقة إعداد الربط الآمن (مطلوبة أيضًا لمن ربط النسخة القديمة)</summary>
                                <div class="mt-2 space-y-2 text-slate-600 leading-relaxed">
                                    ${steps.map((step, i) => `<p>${i + 1}. ${step}</p>`).join('')}
                                    <button onclick="app.copyAppsScriptCode()" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold">نسخ الكود</button>
                                    <pre class="bg-slate-900 text-emerald-400 p-2.5 rounded-lg text-[10px] max-h-48 overflow-auto text-left" dir="ltr">${esc(APPS_SCRIPT_CODE)}</pre>
                                </div>
                            </details>
                        </div>

                        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                            <h4 class="text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-2">
                                <i class="fa-solid fa-right-left text-purple-600"></i>
                                <span>3. نقل البيانات إلى جهاز آخر</span>
                            </h4>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <button onclick="app.downloadBackupJSON()" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2">
                                    <i class="fa-solid fa-download"></i>
                                    <span>تصدير ملف البيانات (JSON)</span>
                                </button>
                                <label class="p-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer">
                                    <i class="fa-solid fa-upload"></i>
                                    <span>استيراد ملف بيانات</span>
                                    <input type="file" accept=".json,.txt" onchange="app.importBackupJSON(event)" class="hidden">
                                </label>
                            </div>
                            <details class="text-xs">
                                <summary class="font-bold text-indigo-600 cursor-pointer">النقل برمز نصي</summary>
                                <div class="mt-2 space-y-2">
                                    <button onclick="app.copyTransferCode()" class="font-bold text-indigo-600 hover:underline flex items-center gap-1">
                                        <i class="fa-regular fa-copy"></i>
                                        <span>نسخ رمز البيانات من هذا الجهاز</span>
                                    </button>
                                    <p class="text-rose-700">يحتوي الرمز على بيانات الطلاب وأرقام أولياء الأمور؛ لا تُرسله إلا إلى جهازك.</p>
                                    <textarea id="transferCodeInput" rows="3" dir="ltr" aria-label="لصق رمز البيانات" placeholder="ألصق الرمز هنا على الجهاز الآخر" class="w-full p-2 border border-slate-300 rounded-xl"></textarea>
                                    <button onclick="app.importTransferCode()" class="px-3 py-1.5 rounded-lg bg-slate-800 text-white font-bold">استيراد الرمز</button>
                                </div>
                            </details>
                        </div>

                        <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
                            <h4 class="text-xs sm:text-sm font-extrabold text-amber-900 flex items-center gap-2">
                                <i class="fa-solid fa-clock-rotate-left"></i>
                                <span>4. النسخ التلقائية على هذا الجهاز</span>
                            </h4>
                            ${snapshots.length === 0 ? '<p class="text-xs text-amber-800">لا توجد نسخ بعد.</p>' : snapshots.map((snap, idx) => `
                                <div class="flex items-center justify-between gap-2 text-xs bg-white/80 rounded-xl p-2 border border-amber-100">
                                    <span class="text-slate-700">${esc(this.formatDateTime(snap.at))} — ${esc(snap.reason)}</span>
                                    <button onclick="app.restoreSnapshot(${idx})" class="px-2.5 py-1 rounded-lg bg-amber-600 text-white font-bold shrink-0">استعادة</button>
                                </div>
                            `).join('')}
                        </div>

                        <div class="p-4 rounded-2xl border border-rose-200 space-y-2">
                            <h4 class="text-xs sm:text-sm font-extrabold text-rose-800">منطقة خطرة</h4>
                            <button onclick="app.openResetModal()" class="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1">
                                <i class="fa-solid fa-rotate"></i>
                                <span>استبدال كل بياناتي بالبيانات التجريبية</span>
                            </button>
                        </div>
                    </div>
                `);
            },

            formatDateTime(iso) {
                const date = new Date(iso);
                if (Number.isNaN(date.getTime())) return 'غير معروف';
                return `${fmtDate(dateToIso(date))} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
            },

            /* ==========================================
               SNAPSHOTS: AUTOMATIC COPIES ON THIS DEVICE
               ========================================== */
            readSnapshots() {
                try {
                    const list = JSON.parse(localStorage.getItem(this.SNAPSHOT_KEY) || '[]');
                    return Array.isArray(list) ? list : [];
                } catch (e) {
                    return [];
                }
            },

            saveSnapshot(reason) {
                const list = this.readSnapshots();
                list.unshift({ at: new Date().toISOString(), reason, payload: JSON.stringify(this.data) });
                list.length = Math.min(list.length, MAX_SNAPSHOTS);
                while (list.length) {
                    try {
                        localStorage.setItem(this.SNAPSHOT_KEY, JSON.stringify(list));
                        return true;
                    } catch (e) {
                        // Browser storage is full: drop the oldest copy and try again.
                        list.pop();
                    }
                }
                return false;
            },

            takeDailySnapshot() {
                const last = this.readSnapshots()[0];
                const ageHours = last ? (Date.now() - new Date(last.at).getTime()) / 3600000 : Infinity;
                if (ageHours >= DAILY_SNAPSHOT_HOURS) this.saveSnapshot('نسخة يومية');
            },

            restoreSnapshot(index) {
                const snap = this.readSnapshots()[index];
                if (!snap) return;
                try {
                    this.confirmReplaceData(sanitizeData(JSON.parse(snap.payload)), `نسخة ${this.formatDateTime(snap.at)}`);
                } catch (e) {
                    this.showToast('هذه النسخة تالفة ولا يمكن استعادتها', 'error');
                }
            },

            /** Every full replacement of the data passes through here. */
            confirmReplaceData(incoming, sourceLabel, onApplied = null) {
                this.pendingReplace = { incoming, sourceLabel, onApplied };
                const count = data => ({
                    classes: data.classes.length,
                    students: data.classes.reduce((sum, c) => sum + c.students.length, 0),
                    updated: data.lastUpdated ? this.formatDateTime(data.lastUpdated) : 'غير معروف'
                });
                const now = count(this.data);
                const next = count(incoming);
                this.openModal('تأكيد استبدال البيانات', `
                    <div class="space-y-4 text-sm text-slate-700">
                        <p>ستحل بيانات <strong>${esc(sourceLabel)}</strong> محل كل البيانات الحالية. ستُحفظ نسخة من بياناتك الحالية تلقائيًا أولًا.</p>
                        <table class="w-full text-xs text-right border border-slate-200">
                            <thead class="bg-slate-50"><tr><th class="p-2"></th><th class="p-2">الحالية</th><th class="p-2">الجديدة</th></tr></thead>
                            <tbody>
                                <tr class="border-t"><th class="p-2">الفصول</th><td class="p-2">${now.classes}</td><td class="p-2">${next.classes}</td></tr>
                                <tr class="border-t"><th class="p-2">الطلاب</th><td class="p-2">${now.students}</td><td class="p-2">${next.students}</td></tr>
                                <tr class="border-t"><th class="p-2">آخر تعديل</th><td class="p-2">${esc(now.updated)}</td><td class="p-2">${esc(next.updated)}</td></tr>
                            </tbody>
                        </table>
                        <div class="flex justify-end gap-2">
                            <button onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button id="confirmReplaceBtn" onclick="app.applyPendingReplace()" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">نعم، استبدل البيانات</button>
                        </div>
                    </div>
                `);
            },

            applyPendingReplace() {
                const pending = this.pendingReplace;
                if (!pending) return;
                if (!this.saveSnapshot(`قبل الاستبدال بـ ${pending.sourceLabel}`)) {
                    this.showToast('تعذر حفظ نسخة احتياطية، صدّر ملف JSON أولًا ثم أعد المحاولة', 'error');
                    return;
                }
                this.pendingReplace = null;
                this.data = pending.incoming;
                this.saveData(true);
                localStorage.setItem(this.ACCOUNT_DIRTY_KEY, 'true');
                this.scheduleAccountSync();
                pending.onApplied?.();
                this.closeModal();
                this.showDashboard();
                sfx.play('positive');
                this.showToast('تم استبدال البيانات، وحُفظت نسختك السابقة في «النسخ التلقائية»');
            },

            /* ==========================================
               GOOGLE CLOUD SYNC
               ========================================== */
            isValidCloudUrl(url) {
                if (IS_TEST_BUILD && /^http:\/\/127\.0\.0\.1:\d+\/exec$/.test(url)) return true;
                return /^https:\/\/script\.google\.com\/(a\/[\w.-]+\/)?macros\/s\/[\w-]+\/exec$/.test(url)
                    || /^https:\/\/script\.google\.com\/a\/macros\/[\w.-]+\/s\/[\w-]+\/exec$/.test(url);
            },

            cloudReady() {
                return Boolean(this.googleScriptUrl && this.cloudToken);
            },

            cloudStatusText() {
                if (!this.googleScriptUrl) return 'غير مربوط بالسحابة';
                if (!this.cloudToken) return 'الربط غير مكتمل: أدخل رمز المزامنة';
                const last = this.cloudLastSync ? this.formatDateTime(this.cloudLastSync) : 'لم تتم بعد';
                switch (this.cloudStatus) {
                    case 'syncing': return 'جاري الرفع إلى السحابة...';
                    case 'conflict': return 'المزامنة متوقفة: البيانات السحابية تغيّرت من جهاز آخر';
                    case 'needs_update': return 'المزامنة متوقفة: هذا الرابط يستخدم السكربت القديم، أعد الإعداد بالخطوات أدناه';
                    case 'error': return `فشلت آخر مزامنة (${this.cloudErrorText(this.cloudLastError)}). آخر نجاح: ${last}`;
                    default: return localStorage.getItem(this.CLOUD_DIRTY_KEY) === 'true'
                        ? `توجد تعديلات لم تُرفع بعد. آخر مزامنة ناجحة: ${last}`
                        : `آخر مزامنة ناجحة: ${last}`;
                }
            },

            cloudErrorText(code) {
                return {
                    old_script: 'هذا الرابط يستخدم السكربت القديم غير الآمن',
                    unauthorized: 'رمز المزامنة غير صحيح',
                    token_not_configured: 'لم يُشغَّل setupToken في السكربت',
                    verify_failed: 'لم تتطابق البيانات المحفوظة مع المرسلة',
                    bad_payload: 'رفض السكربت البيانات',
                    busy: 'السكربت مشغول، أعد المحاولة',
                    server_error: 'خطأ من جهة Google',
                    network: 'تعذر الاتصال، تحقق من الإنترنت والرابط'
                }[code] || 'رد غير متوقع من السكربت';
            },

            setCloudStatus(status, error = '') {
                this.cloudStatus = status;
                this.cloudLastError = error;
                this.updateCloudFooterBadge();
                const line = document.getElementById('cloudStatusLine');
                if (line) line.textContent = this.cloudStatusText();
            },

            saveCloudSettings() {
                const url = (document.getElementById('googleCloudUrlInput')?.value || '').trim();
                const token = (document.getElementById('googleCloudTokenInput')?.value || '').trim();
                if (url && !this.isValidCloudUrl(url)) {
                    this.showToast('الرابط غير صحيح؛ يجب أن يكون رابط Web App وينتهي بـ /exec', 'error');
                    return;
                }
                if (url !== this.googleScriptUrl) {
                    // A different script has its own history.
                    this.cloudRevision = null;
                    localStorage.removeItem(this.CLOUD_REV_KEY);
                    this.cloudLastSync = '';
                    localStorage.removeItem(this.CLOUD_LAST_KEY);
                }
                this.googleScriptUrl = url;
                this.cloudToken = token;
                this.cloudVerifiedUrl = '';
                localStorage.setItem(this.CLOUD_URL_KEY, url);
                localStorage.setItem(this.CLOUD_TOKEN_KEY, token);
                this.setCloudStatus('idle');
                this.showToast('تم حفظ إعدادات الربط');
            },

            toggleAutoCloudSync(checked) {
                if (checked && !this.cloudReady()) {
                    const box = document.getElementById('autoCloudSyncCheck');
                    if (box) box.checked = false;
                    this.showToast('احفظ الرابط ورمز المزامنة أولًا', 'error');
                    return;
                }
                this.setAutoCloudSync(checked);
                this.showToast(checked ? 'تم تفعيل المزامنة التلقائية' : 'تم إيقاف المزامنة التلقائية', 'info');
                if (checked) this.scheduleCloudSync();
            },

            setAutoCloudSync(enabled) {
                this.autoCloudSync = Boolean(enabled);
                localStorage.setItem(this.CLOUD_AUTO_KEY, String(this.autoCloudSync));
                const box = document.getElementById('autoCloudSyncCheck');
                if (box) box.checked = this.autoCloudSync;
            },

            scheduleCloudSync() {
                if (!this.autoCloudSync || !this.cloudReady()) return;
                if (this.cloudStatus === 'conflict' || this.cloudStatus === 'needs_update') return;
                clearTimeout(this.cloudTimer);
                this.cloudTimer = setTimeout(() => this.syncToGoogleCloud(true), this.cloudDebounceMs);
            },

            /** Refuses to write to the first version of the script, which would overwrite cell A1. */
            async cloudPing() {
                if (this.cloudVerifiedUrl === this.googleScriptUrl) return;
                let info;
                try {
                    const res = await fetch(`${this.googleScriptUrl}?action=ping`);
                    info = await res.json();
                } catch (e) {
                    throw new CloudError('network');
                }
                if (info?.app !== 'moallemkit' || info?.protocol !== CLOUD_PROTOCOL) throw new CloudError('old_script');
                this.cloudVerifiedUrl = this.googleScriptUrl;
            },

            async cloudPost(body) {
                let res;
                try {
                    res = await fetch(this.googleScriptUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify({ token: this.cloudToken, ...body })
                    });
                } catch (e) {
                    throw new CloudError('network');
                }
                try {
                    return await res.json();
                } catch (e) {
                    throw new CloudError('bad_response');
                }
            },

            async syncToGoogleCloud(silent = false, force = false) {
                if (!this.cloudReady()) {
                    if (!silent) this.showToast('أدخل الرابط ورمز المزامنة ثم اضغط «حفظ الربط»', 'error');
                    return false;
                }
                if (this.cloudInFlight) {
                    this.cloudQueued = true;
                    return false;
                }
                this.cloudInFlight = true;
                this.setCloudStatus('syncing');
                const sentVersion = this.data.lastUpdated;
                try {
                    await this.cloudPing();
                    const payload = JSON.stringify(this.data);
                    const result = await this.cloudPost({ action: 'write', revision: this.cloudRevision, force, payload });

                    if (result?.error === 'conflict') {
                        this.setCloudStatus('conflict');
                        this.openCloudConflictModal(result);
                        return false;
                    }
                    if (!result?.ok) throw new CloudError(result?.error || 'bad_response');
                    if (result.chars !== payload.length) throw new CloudError('verify_failed');

                    this.setCloudRevision(result.revision);
                    this.cloudLastSync = result.updatedAt;
                    localStorage.setItem(this.CLOUD_LAST_KEY, result.updatedAt);
                    if (this.data.lastUpdated === sentVersion) localStorage.removeItem(this.CLOUD_DIRTY_KEY);
                    this.setCloudStatus('idle');
                    if (!silent) {
                        sfx.play('positive');
                        this.showToast('تم رفع البيانات، وأكدت السحابة استلامها كاملة');
                    }
                    return true;
                } catch (e) {
                    const code = e instanceof CloudError ? e.code : 'bad_response';
                    const wasFailing = this.cloudStatus === 'error' && this.cloudLastError === code;
                    this.setCloudStatus(code === 'old_script' ? 'needs_update' : 'error', code);
                    if (!silent || !wasFailing) this.showToast(`لم تكتمل المزامنة: ${this.cloudErrorText(code)}`, 'error');
                    return false;
                } finally {
                    this.cloudInFlight = false;
                    if (this.cloudQueued) {
                        this.cloudQueued = false;
                        this.scheduleCloudSync();
                    }
                }
            },

            setCloudRevision(revision) {
                this.cloudRevision = revision;
                localStorage.setItem(this.CLOUD_REV_KEY, String(revision));
            },

            openCloudConflictModal(info) {
                const when = info?.updatedAt ? this.formatDateTime(info.updatedAt) : 'غير معروف';
                this.openModal('توجد نسخة أحدث في السحابة', `
                    <div class="space-y-4 text-sm text-slate-700">
                        <p>تغيّرت البيانات السحابية من جهاز آخر (آخر تحديث: ${esc(when)}). أوقفنا المزامنة حتى لا تُستبدل تلك التعديلات دون علمك.</p>
                        <div class="grid grid-cols-1 gap-2">
                            <button onclick="app.pullFromGoogleCloud()" class="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">عرض نسخة السحابة واسترجاعها</button>
                            <button onclick="app.closeModal(); app.syncToGoogleCloud(false, true);" class="p-3 rounded-xl bg-white border border-rose-300 text-rose-700 text-xs font-bold">اعتماد بيانات هذا الجهاز واستبدال السحابة</button>
                            <button onclick="app.closeModal()" class="p-3 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">لاحقًا</button>
                        </div>
                    </div>
                `);
            },

            async pullFromGoogleCloud() {
                if (!this.cloudReady()) {
                    this.showToast('أدخل الرابط ورمز المزامنة ثم اضغط «حفظ الربط»', 'error');
                    return;
                }
                this.showToast('جاري جلب البيانات من السحابة...', 'info');
                try {
                    await this.cloudPing();
                    const result = await this.cloudPost({ action: 'read' });
                    if (!result?.ok) throw new CloudError(result?.error || 'bad_response');
                    if (!result.payload) {
                        this.showToast('لا توجد بيانات في السحابة بعد', 'error');
                        return;
                    }
                    const incoming = sanitizeData(JSON.parse(result.payload));
                    this.confirmReplaceData(incoming, 'سحابة Google', () => {
                        this.setCloudRevision(result.revision);
                        localStorage.removeItem(this.CLOUD_DIRTY_KEY);
                        this.setCloudStatus('idle');
                    });
                } catch (e) {
                    if (e instanceof CloudError) {
                        this.setCloudStatus(e.code === 'old_script' ? 'needs_update' : 'error', e.code);
                        this.showToast(`تعذر الجلب: ${this.cloudErrorText(e.code)}`, 'error');
                    } else {
                        this.showToast('البيانات في السحابة غير صالحة، ولم يتغير شيء على جهازك', 'error');
                    }
                }
            },

            copyToClipboard(text, successMessage) {
                const temp = document.createElement('textarea');
                temp.value = text;
                document.body.appendChild(temp);
                temp.select();
                const copied = document.execCommand('copy');
                temp.remove();
                this.showToast(copied ? successMessage : 'تعذر النسخ', copied ? 'success' : 'error');
            },

            copyAppsScriptCode() {
                this.copyToClipboard(APPS_SCRIPT_CODE, 'تم نسخ كود السكربت');
            },

            copyTransferCode() {
                this.copyToClipboard(JSON.stringify(this.data), 'تم نسخ رمز البيانات');
            },

            /* ==========================================
               FILES: DEVICE BACKUP, IMPORT, CLEAN APP COPY
               ========================================== */
            async saveFileToDeviceFolder() {
                const jsonStr = JSON.stringify(this.data, null, 2);
                const fileName = `MoallemKit_Data_${getTodayStr(0)}.json`;
                if (!window.showSaveFilePicker) {
                    this.downloadBackupJSON();
                    return;
                }
                try {
                    const handle = await window.showSaveFilePicker({
                        suggestedName: fileName,
                        types: [{ description: 'JSON Database File', accept: { 'application/json': ['.json'] } }]
                    });
                    const writable = await handle.createWritable();
                    await writable.write(jsonStr);
                    await writable.close();
                    sfx.play('positive');
                    this.showToast('تم حفظ ملف البيانات في المجلد المختار');
                } catch (err) {
                    if (err?.name !== 'AbortError') this.downloadBackupJSON();
                }
            },

            downloadBlob(content, type, fileName) {
                const url = URL.createObjectURL(new Blob([content], { type }));
                const link = document.createElement('a');
                link.href = url;
                link.download = fileName;
                document.body.appendChild(link);
                link.click();
                link.remove();
                setTimeout(() => URL.revokeObjectURL(url), 10000);
            },

            downloadCleanAppFile() {
                this.downloadBlob(PRISTINE_HTML, 'text/html;charset=utf-8', 'moallim-kit.html');
                this.showToast('تم تحميل نسخة نظيفة. لنقل بياناتك استخدم ملف JSON أو الربط السحابي', 'info');
            },

            downloadBackupJSON() {
                this.downloadBlob(JSON.stringify(this.data, null, 2), 'application/json', `MoallemKit_Backup_${getTodayStr(0)}.json`);
                this.showToast('تم تحميل ملف النسخة الاحتياطية');
            },

            importFromText(text, sourceLabel) {
                try {
                    const parsed = JSON.parse(text);
                    if (parsed?.kind === CLASS_FILE_KIND) this.confirmReceiveClass(parsed.class);
                    else this.confirmReplaceData(sanitizeData(parsed), sourceLabel);
                } catch (e) {
                    this.showToast('البيانات غير صالحة، ولم يتغير شيء', 'error');
                }
            },

            importBackupJSON(event) {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (!file) return;
                const reader = new FileReader();
                reader.onload = e => this.importFromText(e.target.result, `الملف ${file.name}`);
                reader.onerror = () => this.showToast('تعذر قراءة الملف', 'error');
                reader.readAsText(file);
            },

            importTransferCode() {
                const text = document.getElementById('transferCodeInput')?.value.trim();
                if (text) this.importFromText(text, 'رمز النقل');
            },

            openResetModal() {
                this.openModal('استبدال كل البيانات بالبيانات التجريبية', `
                    <form onsubmit="event.preventDefault(); app.resetToDemoData();" class="space-y-4 text-sm text-slate-700">
                        <p>ستُستبدل كل الحلقات والطلاب والدرجات ببيانات تجريبية، وستُوقف المزامنة التلقائية حتى لا تصل البيانات التجريبية إلى السحابة.</p>
                        <label class="block text-xs font-bold">للتأكيد، اكتب كلمة: استبدال</label>
                        <input type="text" id="resetConfirmInput" required autocomplete="off" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
                        <div class="flex justify-end gap-2">
                            <button type="button" onclick="app.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">تراجع</button>
                            <button type="submit" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">تأكيد الاستبدال</button>
                        </div>
                    </form>
                `);
            },

            resetToDemoData() {
                if (document.getElementById('resetConfirmInput')?.value.trim() !== 'استبدال') {
                    this.showToast('لم تُكتب كلمة التأكيد بشكل صحيح', 'error');
                    return;
                }
                if (!this.saveSnapshot('قبل استبدالها بالبيانات التجريبية')) {
                    this.showToast('تعذر حفظ نسخة احتياطية، صدّر ملف JSON أولًا', 'error');
                    return;
                }
                this.setAutoCloudSync(false);
                this.data = sanitizeData(getInitialDemoData());
                this.saveData(true);
                this.closeModal();
                this.showDashboard();
                this.showToast('تم الاستبدال، ونسختك السابقة في «النسخ التلقائية»');
            },

            /* ==========================================
               ACCESSIBILITY
               ========================================== */
            enhanceA11y() {
                document.querySelectorAll('[onclick]:not(button):not(a):not(input):not(select):not(label):not([role])').forEach(el => {
                    const handler = el.getAttribute('onclick').trim();
                    if (!handler || handler.includes('stopPropagation')) return;
                    el.setAttribute('role', 'button');
                    el.setAttribute('tabindex', '0');
                });
                document.querySelectorAll('button[title]:not([aria-label])').forEach(el => {
                    el.setAttribute('aria-label', el.getAttribute('title'));
                });
                document.querySelectorAll('input[placeholder]:not([aria-label]), textarea[placeholder]:not([aria-label])').forEach(el => {
                    el.setAttribute('aria-label', el.getAttribute('placeholder'));
                });
            },

            bindGlobalEvents() {
                document.addEventListener('keydown', event => {
                    const modalOpen = !document.getElementById('modalOverlay').classList.contains('hidden');
                    if (event.key === 'Escape' && modalOpen) {
                        this.closeModal();
                    } else if (event.key === 'Tab' && modalOpen) {
                        const items = [...document.querySelectorAll('#modalBox button, #modalBox input, #modalBox select, #modalBox textarea, #modalBox summary')]
                            .filter(el => el.offsetParent !== null);
                        const first = items[0];
                        const last = items[items.length - 1];
                        if (event.shiftKey && (document.activeElement === first || document.activeElement.id === 'modalBox')) {
                            event.preventDefault();
                            last?.focus();
                        } else if (!event.shiftKey && document.activeElement === last) {
                            event.preventDefault();
                            first?.focus();
                        }
                    } else if ((event.key === 'Enter' || event.key === ' ') && event.target.getAttribute?.('role') === 'button') {
                        event.preventDefault();
                        event.target.click();
                    }
                });
                window.addEventListener('resize', () => {
                    const home = !document.getElementById('dashboardView').classList.contains('hidden');
                    if (home && this.homeStyle === 'drawn' && this.doorsPerFloor() !== this.renderedFloorSize) this.renderHomeHero();
                });
                window.addEventListener('online', () => this.scheduleCloudSync());
                // Paper is always printed in the day theme.
                window.addEventListener('beforeprint', () => document.documentElement.classList.remove('dark'));
                window.addEventListener('afterprint', () => document.documentElement.classList.toggle('dark', this.wantsDark()));
                new MutationObserver(() => this.enhanceA11y()).observe(document.body, { childList: true, subtree: true });
            }
        };

        // These actions change saved records, so their message offers a one-step undo.
        ['deleteBehaviorLog', 'deleteQuranLog', 'clearDayAttendance', 'deleteAssessment', 'deleteStudent',
            'archiveStudent', 'purgeArchivedStudent', 'deleteClass', 'markAllAttendance', 'markAllJuzStatus',
            'randomizeSeating', 'resetSeatingOrder'].forEach(name => {
            const action = app[name];
            app[name] = function (...args) {
                this.undoCandidate = JSON.stringify(this.data);
                try {
                    return action.apply(this, args);
                } finally {
                    this.undoCandidate = null;
                }
            };
        });

        // Start Application on Load
        window.addEventListener('DOMContentLoaded', () => {
            app.init();
        });
