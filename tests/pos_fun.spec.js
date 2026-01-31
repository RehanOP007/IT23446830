import { test, expect } from '@playwright/test';

const site = 'https://www.swifttranslator.com/';
const inputFeildLocator = 'Input Your Singlish Text Here';
const outputFeildLocator = 'div.bg-slate-50';

test('Pos_Fun_0001 - Convert short greeting', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mata gedharata yanna puLuvandha?');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මට ගෙදරට යන්න පුළුවන්ද?');
});

test('Pos_Fun_0002 - Convert an imperative sentence', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('suBha udhaeesanak !');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('සුභ උදෑසනක් !');
});

test('Pos_Fun_0003 - Short mixed-language input', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('api heta bus ekee yamu');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('අපි හෙට bus එකේ යමු');
});

test('Pos_Fun_0004 - Convert a short request phrase', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('karuNaakara mata obagee paasala kiyanna?');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('කරුණාකර මට ඔබගේ පාසල කියන්න?');
});

test('Pos_Fun_0005 - Long mixed-language input', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mata adha meeting ekee Zoom link eka email ekak vidhihata evanna puLuvandha?');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මට අද meeting එකේ Zoom link එක email එකක් විදිහට එවන්න පුළුවන්ද?');
});

test('Pos_Fun_0006 - correct spacing', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama iiyee oyaava paaredhi dhaekkaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම ඊයේ ඔයාව පාරෙදි දැක්කා');
});

test('Pos_Fun_0007 - Convert polite phrasing', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('api bath kanna yamudha?');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('අපි බත් කන්න යමුද?');
});

test('Pos_Fun_0008 - Convert imperative sentence', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('vahaama car eka Lagata yanna');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('වහාම car එක ළගට යන්න');
});

test('Pos_Fun_0009 - Frequent expression conversion', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mata baya hithenavaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මට බය හිතෙනවා');
});

test('Pos_Fun_0010 - Repeated word emphasis', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('hari hari ennam');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('හරි හරි එන්නම්');
});

test('Pos_Fun_0011 - Tense variation future', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama heta enavaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම හෙට එනවා');
});

test('Pos_Fun_0012 - Tense variation present', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama dhaen padam karanavaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම දැන් පඩම් කරනවා');
});

test('Pos_Fun_0013 - Tense variation past', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama iiyee pansal giyaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම ඊයේ පන්සල් ගියා');
});

test('Pos_Fun_0014 - Convert a complex sentence', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama dhaen gedhara yanna hadhanne mokadha vahinna ena nisaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම දැන් ගෙදර යන්න හදන්නෙ මොකද වහින්න එන නිසා');
});

test('Pos_Fun_0015 - Convert a complex mix languaged medium paragraph', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('apita NDM labs thiyenne heta udhe 8.30ta paya 2k thiyenava. hamotama thama thamange laptops aran enna kiyala kivva. 1st week ekee karapu lab sheet eka ivara karan enna kivva week 2 edhdhi');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('අපිට NDM labs තියෙන්නෙ හෙට උදෙ 8.30ට පය 2ක් තියෙනව. හමොටම තම තමන්ගෙ laptops අරන් එන්න කියල කිව්ව. 1st week එකේ කරපු lab sheet එක ඉවර කරන් එන්න කිව්ව week 2 එද්දි');
});

test('Pos_Fun_0016 - A sentance of a short mixed-language input', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('adha class ekata mama ennee bus ekee haebayi yanne car ekee');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('අද class එකට මම එන්නේ bus එකේ හැබයි යන්නෙ car එකේ');
});

test('Pos_Fun_0017 - Convert positive sentence', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama ehema karanavaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම එහෙම කරනවා');
});

test('Pos_Fun_0018 - Convert a short daily response phrase', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('ov hari, ehema karamu');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('ඔව් හරි, එහෙම කරමු');
});

test('Pos_Fun_0019 - Covert multi-word expressions and frequent collocations', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('gihin enna');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('ගිහින් එන්න');
});

test('Pos_Fun_0020 -  covert the date and time', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('meeka unee janavaari 6 venidhaa 12.00pm valata vagee');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මේක උනේ ජනවාරි 6 වෙනිදා 12.00pm වලට වගේ');
});

test('Pos_Fun_0021 - Convert Malti-line (line breaks)', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama yanavaa\noyath enavadha?');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම යනවා\nඔයත් එනවද?');
});

test('Pos_Fun_0022 -  Short mixed-language input', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('maava whatsapp group ekata add karanavadha?');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මාව whatsapp group එකට add කරනවද?');
});

test('Pos_Fun_0023 -  Handle Punctuation marks', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('wow! oyaa hari dhakshayi ne');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('wow! ඔයා හරි දක්ශයි නේ');
});

test('Pos_Fun_0024 -  Convert the paragraph singlish to sinhala', async ({ page }) => { 
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('adha udhaeesana koLaBA kotuva dhumriya sThaanaya asala udhgooShaNayak paevathvuni. emagin dhaedi rathavaahana thadhabadhayak athi vuu athara polisiya maedhihath vee eya paalanaya kiriimata uthsaha kaLeeya. mema udhgooShaNaya sQQviDhaayana kara aeththee guru vRUthathiiya samithi visinya. ovunta labaa dhiimata porondhu vuu dhiimana laba nodhiima nisaaya. pasuva polisiya madhihath vii samaThayakata path kaLeeya.');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('අද උදෑසන කොළඹ කොටුව දුම්රිය ස්ථානය අසල උද්ගෝෂණයක් පැවත්වුනි. එමගින් දැඩි රතවාහන තදබදයක් අති වූ අතර පොලිසිය මැදිහත් වේ එය පාලනය කිරීමට උත්සහ කළේය. මෙම උද්ගෝෂණය සංවිධායන කර ඇත්තේ ගුරු වෘතතීය සමිති විසින්ය. ඔවුන්ට ලබා දීමට පොරොන්දු වූ දීමන ලබ නොදීම නිසාය. පසුව පොලිසිය මදිහත් වී සමථයකට පත් කළේය.');
});


