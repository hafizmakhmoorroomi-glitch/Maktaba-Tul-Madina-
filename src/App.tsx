/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { Search, Book, ShoppingCart, Info, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookData {
  id: number;
  code: string;
  name: string;
  subject: string;
  price: number;
  discount: string;
  final_price: number;
}

const BOOKS: BookData[] = [
  { "id": 1, "code": "1010033", "name": "آبِ کوثر", "subject": "فضائل", "price": 740, "discount": "50%", "final_price": 370 },
  { "id": 2, "code": "1013018", "name": "آخرت کے حالات", "subject": "تصوف", "price": 1550, "discount": "50%", "final_price": 775 },
  { "id": 3, "code": "1013192", "name": "آخری نبی ﷺ کی پیاری سیرت", "subject": "سیرت", "price": 380, "discount": "50%", "final_price": 190 },
  { "id": 4, "code": "1010138", "name": "آدابِ دین", "subject": "اخلاق و آداب", "price": 44, "discount": "50%", "final_price": 22 },
  { "id": 5, "code": "1013437", "name": "آدابِ زندگی", "subject": "تربیت", "price": 1000, "discount": "50%", "final_price": 500 },
  { "id": 6, "code": "1082428", "name": "آدابِ فتویٰ", "subject": "فضائل", "price": 1040, "discount": "50%", "final_price": 520 },
  { "id": 7, "code": "1082208", "name": "آخرت کے بارے میں شرعی احکام", "subject": "فقہ و اصول فقہ", "price": 130, "discount": "50%", "final_price": 65 },
  { "id": 8, "code": "1010313", "name": "آسان نیکیاں", "subject": "تصوف", "price": 380, "discount": "50%", "final_price": 190 },
  { "id": 9, "code": "1081430", "name": "آقا ﷺ کا پیارا کون؟ - بڑا", "subject": "فضائل", "price": 20, "discount": "42%", "final_price": 11.6 },
  { "id": 10, "code": "1081589", "name": "آقا ﷺ کا جدول", "subject": "سیرت", "price": 30, "discount": "42%", "final_price": 17.4 },
  { "id": 11, "code": "1080283", "name": "آقا ﷺ کا مہینہ - بڑا", "subject": "فضائل", "price": 52, "discount": "50%", "final_price": 26 },
  { "id": 12, "code": "1080200", "name": "آقا ﷺ کا مہینہ - چھوٹا", "subject": "فضائل", "price": 30, "discount": "50%", "final_price": 15 },
  { "id": 13, "code": "1013288", "name": "آقا ﷺ کے شہزادے اور شہزادیاں", "subject": "سیرت", "price": 200, "discount": "50%", "final_price": 100 },
  { "id": 14, "code": "1010020", "name": "آنسوؤں کا دریا", "subject": "تصوف", "price": 520, "discount": "50%", "final_price": 260 },
  { "id": 15, "code": "1010099", "name": "آیاتِ قرآنی کے انوار", "subject": "فضائل", "price": 100, "discount": "50%", "final_price": 50 },
  { "id": 16, "code": "1140131", "name": "آئیے قرآن سمجھتے ہیں (حصہ 2)", "subject": "قرآن و تفسیر", "price": 860, "discount": "50%", "final_price": 430 },
  { "id": 17, "code": "1140132", "name": "آئیے قرآن سمجھتے ہیں (حصہ 3)", "subject": "قرآن و تفسیر", "price": 910, "discount": "50%", "final_price": 455 },
  { "id": 18, "code": "1140133", "name": "آئیے قرآن سمجھتے ہیں (حصہ 4)", "subject": "قرآن و تفسیر", "price": 760, "discount": "50%", "final_price": 380 },
  { "id": 19, "code": "1140134", "name": "آئیے قرآن سمجھتے ہیں (حصہ 5)", "subject": "قرآن و تفسیر", "price": 1000, "discount": "50%", "final_price": 500 },
  { "id": 20, "code": "1140135", "name": "آئیے قرآن سمجھتے ہیں (حصہ 6)", "subject": "قرآن و تفسیر", "price": 900, "discount": "50%", "final_price": 450 },
  { "id": 21, "code": "1140136", "name": "آئیے قرآن سمجھتے ہیں (حصہ 7)", "subject": "قرآن و تفسیر", "price": 760, "discount": "50%", "final_price": 380 },
  { "id": 22, "code": "1140130", "name": "آئیے قرآن سمجھتے ہیں (حصہ 1)", "subject": "قرآن و تفسیر", "price": 800, "discount": "50%", "final_price": 400 },
  { "id": 23, "code": "1010458", "name": "آئینہ قیامت", "subject": "تصوف", "price": 200, "discount": "50%", "final_price": 100 },
  { "id": 24, "code": "1080288", "name": "ابتدائی حالات - چھوٹا", "subject": "سیرت", "price": 20, "discount": "50%", "final_price": 10 },
  { "id": 25, "code": "1080174", "name": "ابتدائی حالات - بڑا", "subject": "سیرت", "price": 30, "discount": "50%", "final_price": 15 },
  { "id": 26, "code": "1080204", "name": "ابلتی گھورے سوار - چھوٹا", "subject": "فقہ و اصول فقہ", "price": 30, "discount": "50%", "final_price": 15 },
  { "id": 27, "code": "1080138", "name": "ابلتی گھورے سوار - بڑا", "subject": "فقہ و اصول فقہ", "price": 60, "discount": "50%", "final_price": 30 },
  { "id": 28, "code": "1013427", "name": "ابن ماجہ - بڑا", "subject": "درسی کتب", "price": 840, "discount": "50%", "final_price": 420 },
  { "id": 29, "code": "1013426", "name": "ابن ماجہ - چھوٹا", "subject": "درسی کتب", "price": 440, "discount": "50%", "final_price": 220 },
  { "id": 30, "code": "1080194", "name": "ابوجہل کی موت - چھوٹا", "subject": "حکایات و واقعات", "price": 12, "discount": "50%", "final_price": 6 },
  { "id": 31, "code": "1080128", "name": "ابوجہل کی موت - بڑا", "subject": "حکایات و واقعات", "price": 30, "discount": "50%", "final_price": 15 },
  { "id": 32, "code": "1081397", "name": "اپنے لیے کفن تیار رکھنا کیسا؟", "subject": "مدنی مذاکرہ", "price": 15, "discount": "42%", "final_price": 8.7 },
  { "id": 33, "code": "1013291", "name": "احتحاف المسلمین", "subject": "درسی کتب", "price": 800, "discount": "50%", "final_price": 400 },
  { "id": 34, "code": "1013340", "name": "اجابۃ الغوث", "subject": "درسی کتب", "price": 140, "discount": "50%", "final_price": 70 },
  { "id": 35, "code": "1082538", "name": "اجابت السائلین", "subject": "درسی کتب", "price": 340, "discount": "50%", "final_price": 170 },
  { "id": 36, "code": "1010316", "name": "اچھے ماحول کی برکتیں", "subject": "اخلاق و آداب", "price": 25, "discount": "42%", "final_price": 14.5 },
  { "id": 37, "code": "1080125", "name": "احترامِ مسلم - بڑا", "subject": "اخلاق و آداب", "price": 60, "discount": "50%", "final_price": 30 },
  { "id": 38, "code": "1080257", "name": "احرام اور خوشبو - بڑا", "subject": "فقہ و اصول فقہ", "price": 20, "discount": "42%", "final_price": 11.6 },
  { "id": 39, "code": "1010327", "name": "احیاء العلوم جلد 1", "subject": "تصوف", "price": 3040, "discount": "50%", "final_price": 1520 },
  { "id": 40, "code": "1010590", "name": "احیاء العلوم جلد 3", "subject": "تصوف", "price": 5400, "discount": "50%", "final_price": 2700 },
  { "id": 81, "code": "1081065", "name": "اعلیٰ حضرت کی انفرادی کوششیں - چھوٹا", "subject": "سیرت", "price": 20, "discount": "50%", "final_price": 10 },
  { "id": 82, "code": "1010136", "name": "اعلیٰ حضرت سے سوال جواب", "subject": "عقائد", "price": 70, "discount": "42%", "final_price": 40.6 },
  { "id": 121, "code": "1010156", "name": "انوار الحدیث", "subject": "حدیث و اصول حدیث", "price": 1500, "discount": "50%", "final_price": 750 },
  { "id": 141, "code": "1010907", "name": "بد شگونی", "subject": "تصوف", "price": 150, "discount": "50%", "final_price": 75 },
  { "id": 150, "code": "1080749", "name": "ہشت میلہ - بڑا", "subject": "متفرق", "price": 56, "discount": "50%", "final_price": 28 },
  { "id": 151, "code": "1081698", "name": "بعد فجر مدنی حلقہ - بڑا", "subject": "تنظیمی کتب", "price": 20, "discount": "42%", "final_price": 11.6 },
  { "id": 152, "code": "1080659", "name": "بغض و کینہ - بڑا", "subject": "تصوف", "price": 35, "discount": "42%", "final_price": 20.3 },
  { "id": 154, "code": "1011143", "name": "بنیادی عقائد اور معمولاتِ اہلسنت", "subject": "عقائد", "price": 320, "discount": "50%", "final_price": 160 },
  { "id": 155, "code": "1010707", "name": "بہارِ شریعت (حصہ 16 جلد)", "subject": "فقہ و اصول فقہ", "price": 650, "discount": "50%", "final_price": 325 },
  { "id": 156, "code": "1011104", "name": "بہارِ شریعت جلد 1 (الف)", "subject": "فقہ و اصول فقہ", "price": 3400, "discount": "50%", "final_price": 1700 },
  { "id": 157, "code": "1011105", "name": "بہارِ شریعت جلد 1 (ب)", "subject": "فقہ و اصول فقہ", "price": 2800, "discount": "50%", "final_price": 1400 },
  { "id": 160, "code": "1011108", "name": "بہارِ شریعت جلد 3 (الف)", "subject": "فقہ و اصول فقہ", "price": 3600, "discount": "50%", "final_price": 1800 },
  { "id": 169, "code": "1010729", "name": "بہارِ شریعت سیٹ (6 جلدیں مکس)", "subject": "فقہ و اصول فقہ", "price": 23200, "discount": "50%", "final_price": 11600 },
  { "id": 174, "code": "1013472", "name": "بیاناتِ خلیفہ امیرِ اہلسنت", "subject": "تصوف", "price": 1300, "discount": "50%", "final_price": 650 },
  { "id": 184, "code": "1140236", "name": "پارہ نمبر 1 (ناظرہ)", "subject": "قرآنِ پاک", "price": 200, "discount": "0%", "final_price": 200 },
  { "id": 185, "code": "1140237", "name": "پارہ نمبر 29 (ناظرہ)", "subject": "قرآنِ پاک", "price": 200, "discount": "0%", "final_price": 200 },
  { "id": 186, "code": "1140238", "name": "پارہ نمبر 30 (ناظرہ)", "subject": "قرآنِ پاک", "price": 200, "discount": "0%", "final_price": 200 },
  { "id": 194, "code": "1010430", "name": "پردے کے بارے میں سوال جواب", "subject": "فقہ و اصول فقہ", "price": 1020, "discount": "50%", "final_price": 510 },
  { "id": 199, "code": "1013025", "name": "پیغامِ فنا", "subject": "تصوف", "price": 40, "discount": "50%", "final_price": 20 },
  { "id": 200, "code": "1081427", "name": "پیکرِ شرم و حیا - بڑا", "subject": "سیرت", "price": 20, "discount": "42%", "final_price": 11.6 },
  { "id": 205, "code": "1011116", "name": "تجہیز و تکفین کا طریقہ", "subject": "فقہ و اصول فقہ", "price": 1100, "discount": "50%", "final_price": 550 },
  { "id": 218, "code": "1010189", "name": "تعارفِ امیرِ اہلسنت", "subject": "سیرت", "price": 60, "discount": "42%", "final_price": 34.8 },
  { "id": 222, "code": "1140215", "name": "تفسیر تعلیم القرآن 2 جلد سیٹ", "subject": "قرآن و تفسیر", "price": 7000, "discount": "50%", "final_price": 3500 },
  { "id": 225, "code": "1010073", "name": "تکبر", "subject": "تصوف", "price": 100, "discount": "50%", "final_price": 50 },
  { "id": 235, "code": "1010149", "name": "توبہ کی روایات و حکایات", "subject": "حکایات و واقعات", "price": 130, "discount": "50%", "final_price": 65 },
  { "id": 238, "code": "1080044", "name": "ثبوتِ ہلال کے طریقے", "subject": "فقہ و اصول فقہ", "price": 25, "discount": "42%", "final_price": 14.5 },
  { "id": 250, "code": "1010041", "name": "جنت میں لے جانے والے اعمال", "subject": "حدیث و اصول حدیث", "price": 2840, "discount": "50%", "final_price": 1420 },
  { "id": 252, "code": "1010106", "name": "جنتی زیور", "subject": "فقہ و اصول فقہ", "price": 2140, "discount": "50%", "final_price": 1070 },
  { "id": 270, "code": "1010441", "name": "چندے کے بارے میں سوال جواب", "subject": "فقہ و اصول فقہ", "price": 144, "discount": "50%", "final_price": 72 },
  { "id": 276, "code": "1080505", "name": "حدائقِ بخشش - چھوٹی", "subject": "حمد و نعت", "price": 920, "discount": "50%", "final_price": 460 },
  { "id": 278, "code": "1010322", "name": "حرص", "subject": "تصوف", "price": 460, "discount": "50%", "final_price": 230 },
  { "id": 293, "code": "1010042", "name": "حکایات اور نصیحتیں", "subject": "تصوف", "price": 2600, "discount": "50%", "final_price": 1300 },
  { "id": 300, "code": "1080102", "name": "خزانے کے انبار - بڑا", "subject": "تصوف", "price": 20, "discount": "42%", "final_price": 11.6 },
  { "id": 501, "code": "1010910", "name": "فیضانِ امہاتُ المؤمنین", "subject": "سیرت", "price": 900, "discount": "50%", "final_price": 450 },
  { "id": 506, "code": "1080133", "name": "فیضانِ جمعہ - بڑا", "subject": "فقہ و اصول فقہ", "price": 30, "discount": "50%", "final_price": 15 },
  { "id": 514, "code": "1011163", "name": "فیضانِ ریاض الصالحین جلد 3", "subject": "حدیث و اصول حدیث", "price": 2800, "discount": "50%", "final_price": 1400 },
  { "id": 530, "code": "1082051", "name": "فیضانِ نماز (کتابی)", "subject": "فقہ و اصول فقہ", "price": 2600, "discount": "50%", "final_price": 1300 },
  { "id": 538, "code": "1140142", "name": "قرآنِ پاک پارہ 01", "subject": "قرآنِ پاک", "price": 40, "discount": "0%", "final_price": 40 },
  { "id": 554, "code": "1140158", "name": "قرآنِ پاک پارہ 17", "subject": "قرآنِ پاک", "price": 35, "discount": "0%", "final_price": 35 },
  { "id": 567, "code": "1140171", "name": "قرآنِ پاک پارہ 30", "subject": "قرآنِ پاک", "price": 40, "discount": "0%", "final_price": 40 },
  { "id": 570, "code": "1140250", "name": "قرآنِ پاک 786 کنزالایمان (ناظرہ)", "subject": "قرآنِ پاک", "price": 3800, "discount": "0%", "final_price": 3800 },
  { "id": 583, "code": "1140092", "name": "کنزالایمان (انگلش)", "subject": "قرآن و تفسیر", "price": 2800, "discount": "50%", "final_price": 1400 },
  { "id": 586, "code": "1140093", "name": "کنزالایمان مع تفہیم القرآن", "subject": "قرآن و تفسیر", "price": 5000, "discount": "50%", "final_price": 2500 },
  { "id": 591, "code": "1080796", "name": "قصیدہ بردہ شریف", "subject": "اوراد و وظائف", "price": 48, "discount": "50%", "final_price": 24 },
  { "id": 595, "code": "1010318", "name": "قوتُ القلوب جلد 1", "subject": "تصوف", "price": 1630, "discount": "50%", "final_price": 815 },
  { "id": 596, "code": "1011045", "name": "قوتُ القلوب جلد 2", "subject": "تصوف", "price": 1550, "discount": "50%", "final_price": 775 },
  { "id": 610, "code": "1010543", "name": "کراماتِ صحابہ", "subject": "کرامات", "price": 600, "discount": "50%", "final_price": 300 },
  { "id": 615, "code": "1080100", "name": "کراماتِ فاروقِ اعظم - بڑا", "subject": "سیرت", "price": 70, "discount": "50%", "final_price": 35 },
  { "id": 620, "code": "1010074", "name": "کفریہ کلمات کے بارے میں سوال جواب", "subject": "فقہ و اصول فقہ", "price": 1480, "discount": "50%", "final_price": 740 },
  { "id": 625, "code": "1013471", "name": "کنزُ الدقائق مکمل", "subject": "فقہ و اصول فقہ", "price": 1600, "discount": "50%", "final_price": 800 },
  { "id": 632, "code": "1010089", "name": "گلدستہ عقائد و اعمال", "subject": "عقائد", "price": 420, "discount": "50%", "final_price": 210 },
  { "id": 650, "code": "1080005", "name": "مدنی آقا ﷺ کے روشن فیصلے", "subject": "سیرت", "price": 50, "discount": "42%", "final_price": 29 },
  { "id": 651, "code": "1010513", "name": "مدنی پنج سورہ", "subject": "اوراد و وظائف", "price": 1300, "discount": "50%", "final_price": 650 },
  { "id": 654, "code": "1140239", "name": "مدنی قاعدہ - عربی", "subject": "قرآنِ پاک", "price": 280, "discount": "0%", "final_price": 280 },
  { "id": 655, "code": "1081072", "name": "مدنی قاعدہ (پلاسٹک کوٹنگ) - بڑا", "subject": "تجوید", "price": 100, "discount": "0%", "final_price": 100 },
  { "id": 659, "code": "1140012", "name": "مدنی قاعدہ چھوٹا", "subject": "تجوید", "price": 28, "discount": "0%", "final_price": 28 },
  { "id": 678, "code": "1012259", "name": "مسندِ امام اعظم", "subject": "درسی کتب", "price": 2600, "discount": "50%", "final_price": 1300 },
  { "id": 680, "code": "1140221", "name": "معرفۃ القرآن 3 جلد سیٹ", "subject": "قرآن و تفسیر", "price": 13000, "discount": "50%", "final_price": 6500 },
  { "id": 681, "code": "1140015", "name": "معرفۃ القرآن پارہ 01", "subject": "قرآن و تفسیر", "price": 420, "discount": "50%", "final_price": 210 },
  { "id": 700, "code": "1140180", "name": "معرفۃ القرآن پارہ 23", "subject": "قرآن و تفسیر", "price": 220, "discount": "50%", "final_price": 110 },
  { "id": 701, "code": "1140181", "name": "معرفۃ القرآن پارہ 24", "subject": "قرآن و تفسیر", "price": 220, "discount": "50%", "final_price": 110 },
  { "id": 711, "code": "1140035", "name": "معرفۃ القرآن جلد 3 (پارہ 11 تا 15)", "subject": "قرآن و تفسیر", "price": 1400, "discount": "50%", "final_price": 700 },
  { "id": 712, "code": "1140062", "name": "معرفۃ القرآن جلد 5 (پارہ 21 تا 25)", "subject": "قرآن و تفسیر", "price": 1220, "discount": "50%", "final_price": 610 },
  { "id": 718, "code": "1082066", "name": "ملفوظاتِ امیرِ اہلسنت جلد 1", "subject": "ملفوظات", "price": 1200, "discount": "50%", "final_price": 600 },
  { "id": 719, "code": "1081741", "name": "ملفوظاتِ امیرِ اہلسنت جلد 2", "subject": "ملفوظات", "price": 1060, "discount": "50%", "final_price": 530 },
  { "id": 723, "code": "1011141", "name": "منہاج العابدین", "subject": "تصوف", "price": 1500, "discount": "50%", "final_price": 750 },
  { "id": 724, "code": "1013392", "name": "منہاج العابدین عربی", "subject": "درسی کتب", "price": 600, "discount": "50%", "final_price": 300 },
  { "id": 732, "code": "1013341", "name": "میراث الانبیاء", "subject": "درسی کتب", "price": 1060, "discount": "50%", "final_price": 530 },
  { "id": 736, "code": "1010841", "name": "نام رکھنے کے احکام", "subject": "متفرق", "price": 380, "discount": "50%", "final_price": 190 },
  { "id": 738, "code": "1010019", "name": "نصاب اصولِ حدیث", "subject": "حدیث و اصول حدیث", "price": 120, "discount": "50%", "final_price": 60 },
  { "id": 741, "code": "1013351", "name": "نصابِ توقیت جلد 1", "subject": "فلکیات", "price": 1000, "discount": "50%", "final_price": 500 },
  { "id": 746, "code": "1080074", "name": "نمازِ عید کا طریقہ - بڑا", "subject": "فقہ و اصول فقہ", "price": 30, "discount": "50%", "final_price": 15 },
  { "id": 748, "code": "1080137", "name": "نمازِ جنازہ کا طریقہ - بڑا", "subject": "فقہ و اصول فقہ", "price": 15, "discount": "42%", "final_price": 8.7 },
  { "id": 751, "code": "1010446", "name": "نماز کے احکام", "subject": "فقہ و اصول فقہ", "price": 690, "discount": "18%", "final_price": 565.8 },
  { "id": 754, "code": "1013397", "name": "نور الانوار مع حاشیہ", "subject": "درسی کتب", "price": 1900, "discount": "50%", "final_price": 950 },
  { "id": 760, "code": "1010090", "name": "نیک بننے اور بنانے کے طریقے", "subject": "اخلاق و آداب", "price": 1600, "discount": "50%", "final_price": 800 },
  { "id": 763, "code": "1010006", "name": "نیکی کی دعوت", "subject": "تصوف", "price": 1560, "discount": "50%", "final_price": 780 },
  { "id": 771, "code": "1080807", "name": "یہی ہے جنتی صحابہ", "subject": "عقائد", "price": 40, "discount": "50%", "final_price": 20 },
  { "id": 776, "code": "1010133", "name": "والدین، زوجین اور اساتذہ کے حقوق", "subject": "فقہ و اصول فقہ", "price": 230, "discount": "50%", "final_price": 115 },
  { "id": 777, "code": "1080249", "name": "وزن کم کرنے کا طریقہ - چھوٹا", "subject": "متفرق", "price": 10, "discount": "50%", "final_price": 5 },
  { "id": 778, "code": "1080181", "name": "وزن کم کرنے کا طریقہ - بڑا", "subject": "متفرق", "price": 15, "discount": "42%", "final_price": 8.7 },
  { "id": 807, "code": "1011170", "name": "27 واجباتِ حج اور تفصیلی احکام", "subject": "فقہ و اصول فقہ", "price": 220, "discount": "50%", "final_price": 110 },
  { "id": 813, "code": "1080004", "name": "40 فرامینِ مصطفی ﷺ", "subject": "حدیث و اصول حدیث", "price": 130, "discount": "50%", "final_price": 65 },
  { "id": 816, "code": "1013289", "name": "550 سنتیں اور آداب", "subject": "اخلاق و آداب", "price": 300, "discount": "50%", "final_price": 150 },
  { "id": 818, "code": "1010988", "name": "76 کبیرہ گناہ", "subject": "تصوف", "price": 800, "discount": "50%", "final_price": 400 },
  { "id": 820, "code": "1080119", "name": "92 نیک اعمال - چھوٹا", "subject": "متفرق", "price": 20, "discount": "50%", "final_price": 10 },
  { "id": 821, "code": "1082246", "name": "98 سنتیں اور آداب", "subject": "اخلاق و آداب", "price": 40, "discount": "50%", "final_price": 20 }
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('سب');

  const subjects = useMemo(() => {
    const subs = Array.from(new Set(BOOKS.map(b => b.subject)));
    return ['سب', ...subs];
  }, []);

  const filteredBooks = useMemo(() => {
    return BOOKS.filter(book => {
      const matchesSearch = book.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           book.code.includes(searchTerm);
      const matchesSubject = selectedSubject === 'سب' || book.subject === selectedSubject;
      return matchesSearch && matchesSubject;
    });
  }, [searchTerm, selectedSubject]);

  return (
    <div className="min-h-screen pb-12 islamic-pattern">
      {/* Header */}
      <header className="bg-[#1a3a3a] text-[#c5a059] py-8 px-4 shadow-2xl border-b-4 border-[#c5a059] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className="bg-[#c5a059] p-3 rounded-full shadow-inner">
              <Book size={32} className="text-[#1a3a3a]" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-wider">اسلامک بک سٹور</h1>
          </motion.div>

          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="کتاب کا نام یا کوڈ تلاش کریں..."
              className="w-full py-3 px-12 rounded-full glass-card border-2 border-[#c5a059] focus:outline-none focus:ring-4 focus:ring-[#c5a059]/30 text-right text-lg placeholder:text-gray-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c5a059]" size={24} />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto mt-8 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#1a3a3a] to-[#2c5e5e] rounded-3xl p-8 text-center shadow-xl border-2 border-[#c5a059]/50"
        >
          <h2 className="text-2xl md:text-3xl text-white mb-4">علم کی روشنی پھیلائیں</h2>
          <p className="text-[#c5a059] text-lg">ہمارے پاس مستند اسلامی کتب کا وسیع ذخیرہ موجود ہے</p>
        </motion.div>
      </section>

      {/* Filters */}
      <div className="max-w-6xl mx-auto mt-8 px-4 overflow-x-auto">
        <div className="flex gap-3 pb-4">
          {subjects.map((subject) => (
            <button
              key={subject}
              onClick={() => setSelectedSubject(subject)}
              className={`px-6 py-2 rounded-full whitespace-nowrap transition-all duration-300 border-2 ${
                selectedSubject === subject 
                ? 'bg-[#c5a059] text-[#1a3a3a] border-[#c5a059] shadow-lg scale-105' 
                : 'bg-white text-[#1a3a3a] border-gray-200 hover:border-[#c5a059]'
              }`}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      {/* Book Grid */}
      <main className="max-w-6xl mx-auto mt-6 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredBooks.map((book) => (
              <motion.div
                layout
                key={book.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-2xl overflow-hidden shadow-lg border border-[#c5a059]/20 flex flex-col"
              >
                <div className="bg-[#1a3a3a] p-4 flex justify-between items-center">
                  <span className="text-xs text-[#c5a059] font-mono">#{book.code}</span>
                  <div className="bg-[#c5a059] text-[#1a3a3a] text-[10px] px-2 py-1 rounded-md font-bold">
                    {book.subject}
                  </div>
                </div>
                
                <div className="p-5 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-[#1a3a3a] mb-4 leading-relaxed min-h-[3.5rem]">
                    {book.name}
                  </h3>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Info size={14}/> اصل قیمت:</span>
                      <span className="line-through">Rs. {book.price}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-1 text-[#1a3a3a] font-bold"><Tag size={16} className="text-[#c5a059]"/> رعایت:</span>
                      <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-sm font-bold">
                        {book.discount} OFF
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-400">فائنل قیمت</p>
                      <p className="text-2xl font-black text-[#1a3a3a]">Rs. {book.final_price}</p>
                    </div>
                    <button className="bg-[#1a3a3a] hover:bg-[#2c5e5e] text-[#c5a059] p-3 rounded-xl transition-colors shadow-md">
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredBooks.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="bg-white/50 inline-block p-8 rounded-full mb-4">
              <Search size={64} className="text-gray-300 mx-auto" />
            </div>
            <h3 className="text-2xl text-gray-500">معذرت! کوئی کتاب نہیں ملی۔</h3>
            <p className="text-gray-400 mt-2">براہ کرم کوئی دوسرا نام یا کوڈ تلاش کریں۔</p>
          </motion.div>
        )}
      </main>

      {/* Footer Info */}
      <footer className="max-w-6xl mx-auto mt-12 px-4 text-center">
        <div className="py-8 border-t border-[#c5a059]/30">
          <p className="text-gray-500">© ۲۰۲۶ اسلامک بک سٹور - تمام جملہ حقوق محفوظ ہیں۔</p>
        </div>
      </footer>
    </div>
  );
}
